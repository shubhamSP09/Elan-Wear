import React from "react";
import { useNavigate } from "react-router-dom";
import qrCodeImage from "../images/qrCodeImage.png";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

const UPIPayment = () => {
  const navigate = useNavigate();
  const upiId = "shubhampatil9237@ibl";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(upiId);
    alert("UPI ID copied to clipboard!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4">
      <div className="max-w-md mx-auto">
        {/* Header with back button */}
        <div className="mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowBackIcon className="mr-2" />
            Back to checkout
          </button>
        </div>

        {/* Main card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          {/* Title */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              UPI Payment
            </h1>
            <p className="text-gray-600">
              Scan the QR code to complete your payment
            </p>
          </div>

          {/* QR Code Section */}
          <div className="mb-8">
            <div className="bg-gray-50 p-6 rounded-xl mb-4 flex justify-center items-center">
              <div className="relative">
                <img
                  src={qrCodeImage}
                  alt="UPI QR Code"
                  className="w-64 h-64 mx-auto border-4 border-white shadow-sm"
                />
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  SCAN ME
                </div>
              </div>
            </div>
            <p className="text-center text-sm text-gray-500">
              Use Google Pay, PhonePe, Paytm, or any UPI app
            </p>
          </div>

          {/* UPI ID Section */}
          <div className="mb-8">
            <p className="text-sm font-medium text-gray-700 mb-2">
              Or send payment to this UPI ID:
            </p>
            <div
              onClick={copyToClipboard}
              className="flex items-center justify-between bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg p-3 cursor-pointer transition-colors active:scale-[0.98]"
            >
              <div className="font-mono font-semibold text-gray-900">
                {upiId}
              </div>
              <div className="text-blue-600 text-sm font-medium">Copy</div>
            </div>
          </div>

          {/* Instructions */}
          <div className="mb-8 p-4 bg-blue-50 border border-blue-100 rounded-lg">
            <h3 className="font-medium text-blue-900 mb-2">How to pay:</h3>
            <ol className="text-sm text-blue-800 space-y-1.5">
              <li>1. Open any UPI app on your phone</li>
              <li>2. Tap on "Scan QR Code"</li>
              <li>3. Point camera at the QR code above</li>
              <li>4. Enter UPI PIN to confirm payment</li>
            </ol>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <button
              onClick={() => {
                alert("Thank you! Your payment has been recorded.");
                navigate("/orders");
              }}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3.5 px-4 rounded-lg transition-colors shadow-md hover:shadow-lg"
            >
              I have completed payment
            </button>

            <button
              onClick={() => navigate(-1)}
              className="w-full border border-gray-300 hover:border-gray-400 text-gray-700 font-medium py-3 px-4 rounded-lg transition-colors hover:bg-gray-50"
            >
              Cancel and go back
            </button>
          </div>

          {/* Footer note */}
          <div className="mt-6 pt-4 border-t border-gray-100 text-center">
            <p className="text-xs text-gray-500">
              Payment is processed securely via UPI
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UPIPayment;
