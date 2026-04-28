import React, { useEffect, useState } from "react";
import axios from "axios";
import { backendUrl, currancy } from "../App";
import { toast } from "react-toastify";
import { assets } from "../assets/assets";

const Orders = ({ token }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeStatus, setActiveStatus] = useState("All");

  const statuses = [
    "All",
    "Order Placed",
    "Packing",
    "Shipped",
    "Out For Delivery",
    "Delivered",
  ];

  const featchAllOrders = async () => {
    if (!token) return;

    try {
      setLoading(true);
      const response = await axios.post(
        `${backendUrl}/api/order/list`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      if (response.data.success) {
        setOrders(response.data.orders);
      } else {
        toast.error(response.data.message);
      }
      console.log(response.data);
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const statusHandler = async (event, orderId) => {
    try {
      const response = await axios.post(
        `${backendUrl}/api/order/status`,
        { orderId, status: event.target.value },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      if (response.data.success) {
        await featchAllOrders();
        toast.success("Order status updated");
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    featchAllOrders();
  }, [token]);

  const statusStyle = (s) => {
    const map = {
      Delivered: "bg-green-100 text-green-800",
      Shipped: "bg-blue-100 text-blue-800",
      "Out For Delivery": "bg-teal-100 text-teal-800",
      Packing: "bg-yellow-100 text-yellow-800",
      "Order Placed": "bg-yellow-100 text-yellow-800",
    };
    return map[s] || "bg-gray-100 text-gray-600";
  };

  // Filter orders based on active status
  const filteredOrders =
    activeStatus === "All"
      ? orders
      : orders.filter((order) => order.status === activeStatus);

  // Count orders per status
  const statusCounts = {
    All: orders.length,
    "Order Placed": orders.filter((o) => o.status === "Order Placed").length,
    Packing: orders.filter((o) => o.status === "Packing").length,
    Shipped: orders.filter((o) => o.status === "Shipped").length,
    "Out For Delivery": orders.filter((o) => o.status === "Out For Delivery")
      .length,
    Delivered: orders.filter((o) => o.status === "Delivered").length,
  };

  // Calculate total revenue for filtered orders
  const filteredRevenue = filteredOrders.reduce(
    (total, order) => total + order.amount,
    0,
  );

  // Skeleton component
  const Skeleton = ({ className = "" }) => (
    <div className={`animate-pulse bg-gray-200 rounded ${className}`} />
  );

  return (
    <div className="flex-1 p-3 sm:p-4 md:p-6 max-w-full overflow-x-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-3">
        <div>
          <h1 className="text-lg sm:text-xl font-semibold text-gray-800">
            Order Management
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Total Orders: {orders.length}
          </p>
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="text-right bg-white border border-gray-200 px-4 py-2 rounded-lg">
            <p className="text-xs text-gray-400">Filtered Revenue</p>
            <p className="text-lg font-semibold text-gray-800">
              {currancy}
              {filteredRevenue.toFixed(2)}
            </p>
          </div>
          <button
            onClick={featchAllOrders}
            disabled={loading}
            className="text-sm px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-50 cursor-pointer transition-colors whitespace-nowrap"
          >
            ↺ Refresh
          </button>
        </div>
      </div>

      {/* Status Tabs */}
      <div className="mb-6 border-b border-gray-200 overflow-x-auto">
        <div className="flex gap-1 sm:gap-2 min-w-max">
          {statuses.map((status) => (
            <button
              key={status}
              onClick={() => setActiveStatus(status)}
              className={`px-4 py-2 text-sm font-medium transition-all whitespace-nowrap ${
                activeStatus === status
                  ? "text-gray-900 border-b-2 border-gray-900"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {status}
              <span className="ml-2 text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                {statusCounts[status]}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Loading State */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-white rounded-xl border border-gray-100 p-6"
            >
              <div className="flex flex-col lg:flex-row gap-6">
                <div className="lg:w-2/3">
                  <div className="flex items-center gap-4 mb-6">
                    <Skeleton className="w-14 h-14 rounded-lg" />
                    <div>
                      <Skeleton className="h-5 w-48 mb-2" />
                      <Skeleton className="h-3 w-32" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Skeleton className="h-4 w-32 mb-3" />
                      <div className="space-y-2">
                        <Skeleton className="h-4 w-40" />
                        <Skeleton className="h-4 w-32" />
                        <Skeleton className="h-4 w-48" />
                      </div>
                    </div>
                    <div>
                      <Skeleton className="h-4 w-32 mb-3" />
                      <div className="space-y-2">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="lg:w-1/3">
                  <Skeleton className="h-32 w-full rounded-lg" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-100 p-8 text-center">
          <p className="text-gray-500">
            No orders found in "{activeStatus}" status.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order, index) => (
            <div
              key={index}
              className="bg-white rounded-xl border border-gray-100 p-4 sm:p-6 hover:shadow-sm transition-shadow"
            >
              <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                {/* Left Section */}
                <div className="lg:w-2/3">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="bg-gray-100 p-3 rounded-lg">
                      <img
                        src={assets.parcel_icon}
                        alt=""
                        className="w-8 h-8"
                      />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-semibold text-gray-800">
                        Order #{String(order._id).slice(-8).toUpperCase()}
                      </h3>
                      <p className="text-xs text-gray-400">
                        {new Date(order.date).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Customer Info */}
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-3">
                        Customer Information
                      </h4>
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-gray-800">
                          {order.address.firstName} {order.address.lastName}
                        </p>
                        <p className="text-sm text-gray-600">
                          {order.address.phone}
                        </p>
                        <p className="text-sm text-gray-600">
                          {order.address.street}
                        </p>
                        <p className="text-sm text-gray-600">
                          {order.address.city}, {order.address.state},{" "}
                          {order.address.country}
                        </p>
                        <p className="text-sm text-gray-600">
                          {order.address.pincode &&
                            `PIN: ${order.address.pincode}`}
                        </p>
                      </div>
                    </div>

                    {/* Order Summary */}
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-3">
                        Order Summary
                      </h4>
                      <div className="space-y-3">
                        {order.items.map((item, i) => (
                          <div
                            key={i}
                            className="flex justify-between items-start"
                          >
                            <div className="flex-1">
                              <p className="text-sm font-medium text-gray-800">
                                {item.name}
                              </p>
                              <p className="text-xs text-gray-400">
                                Size: {item.size} × {item.quantity}
                              </p>
                            </div>
                            <p className="text-sm font-semibold text-gray-800">
                              {currancy}
                              {(item.price * item.quantity).toFixed(2)}
                            </p>
                          </div>
                        ))}
                        <div className="pt-2 border-t border-gray-100">
                          <div className="flex justify-between">
                            <p className="text-sm font-medium text-gray-700">
                              Subtotal
                            </p>
                            <p className="text-sm font-semibold text-gray-800">
                              {currancy}
                              {order.amount}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Section */}
                <div className="lg:w-1/3 lg:border-l lg:pl-6 pt-4 lg:pt-0">
                  <div className="space-y-4">
                    <div className="text-center bg-gray-50 rounded-lg p-4">
                      <p className="text-xs text-gray-400 mb-1">Total Amount</p>
                      <p className="text-2xl font-bold text-gray-800">
                        {currancy}
                        {order.amount.toFixed(2)}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-2">
                        Payment Status
                      </p>
                      <div
                        className={`px-4 py-2 rounded-lg text-center ${
                          order.payment
                            ? "bg-green-100 text-green-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        <p className="text-sm font-semibold">
                          {order.payment ? "PAID" : "PENDING"}
                        </p>
                        <p className="text-xs">{order.paymentMethod}</p>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-2">
                        Update Order Status
                      </p>
                      <select
                        onChange={(e) => statusHandler(e, order._id)}
                        value={order.status}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-gray-400 transition-colors bg-white"
                      >
                        <option value="Order Placed">Order Placed</option>
                        <option value="Packing">Packing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Out For Delivery">
                          Out For Delivery
                        </option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </div>

                    {/* Status Badge */}
                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-2">
                        Current Status
                      </p>
                      <span
                        className={`inline-block text-xs px-3 py-1.5 rounded-full font-medium ${statusStyle(
                          order.status,
                        )}`}
                      >
                        {order.status}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
