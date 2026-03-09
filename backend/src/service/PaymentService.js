const axios = require("axios");
const PaymentStatus = require("../domain/PaymentStatus");
const PaymentOrder = require("../model/PaymentOrder");

class PaymentService {
  async createOrder(user, orders, paymentMethod) {
    if (paymentMethod !== "KHALTI") return null;

    const amount = orders.reduce(
      (sum, order) => sum + order.totalSellingPrice,
      0
    );

    const paymentOrder = new PaymentOrder({
      amount,
      user: user._id,
      orders: orders.map((order) => order._id),
      paymentMethod,
      status: PaymentStatus.PENDING,
    });

    return await paymentOrder.save();
  }

  async getPaymentOrderById(orderId) {
    const paymentOrder = await PaymentOrder.findById(orderId);
    if (!paymentOrder) {
      throw new Error("Payment order not found");
    }
    return paymentOrder;
  }

  async getPaymentOrderByPaymentLinkId(paymentLinkId) {
    const paymentOrder = await PaymentOrder.findOne({ paymentLinkId });
    if (!paymentOrder) {
      throw new Error("Payment Order not found");
    }
    return paymentOrder;
  }

  async generateKhaltiPaymentLink(paymentOrder) {
    try {
      const isTest = process.env.KHALTI_SECRET_KEY.includes("simulated");

      if (isTest) {
        return {
          payment_url: `https://khalti.com/simulated/payment/${paymentOrder._id}`,
          pidx: "simulated_pidx_12345",
          message: "Simulated test payment link",
        };
      }

      const response = await axios.post(
        "https://khalti.com/api/v2/payment/initiate/",
        {
          amount: paymentOrder.amount , 
          order_id: paymentOrder._id,
          product_name: "Order Payment",
          return_url: "http://localhost:3000/payment-success",
        },
        {
          headers: {
            Authorization: `Key ${process.env.KHALTI_SECRET_KEY}`,
            "Content-Type": "application/json",
          },
        }
      );

      return response.data;

    } catch (err) {
      console.error("Error generating KHALTI link:", err.message);
      throw new Error("Failed to create KHALTI payment link");
    }
  }
}

module.exports = new PaymentService();
