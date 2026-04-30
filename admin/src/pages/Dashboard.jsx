import React, { useEffect, useState } from "react";
import axios from "axios";
import { backendUrl } from "../App";
import { toast } from "react-toastify";

// Helper: format currency (INR)
const formatCurrency = (n) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);

// Helper: order status badge styles
const getStatusBadgeClass = (s) => {
  const map = {
    Delivered: "bg-green-100 text-green-800",
    Shipped: "bg-blue-100 text-blue-800",
    "Out For Delivery": "bg-teal-100 text-teal-800",
    Packing: "bg-yellow-100 text-yellow-800",
    "Order Placed": "bg-yellow-100 text-yellow-800",
  };
  return map[s] || "bg-gray-100 text-gray-600";
};

// ── Skeleton Loader ──────────────────────────────────────────
const Skeleton = ({ className = "" }) => (
  <div className={`animate-pulse bg-gray-200 rounded ${className}`} />
);

// ── SIMPLE ORDER STATUS SUMMARY (no SVG) ─────────────────────
const OrderStatusSummary = ({ pending, shipped, delivered, isLoading }) => {
  if (isLoading) return <Skeleton className="h-20 w-full" />;

  const items = [
    {
      label: "Pending",
      count: pending,
      color: "bg-yellow-400",
      textColor: "text-yellow-700",
    },
    {
      label: "Shipped",
      count: shipped,
      color: "bg-blue-500",
      textColor: "text-blue-700",
    },
    {
      label: "Delivered",
      count: delivered,
      color: "bg-green-500",
      textColor: "text-green-700",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      {items.map((item) => (
        <div
          key={item.label}
          className="bg-gray-50 rounded-lg p-3 border border-gray-100"
        >
          <div className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${item.color}`} />
            <span className="text-xs text-gray-500 uppercase tracking-wide">
              {item.label}
            </span>
          </div>
          <p className={`text-2xl font-bold mt-1 ${item.textColor}`}>
            {item.count}
          </p>
        </div>
      ))}
    </div>
  );
};

// ── Status Breakdown (Progress Bars) ─────────────────────────
const StatusBreakdown = ({
  delivered,
  shipped,
  pending,
  totalOrders,
  isLoading,
}) => {
  const breakdown = [
    { label: "Delivered", count: delivered, colorClass: "bg-green-500" },
    {
      label: "Shipped / Out for delivery",
      count: shipped,
      colorClass: "bg-blue-500",
    },
    { label: "Pending / Packing", count: pending, colorClass: "bg-yellow-400" },
  ];

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl border border-gray-100 p-4">
        <p className="text-sm font-medium text-gray-700 mb-4">
          Status breakdown
        </p>
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-8 mb-3 w-full" />
        ))}
      </div>
    );
  }

  const safeTotal = totalOrders || 1;
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-4">
      <p className="text-sm font-medium text-gray-700 mb-4">Status breakdown</p>
      {breakdown.map(({ label, count, colorClass }) => {
        const percent = Math.round((count / safeTotal) * 100);
        return (
          <div key={label} className="mb-4 last:mb-0">
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-gray-600">{label}</span>
              <span className="text-gray-400">
                {count} ({percent}%)
              </span>
            </div>
            <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${colorClass}`}
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ── Recent Orders Table (unchanged, but simplified) ──────────
const RecentOrders = ({ orders, isLoading }) => {
  if (isLoading) {
    return (
      <div className="bg-white rounded-xl border border-gray-100 p-4">
        <p className="text-sm font-medium text-gray-700 mb-4">Recent orders</p>
        {[1, 2, 3, 4, 5].map((i) => (
          <Skeleton key={i} className="h-8 w-full mb-2" />
        ))}
      </div>
    );
  }

  if (!orders?.length) {
    return (
      <div className="bg-white rounded-xl border border-gray-100 p-4">
        <p className="text-sm font-medium text-gray-700 mb-4">Recent orders</p>
        <p className="text-sm text-gray-400 text-center py-8">
          No recent orders found.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-4">
      <p className="text-sm font-medium text-gray-700 mb-4">Recent orders</p>
      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-sm min-w-[800px]">
          <thead>
            <tr className="border-b border-gray-100">
              {[
                "Order ID",
                "Customer",
                "Items",
                "Amount",
                "Payment",
                "Status",
                "Date",
              ].map((h) => (
                <th
                  key={h}
                  className="text-left text-xs text-gray-400 font-normal pb-2.5 pr-4"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => {
              const itemCount =
                order.items?.reduce((s, i) => s + (i.quantity || 1), 0) || "—";
              const customerName = order.address
                ? `${order.address.firstName || ""} ${order.address.lastName || ""}`.trim()
                : "—";
              const date = order.date
                ? new Date(order.date).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                  })
                : "—";
              return (
                <tr
                  key={order._id}
                  className="border-b border-gray-50 hover:bg-gray-50"
                >
                  <td className="py-3 pr-4 font-mono text-xs text-gray-400">
                    #{String(order._id).slice(-6)}
                  </td>
                  <td className="py-3 pr-4 text-gray-700 truncate max-w-[120px]">
                    {customerName}
                  </td>
                  <td className="py-3 pr-4 text-gray-400">{itemCount}</td>
                  <td className="py-3 pr-4 font-medium text-gray-800">
                    {formatCurrency(order.amount)}
                  </td>
                  <td className="py-3 pr-4 text-gray-400">
                    {order.paymentMethod || "—"}
                  </td>
                  <td className="py-3 pr-4">
                    <span
                      className={`text-xs px-2 py-1 rounded-full font-medium ${getStatusBadgeClass(order.status)}`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="py-3 text-gray-400">{date}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {/* Mobile Cards */}
      <div className="md:hidden flex flex-col gap-3">
        {orders.map((order) => {
          const itemCount =
            order.items?.reduce((s, i) => s + (i.quantity || 1), 0) || "—";
          const customerName = order.address
            ? `${order.address.firstName || ""} ${order.address.lastName || ""}`.trim()
            : "—";
          const date = order.date
            ? new Date(order.date).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })
            : "—";
          return (
            <div
              key={order._id}
              className="bg-gray-50 rounded-lg p-4 border border-gray-100"
            >
              <div className="flex justify-between items-start mb-2">
                <span className="font-mono text-xs text-gray-400 bg-white px-2 py-1 rounded">
                  #{String(order._id).slice(-6)}
                </span>
                <span
                  className={`text-xs px-2 py-1 rounded-full font-medium ${getStatusBadgeClass(order.status)}`}
                >
                  {order.status}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm mb-2">
                <div>
                  <p className="text-xs text-gray-400">Customer</p>
                  <p className="font-medium truncate">{customerName}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Items</p>
                  <p className="font-medium">{itemCount}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Amount</p>
                  <p className="font-semibold">
                    {formatCurrency(order.amount)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">Payment</p>
                  <p className="font-medium truncate">
                    {order.paymentMethod || "—"}
                  </p>
                </div>
              </div>
              <div className="text-xs text-gray-400 pt-1 border-t border-gray-200">
                {date}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ── MAIN DASHBOARD ────────────────────────────────────────────
const Dashboard = ({ token }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const response = await axios.get(backendUrl + "/api/admin/dashboard", {
        headers: { token },
      });
      if (response.data.success) {
        setData(response.data.dashboard);
      } else {
        toast.error(response.data.message || "Failed to load dashboard");
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const statCards = [
    { label: "Total Revenue", key: "totalRevenue", format: formatCurrency },
    {
      label: "Total Orders",
      key: "totalOrders",
      format: (n) => n?.toLocaleString("en-IN"),
    },
    {
      label: "Products",
      key: "totalProducts",
      format: (n) => n?.toLocaleString("en-IN"),
    },
    {
      label: "Customers",
      key: "totalUsers",
      format: (n) => n?.toLocaleString("en-IN"),
    },
  ];

  return (
    <div className="flex-1 p-3 sm:p-4 md:p-6 max-w-full overflow-x-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-3">
        <h1 className="text-lg sm:text-xl font-semibold text-gray-800">
          Dashboard
        </h1>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400 bg-white border px-3 py-1 rounded-full">
            {new Date().toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </span>
          <button
            onClick={fetchDashboard}
            disabled={loading}
            className="text-sm px-3 py-1.5 rounded-lg border bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-50"
          >
            ↺ Refresh
          </button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        {loading
          ? [1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-xl p-4 border">
                <Skeleton className="h-3 w-1/2 mb-3" />
                <Skeleton className="h-7 w-3/4" />
              </div>
            ))
          : statCards.map(({ label, key, format }) => (
              <div
                key={key}
                className="bg-white rounded-xl p-4 border border-gray-100"
              >
                <p className="text-xs text-gray-400 mb-1.5">{label}</p>
                <p className="text-xl sm:text-2xl font-semibold text-gray-800">
                  {data ? format(data[key]) : "—"}
                </p>
              </div>
            ))}
      </div>

      {/* Middle Row: Order Status Summary + Progress Bars */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        {/* Simple status cards - NO SVG */}
        <div className="bg-white rounded-xl border border-gray-100 p-4">
          <p className="text-sm font-medium text-gray-700 mb-4">Order status</p>
          <OrderStatusSummary
            pending={data?.orderStatus?.pending || 0}
            shipped={data?.orderStatus?.shipped || 0}
            delivered={data?.orderStatus?.delivered || 0}
            isLoading={loading}
          />
        </div>

        {/* Progress bars */}
        <StatusBreakdown
          delivered={data?.orderStatus?.delivered || 0}
          shipped={data?.orderStatus?.shipped || 0}
          pending={data?.orderStatus?.pending || 0}
          totalOrders={data?.totalOrders}
          isLoading={loading}
        />
      </div>

      {/* Recent Orders */}
      <RecentOrders orders={data?.recentOrders} isLoading={loading} />
    </div>
  );
};

export default Dashboard;
