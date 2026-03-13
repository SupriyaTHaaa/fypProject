const axios = require("axios");
const PaymentStatus = require("../domain/PaymentStatus");
const PaymentOrder = require("../model/PaymentOrder");

class PaymentService {
  async createOrder(user, cartItems, paymentMethod) {
    const amount = cartItems.reduce(
      (sum, item) => sum + (item.totalSellingPrice || item.price || 0),
      0,
    );

    const paymentOrder = new PaymentOrder({
      amount,
      user: user._id,
      orders: cartItems,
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
      console.log("Generating Khalti link for order:", paymentOrder._id);
      console.log("Amount in paisa:", paymentOrder.amount * 100);
      console.log(
        "Using secret key:",
        process.env.KHALTI_SECRET_KEY?.slice(0, 15) + "...",
      );

      const response = await axios.post(
        "https://dev.khalti.com/api/v2/epayment/initiate/", // ← v2 URL
        {
          return_url: `http://localhost:5173/payment/success?paymentOrderId=${paymentOrder._id}`, // ← your Vite port
          website_url: "http://localhost:5173",
          amount: paymentOrder.amount * 100, // NPR to paisa
          purchase_order_id: paymentOrder._id.toString(),
          purchase_order_name: "Order Payment",
        },
        {
          headers: {
            Authorization: `Key ${process.env.KHALTI_SECRET_KEY}`,
            "Content-Type": "application/json",
          },
        },
      );

      console.log("Khalti link generated:", response.data);
      return response.data.payment_url; // ← return just the URL string
    } catch (err) {
      console.error("Khalti link error:", err.response?.data || err.message);
      throw new Error(
        "Failed to create Khalti payment link: " +
          JSON.stringify(err.response?.data || err.message),
      );
    }
  }
}

module.exports = new PaymentService();
