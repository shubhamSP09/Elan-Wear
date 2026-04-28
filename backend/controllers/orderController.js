import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import razorpay from "../config/razorpay.js";
import crypto from "crypto";

// Placing order using COD method
const placeOrder = async (req, res) => {
  try {
    const { items, amount, address, paymentMethod, payment } = req.body;
    const userId = req.user.id;

    const orderData = {
      userId,
      items,
      address,
      amount,
      paymentMethod: paymentMethod || "COD",
      payment: payment || false,
      date: Date.now(),
    };

    const newOrder = new orderModel(orderData);

    await newOrder.save();

    await userModel.findByIdAndUpdate(userId, { cartData: {} });
    res.json({ success: true, message: "OrderPlaced" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// Placing order using upi method
const placeOrderUpi = async (req, res) => {
  try {
    const { amount } = req.body;
    const options = {
      amount: amount * 100, //converted to paise
      currency: "INR",
      receipt: "rcpt_" + Date.now(),
    };
    const order = await razorpay.orders.create(options);

    return res.json({ success: true, order });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Verify payment
const verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      orderData,
    } = req.body;

    const userId = req.user.id;
    const secret = process.env.RAZORPAY_KEY_SECRET;

    const generated_signature = crypto
      .createHmac("sha256", secret)
      .update(razorpay_order_id + "|" + razorpay_payment_id)
      .digest("hex");

    // ✅ VERIFY PAYMENT
    if (generated_signature === razorpay_signature) {
      // ✅ CREATE ORDER
      const newOrder = new orderModel({
        userId,
        items: orderData.items,
        address: orderData.address,
        amount: orderData.amount,
        paymentMethod: "UPI",
        payment: true,
        razorpay_order_id,
        razorpay_payment_id,
        date: Date.now(),
      });

      await newOrder.save();

      // ✅ CLEAR CART
      await userModel.findByIdAndUpdate(userId, { cartData: {} });

      return res.json({
        success: true,
        message: "Payment Verified & Order Placed",
      });
    } else {
      return res.json({
        success: false,
        message: "Invalid Payment Signature",
      });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

//All orders for admin panal
const allOrder = async (req, res) => {
  try {
    const orders = await orderModel.find({});
    res.json({ success: true, orders });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

//user order data for forntend
const userOrder = async (req, res) => {
  try {
    const userId = req.user.id;

    const orders = await orderModel.find({ userId });

    res.json({ success: true, orders });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

//update order status from admin pannel
const updateStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;
    await orderModel.findByIdAndUpdate(orderId, { status });
    res.json({ success: true, message: "Status Updated" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export {
  placeOrder,
  placeOrderUpi,
  verifyPayment,
  allOrder,
  userOrder,
  updateStatus,
};
