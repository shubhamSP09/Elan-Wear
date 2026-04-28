import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import {
  PersonOutline,
  EmailOutlined,
  PhoneOutlined,
  ShoppingBagOutlined,
  ReceiptOutlined,
} from "@mui/icons-material";

const Account = () => {
  const { getAccountDetails, navigate } = useContext(ShopContext);

  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadAccount = async () => {
      try {
        setLoading(true);
        const data = await getAccountDetails();

        if (data && data.user) {
          setUser(data.user);
          setOrders(data.orders || []);
        } else {
          setError("Failed to load account details");
        }
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    loadAccount();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-800 mx-auto"></div>
          <p className="mt-4 text-gray-500">Loading your account...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700 text-center">
          ❌ {error}
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-yellow-700 text-center">
          ⚠️ No user data found. Please try logging in again.
        </div>
      </div>
    );
  }

  // Get initials for avatar
  const getInitials = () => {
    if (!user.name) return "U";
    return user.name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        {/* Page Header */}
        <h1 className="text-3xl font-bold text-gray-800 mb-6">My Account</h1>

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
          <div className="bg-gradient-to-r from-gray-800 to-gray-700 px-6 py-4">
            <h2 className="text-xl font-semibold text-white flex items-center gap-2">
              <PersonOutline className="w-5 h-5" />
              Profile Information
            </h2>
          </div>
          <div className="p-6 flex flex-col sm:flex-row gap-6">
            {/* Avatar */}
            <div className="flex justify-center">
              <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 text-3xl font-bold shadow-inner">
                {getInitials()}
              </div>
            </div>

            {/* Details */}
            <div className="flex-1 space-y-3">
              <div className="flex items-start gap-3">
                <PersonOutline className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-500">Full Name</p>
                  <p className="text-gray-800 font-medium">{user.name}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <EmailOutlined className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-500">Email Address</p>
                  <p className="text-gray-800">{user.email}</p>
                </div>
              </div>
              {user.phone && (
                <div className="flex items-start gap-3">
                  <PhoneOutlined className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-500">Phone Number</p>
                    <p className="text-gray-800">{user.phone}</p>
                  </div>
                </div>
              )}
              {/* Optional Edit button */}
              <div className="pt-2">
                <button
                  onClick={() => navigate("/update-profile")}
                  className="text-sm text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-1"
                >
                  Edit Profile →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Orders Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="bg-gradient-to-r from-gray-800 to-gray-700 px-6 py-4">
            <h2 className="text-xl font-semibold text-white flex items-center gap-2">
              <ShoppingBagOutlined className="w-5 h-5" />
              My Orders
            </h2>
          </div>
          <div className="p-6">
            {orders.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-3">
                  <ReceiptOutlined className="w-12 h-12 mx-auto" />
                </div>
                <p className="text-gray-500">
                  You haven't placed any orders yet.
                </p>
                <button className="mt-4 px-5 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-700 transition">
                  Start Shopping
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order, idx) => (
                  <div
                    key={order._id || idx}
                    className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow bg-gray-50"
                  >
                    <div className="flex flex-wrap justify-between items-start gap-3 mb-3">
                      <div>
                        <p className="text-xs text-gray-500">Order ID</p>
                        <p className="font-mono text-sm text-gray-700">
                          {order._id ? order._id.slice(-10) : "N/A"}
                        </p>
                      </div>
                      <div className="flex gap-4">
                        <div>
                          <p className="text-xs text-gray-500">Total Amount</p>
                          <p className="font-semibold text-gray-800">
                            ₹{order.amount?.toLocaleString() || "0"}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Status</p>
                          <span
                            className={`inline-block px-2 py-1 text-xs rounded-full font-medium ${
                              order.status === "Delivered"
                                ? "bg-green-100 text-green-700"
                                : order.status === "Cancelled"
                                  ? "bg-red-100 text-red-700"
                                  : "bg-yellow-100 text-yellow-700"
                            }`}
                          >
                            {order.status || "Processing"}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-sm text-gray-600">
                      <p>
                        <span className="font-medium">Payment:</span>{" "}
                        {order.paymentMethod || "Not specified"}
                      </p>
                      {order.createdAt && (
                        <p className="text-xs text-gray-400 mt-1">
                          Placed on:{" "}
                          {new Date(order.createdAt).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                    {/* Optional: view details link */}
                    <div className="mt-3 text-right">
                      <button className="text-indigo-600 text-sm hover:underline">
                        View Details →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Account;
