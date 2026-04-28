import React, { useContext, useRef, useState } from "react";
import { toast } from "react-toastify";
import { ShopContext } from "../context/ShopContext";

const VerifyOtp = () => {
  const { verifyEmail, resendOtp, navigate } = useContext(ShopContext);
  const [otp1, setOtp1] = useState("");
  const [otp2, setOtp2] = useState("");
  const [otp3, setOtp3] = useState("");
  const [otp4, setOtp4] = useState("");
  const [otp5, setOtp5] = useState("");
  const [otp6, setOtp6] = useState("");

  const OTP = otp1 + otp2 + otp3 + otp4 + otp5 + otp6;

  const inputRef = useRef([]);

  // ================= HANDLE PASTE =================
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

  // ================= SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (OTP.length !== 6) {
      return toast.error("Enter full OTP");
    }

    const response = await verifyEmail(OTP);

    if (response.success) {
      toast.success(response.message);
      setTimeout(() => navigate("/"), 500);
    } else {
      toast.error(response.message);
    }
  };
  // ================= RESEND =================
  const handleResendOtp = async () => {
    try {
      const response = await resendOtp();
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
        {/* Title */}
        <h2 className="text-2xl font-semibold text-center text-gray-800">
          Verify Email
        </h2>

        <p className="text-sm text-gray-500 text-center mt-2">
          Enter the 6-digit OTP sent to your email
        </p>

        {/* OTP Inputs */}
        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-6">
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

          {/* Resend */}
          <p
            onClick={handleResendOtp}
            className="text-sm text-gray-600 cursor-pointer hover:text-gray-900 text-center"
          >
            Resend OTP
          </p>

          {/* Button */}
          <button
            type="submit"
            className="bg-gray-900 text-white py-3 rounded-md text-sm font-medium hover:bg-gray-800 transition"
          >
            Verify Email
          </button>
        </form>
      </div>
    </div>
  );
};

export default VerifyOtp;
