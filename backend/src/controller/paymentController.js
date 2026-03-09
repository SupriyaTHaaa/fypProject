const axios = require("axios");
const PaymentService = require("../service/PaymentService");
const PaymentStatus = require("../domain/PaymentStatus");
const OrderService = require("../service/OrderService");
const sendVerificationEmail = require("../util/sendEmail");
const TransactionService = require("../service/TransactionService");
const SellerReportService = require("../service/SellerReportService");
const sellerService = require("../service/sellerService");

class PaymentController {
  async verifyPayment(req, res) {
    const { token, amount, paymentOrderId } = req.body;

    if (!token || !amount || !paymentOrderId) {
      return res
        .status(400)
        .json({
          success: false,
          message: "Missing token, amount or paymentOrderId",
        });
    }

    try {
      const isTest = process.env.KHALTI_SECRET_KEY.includes("simulated");
      let khaltiResponse;

      if (isTest) {
       
        khaltiResponse = {
          data: {
            idx: "simulated123",
            amount,
            token,
            status: "success",
          },
        };
        
      } else {
        khaltiResponse = await axios.post(
          "https://khalti.com/api/v2/payment/verify/",
          { token, amount },
          {
            headers: {
              Authorization: `Key ${process.env.KHALTI_SECRET_KEY}`,
            },
          }
        );
      }

    
      const paymentOrder = await PaymentService.getPaymentOrderById(
        paymentOrderId
      );

      await paymentOrder.populate({
        path: "orders",
        populate: { path: "orderItems" }, 
      });

      paymentOrder.status = PaymentStatus.COMPLETED;
      paymentOrder.paymentLinkId = token;
      await paymentOrder.save();

      
      for (let ord of paymentOrder.orders) {
        const order = await OrderService.findOrderById(ord._id);

        order.paymentStatus = PaymentStatus.COMPLETED;
        await order.save();

        const transaction = await TransactionService.createTransaction(order._id);

        await SellerReportService.updateReportForTransaction(transaction);
      }

      const userEmail = req.user?.email || "testuser@gmail.com"; 

      await sendVerificationEmail(
        userEmail,
        "Payment Successful",
        `<p>Your payment for Order(s) ${paymentOrder.orders.map(o => o._id).join(
          ", "
        )} of amount ${
          paymentOrder.amount / 100
        } NPR was successful. Thank you!</p>`
      );

      return res.status(200).json({
        success: true,
        message: "Payment verified successfully",
        khaltiData: khaltiResponse.data,
        paymentOrder,
        amountInRupees: paymentOrder.amount / 100,
      });


    } catch (error) {
      console.error(
        "Payment verification error:",
        error.response?.data || error.message
      );

     
      const paymentOrder = await PaymentService.getPaymentOrderById(
        paymentOrderId
      );
      if (paymentOrder) {
        paymentOrder.status = PaymentStatus.FAILED;
        await paymentOrder.save();
      }

      return res.status(400).json({
        success: false,
        error: error.response?.data || error.message,
      });
    }
  }
}

module.exports = new PaymentController();
