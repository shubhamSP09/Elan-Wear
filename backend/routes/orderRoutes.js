import express from "express";

import {
  placeOrder,
  placeOrderUpi,
  allOrder,
  userOrder,
  updateStatus,
  verifyPayment,
} from "../controllers/orderController.js";
import adminAuth from "../middleware/adminAuth.js";
import authUser from "../middleware/auth.js";

const orderRouter = express.Router();

//admin features
orderRouter.post("/list", adminAuth, allOrder);
orderRouter.post("/status", adminAuth, updateStatus);

//payment features
orderRouter.post("/place", authUser, placeOrder);
orderRouter.post("/place-upi", authUser, placeOrderUpi);
orderRouter.post("/verify-payment", authUser, verifyPayment);

//user features
orderRouter.post("/userorders", authUser, userOrder);

export default orderRouter;
