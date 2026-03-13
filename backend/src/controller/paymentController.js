const axios = require("axios");
const PaymentService = require("../service/PaymentService");
const PaymentStatus = require("../domain/PaymentStatus");
const TransactionService = require("../service/TransactionService");
const OrderService = require("../service/OrderService");
const SellerReportService = require("../service/SellerReportService");
const sendVerificationEmail = require("../util/sendEmail");

class PaymentController {
  // ─── STEP 1: INITIATE KHALTI PAYMENT ──────────────────────────────────────
  async initiateKhaltiPayment(req, res) {
    const { amount, orderId, orderName, returnUrl } = req.body;

    if (!amount || !orderId || !orderName) {
      return res.status(400).json({
        success: false,
        message: "amount, orderId and orderName are required",
      });
    }

    try {
      const response = await axios.post(
        "https://dev.khalti.com/api/v2/epayment/initiate/",
        {
          return_url: returnUrl || "http://localhost:5173/payment/success", // ← change 3000 to 5173
          website_url: "http://localhost:5173", // ← change 3000 to 5173
          amount: amount,
          purchase_order_id: String(orderId),
          purchase_order_name: orderName,
        },
        {
          headers: {
            Authorization: `Key ${process.env.KHALTI_SECRET_KEY}`,
            "Content-Type": "application/json",
          },
        },
      );

      console.log("Khalti initiate success:", response.data);

      // response.data contains { pidx, payment_url, expires_at, ... }
      return res.status(200).json(response.data);
    } catch (err) {
      console.error(
        "Khalti initiate error:",
        err.response?.data || err.message,
      );
      return res.status(500).json({
        success: false,
        error: err.response?.data || err.message,
      });
    }
  }

  // ─── STEP 2: VERIFY KHALTI PAYMENT (after redirect back from Khalti) ───────
  async verifyPayment(req, res) {
    // New v2 API uses pidx instead of token
    const { pidx, paymentOrderId } = req.body;

    if (!pidx) {
      return res.status(400).json({
        success: false,
        message: "Missing pidx",
      });
    }

    try {
      const khaltiResponse = await axios.post(
        "https://dev.khalti.com/api/v2/epayment/lookup/",
        { pidx },
        {
          headers: {
            Authorization: `Key ${process.env.KHALTI_SECRET_KEY}`,
            "Content-Type": "application/json",
          },
        },
      );

      const khaltiData = khaltiResponse.data;
      console.log("Khalti verify response:", khaltiData);

      // Check if payment actually completed
      if (khaltiData.status !== "Completed") {
        return res.status(400).json({
          success: false,
          message: "Payment not completed. Status: " + khaltiData.status,
        });
      }

      // If paymentOrderId provided, update orders in DB
      if (paymentOrderId) {
        const paymentOrder =
          await PaymentService.getPaymentOrderById(paymentOrderId);

        if (paymentOrder) {
          await paymentOrder.populate({
            path: "orders",
            populate: { path: "orderItems" },
          });

          paymentOrder.status = PaymentStatus.COMPLETED;
          paymentOrder.paymentLinkId = pidx;
          await paymentOrder.save();

          for (let ord of paymentOrder.orders) {
            const order = await OrderService.findOrderById(ord._id);
            order.paymentStatus = PaymentStatus.COMPLETED;
            await order.save();

            const transaction = await TransactionService.createTransaction(
              order._id,
            );
            await SellerReportService.updateReportForTransaction(transaction);
          }

          // Send confirmation email
          const userEmail = req.user?.email || "testuser@gmail.com";
          await sendVerificationEmail(
            userEmail,
            "Payment Successful",
            `<p>Your payment for Order(s) ${paymentOrder.orders
              .map((o) => o._id)
              .join(", ")} of amount ${
              paymentOrder.amount / 100
            } NPR was successful. Thank you!</p>`,
          );

          return res.status(200).json({
            success: true,
            message: "Payment verified and orders updated",
            khaltiData,
            paymentOrder,
            amountInRupees: paymentOrder.amount / 100,
          });
        }
      }

      // If no paymentOrderId (simple verify only)
      return res.status(200).json({
        success: true,
        message: "Payment verified successfully",
        khaltiData,
        transaction_id: khaltiData.transaction_id,
        amount: khaltiData.total_amount,
      });
    } catch (error) {
      console.error(
        "Payment verification error:",
        error.response?.data || error.message,
      );

      // Mark payment as failed if we have the order
      if (req.body.paymentOrderId) {
        try {
          const paymentOrder = await PaymentService.getPaymentOrderById(
            req.body.paymentOrderId,
          );
          if (paymentOrder) {
            paymentOrder.status = PaymentStatus.FAILED;
            await paymentOrder.save();
          }
        } catch (e) {
          console.error(
            "Could not update payment status to failed:",
            e.message,
          );
        }
      }

      return res.status(400).json({
        success: false,
        error: error.response?.data || error.message,
      });
    }
  }
}

module.exports = new PaymentController();
