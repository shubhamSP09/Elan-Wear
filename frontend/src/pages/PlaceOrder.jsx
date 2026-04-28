import React, { useContext, useState } from "react";
import Title from "../components/Title";
import CartTotal from "../components/CartTotal";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PaymentIcon from "@mui/icons-material/Payment";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import { ShopContext } from "../context/ShopContext";

const PlaceOrder = () => {
  const [method, setMethod] = useState("upi");
  const { placeOrder, upiPayment, getCartTotalAmount } =
    useContext(ShopContext);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",
    phone: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (method === "cod") {
      await placeOrder(formData, method);
    } else {
      await upiPayment(formData);
    }
  };
  return (
    <div className="min-h-screen bg-gray-50 py-4 px-3 sm:py-6 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-10">
          <div className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            <Title text1={"Place"} text2={"Order"} />
          </div>
          <p className="text-sm sm:text-base text-gray-600">
            Complete your order details below
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="flex flex-col lg:flex-row gap-4 sm:gap-6">
            {/* LEFT: DELIVERY INFO */}
            <div className="lg:w-2/3">
              <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-4 sm:mb-6 border border-gray-200">
                <div className="flex items-center mb-4 sm:mb-6 pb-2 sm:pb-3 border-b border-gray-200">
                  <div className="mr-2 sm:mr-3 p-2 bg-blue-100 rounded-lg">
                    <LocationOnIcon className="text-blue-600 text-lg sm:text-2xl" />
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                    Delivery Information
                  </h2>
                </div>

                <div className="space-y-4 sm:space-y-5">
                  {/* Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                        First Name
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 rounded-md py-2 sm:py-3 px-3 sm:px-4 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                        Last Name
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 rounded-md py-2 sm:py-3 px-3 sm:px-4 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-300 rounded-md py-2 sm:py-3 px-3 sm:px-4 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  {/* Street */}
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                      Street Address
                    </label>
                    <input
                      type="text"
                      name="street"
                      value={formData.street}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-300 rounded-md py-2 sm:py-3 px-3 sm:px-4 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  {/* City & State */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                        City
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 rounded-md py-2 sm:py-3 px-3 sm:px-4 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                        State
                      </label>
                      <input
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 rounded-md py-2 sm:py-3 px-3 sm:px-4 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  {/* Zip & Country */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                        Zip Code
                      </label>
                      <input
                        type="text"
                        name="zipCode"
                        value={formData.zipCode}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 rounded-md py-2 sm:py-3 px-3 sm:px-4 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                        Country
                      </label>
                      <input
                        type="text"
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 rounded-md py-2 sm:py-3 px-3 sm:px-4 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-300 rounded-md py-2 sm:py-3 px-3 sm:px-4 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: PAYMENT + TOTAL */}
            <div className="lg:w-1/3">
              {/* Payment Method */}
              <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-4 sm:mb-6 border border-gray-200">
                <div className="flex items-center mb-4 sm:mb-6 pb-2 sm:pb-3 border-b border-gray-200">
                  <div className="mr-2 sm:mr-3 p-2 bg-purple-100 rounded-lg">
                    <PaymentIcon className="text-purple-600 text-lg sm:text-2xl" />
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                    Payment Method
                  </h2>
                </div>

                <div className="space-y-3 sm:space-y-4">
                  {/* UPI Option - First */}
                  <div
                    className={`p-3 sm:p-4 border rounded-lg cursor-pointer transition-all ${
                      method === "upi"
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 bg-white hover:border-gray-300"
                    }`}
                    onClick={() => setMethod("upi")}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 sm:gap-3">
                        <div
                          className={`p-1.5 sm:p-2 rounded-full ${method === "upi" ? "bg-blue-100" : "bg-gray-100"}`}
                        >
                          <div className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center">
                            <span className="text-sm sm:text-base font-bold">
                              UPI
                            </span>
                          </div>
                        </div>
                        <div>
                          <p className="font-medium text-sm sm:text-base">
                            UPI Payment
                          </p>
                          <p className="text-xs sm:text-sm text-gray-500">
                            Google Pay, PhonePe, Paytm
                          </p>
                        </div>
                      </div>
                      <div
                        className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full border-4 ${
                          method === "upi"
                            ? "border-blue-500 bg-white"
                            : "border-gray-300 bg-white"
                        }`}
                      ></div>
                    </div>

                    {/* UPI Message - only show when selected */}
                    {method === "upi" && (
                      <div className="mt-3 sm:mt-4 p-2 sm:p-3 bg-blue-100 border border-blue-200 rounded">
                        <div className="flex items-start gap-2">
                          <PaymentIcon
                            fontSize="small"
                            className="text-blue-600 mt-0.5 text-sm sm:text-base"
                          />
                          <div>
                            <p className="text-xs sm:text-sm font-medium text-blue-800">
                              Pay Using Any UPI App
                            </p>
                            <p className="text-xs text-blue-700 mt-1">
                              You'll be redirected to complete your UPI payment
                              securely.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* COD Option - Second */}
                  <div
                    className={`p-3 sm:p-4 border rounded-lg cursor-pointer transition-all ${
                      method === "cod"
                        ? "border-green-500 bg-green-50"
                        : "border-gray-200 bg-white hover:border-gray-300"
                    }`}
                    onClick={() => setMethod("cod")}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 sm:gap-3">
                        <div
                          className={`p-1.5 sm:p-2 rounded-full ${method === "cod" ? "bg-green-100" : "bg-gray-100"}`}
                        >
                          <div className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center">
                            <span className="text-lg sm:text-xl font-medium">
                              ₹
                            </span>
                          </div>
                        </div>
                        <div>
                          <p className="font-medium text-sm sm:text-base">
                            Cash on Delivery
                          </p>
                          <p className="text-xs sm:text-sm text-gray-500">
                            Pay when delivered
                          </p>
                        </div>
                      </div>
                      <div
                        className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full border-4 ${
                          method === "cod"
                            ? "border-green-500 bg-white"
                            : "border-gray-300 bg-white"
                        }`}
                      ></div>
                    </div>

                    {/* COD Message - only show when selected */}
                    {method === "cod" && (
                      <div className="mt-3 sm:mt-4 p-2 sm:p-3 bg-green-100 border border-green-200 rounded">
                        <div className="flex items-start gap-2">
                          <LocalShippingIcon
                            fontSize="small"
                            className="text-green-600 mt-0.5 text-sm sm:text-base"
                          />
                          <div>
                            <p className="text-xs sm:text-sm font-medium text-green-800">
                              No Payment Required Now
                            </p>
                            <p className="text-xs text-green-700 mt-1">
                              Pay cash when you receive your order!
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Cart Total */}
              <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-4 sm:mb-6 border border-gray-200">
                <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-3 sm:mb-4">
                  Order Summary
                </h3>
                <CartTotal />
              </div>

              {/* Submit Button - Changes based on selected method */}
              <button
                type="submit"
                className={`w-full py-2.5 sm:py-3.5 rounded-md font-medium text-base sm:text-lg transition-colors ${
                  method === "upi"
                    ? "bg-blue-600 hover:bg-blue-700"
                    : "bg-green-600 hover:bg-green-700"
                } text-white`}
              >
                {method === "upi"
                  ? "Place Order (Pay via UPI)"
                  : "Place Order (Pay on Delivery)"}
              </button>

              <p className="text-center text-gray-500 text-xs sm:text-sm mt-3 sm:mt-4">
                Your information is secure with us
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PlaceOrder;
