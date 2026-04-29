import React, { useContext, useRef, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

const VerifyOtpPage = () => {
  const { verifyResetOtp, resendResetOtp } = useContext(ShopContext);
  const navigate = useNavigate();

  const [otp1, setOtp1] = useState("");
  const [otp2, setOtp2] = useState("");
  const [otp3, setOtp3] = useState("");
  const [otp4, setOtp4] = useState("");
  const [otp5, setOtp5] = useState("");
  const [otp6, setOtp6] = useState("");

  const OTP = otp1 + otp2 + otp3 + otp4 + otp5 + otp6;
  const inputRef = useRef([]);
  const email = localStorage.getItem("resetEmail");

  // Handle paste
  const handlePaste = (e) => {
    e.preventDefault();
    const data = e.clipboardData.getData("text").trim();
    if (!/^\d+$/.test(data)) return;

    const digits = data.slice(0, 6).split("");
    setOtp1(digits[0] || "");
    setOtp2(digits[1] || "");
    setOtp3(digits[2] || "");
    setOtp4(digits[3] || "");
    setOtp5(digits[4] || "");
    setOtp6(digits[5] || "");

    const lastIndex = digits.length - 1;
    inputRef.current[lastIndex]?.focus();
  };

  // Submit verification
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (OTP.length !== 6) {
      return toast.error("Enter full OTP");
    }

    const response = await verifyResetOtp(email, OTP);
    if (response.success) {
      toast.success(response.message);
      navigate("/reset-password");
    } else {
      toast.error(response.message);
    }
  };

  // Resend OTP
  const handleResendOtp = async () => {
    try {
      const response = await resendResetOtp(email);
      if (response.success) {
        toast.success(response.message);
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white border border-gray-200 rounded-xl shadow-sm p-8">
        <h2 className="text-2xl font-semibold text-center text-gray-800">
          Verify OTP
        </h2>

        <p className="text-sm text-gray-500 text-center mt-2 break-words">
          Enter the 6-digit OTP sent to{" "}
          <span className="font-medium">{email}</span>
        </p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-6">
          {/* 6 OTP Inputs */}
          <div className="flex justify-between gap-2">
            {[otp1, otp2, otp3, otp4, otp5, otp6].map((val, i) => (
              <input
                key={i}
                type="text"
                maxLength={1}
                value={val}
                ref={(el) => (inputRef.current[i] = el)}
                onChange={(e) => {
                  const value = e.target.value;
                  const setters = [
                    setOtp1,
                    setOtp2,
                    setOtp3,
                    setOtp4,
                    setOtp5,
                    setOtp6,
                  ];
                  setters[i](value);
                  if (value && i < 5) {
                    inputRef.current[i + 1]?.focus();
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "Backspace" && !val && i > 0) {
                    inputRef.current[i - 1]?.focus();
                  }
                }}
                onPaste={handlePaste}
                className="w-12 h-12 border border-gray-300 rounded-md text-center text-lg outline-none focus:border-gray-900"
              />
            ))}
          </div>

          {/* Resend OTP */}
          <p
            onClick={handleResendOtp}
            className="text-sm text-gray-600 cursor-pointer hover:text-gray-900 text-center"
          >
            Resend OTP
          </p>

          {/* Submit Button */}
          <button
            type="submit"
            className="bg-gray-900 text-white py-3 rounded-md text-sm font-medium hover:bg-gray-800 transition"
          >
            Verify OTP
          </button>
        </form>
      </div>
    </div>
  );
};

export default VerifyOtpPage;
