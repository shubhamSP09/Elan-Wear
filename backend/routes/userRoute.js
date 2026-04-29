import express from "express";
import {
  loginUser,
  registerUser,
  myAccount,
  adminLogin,
  verifyEmail,
  resendOTP,
  updateProfile,
  forgotPassword,
  verifyResetOtp,
  resetPassword,
} from "../controllers/userController.js";
import authUser from "../middleware/auth.js";

//user router
const userRouter = express.Router();

userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);
userRouter.post("/forgot-password", forgotPassword);
userRouter.post("/verify-reset-otp", verifyResetOtp);
userRouter.post("/reset-password", resetPassword);
userRouter.post("/verify-otp", authUser, verifyEmail);
userRouter.post("/resend-otp", authUser, resendOTP);
userRouter.get("/account", authUser, myAccount);
userRouter.post("/update", authUser, updateProfile);

userRouter.post("/admin", adminLogin);
export default userRouter;
