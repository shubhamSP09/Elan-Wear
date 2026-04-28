import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    phone: {
      type: Number,
      default: null,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    isAccountVerified: {
      type: Boolean,
      default: false,
    },
    verifyOtp: {
      type: String,
      default: false,
    },
    verifyOtpExpireAt: {
      type: Date,
    },
    cartData: {
      type: Object,
      default: {},
    },
  },
  { minimize: false },
);

const userModel = mongoose.model.user || mongoose.model("user", userSchema);

export default userModel;
