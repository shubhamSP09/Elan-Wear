import React, { useEffect, useState } from "react";
import axios from "axios";
import { backendUrl } from "../App";
import { toast } from "react-toastify";

const fmt = (n) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);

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

const statusBarColor = (s) => {
  const map = {
    Delivered: "bg-green-500",
    Shipped: "bg-blue-500",
    Pending: "bg-yellow-400",
  };
  return map[s] || "bg-gray-400";
};

// ── Skeleton ──────────────────────────────────────────────────────────────────
const Skeleton = ({ className = "" }) => (
  <div className={`animate-pulse bg-gray-200 rounded ${className}`} />
);

// ── Donut chart (pure SVG) ────────────────────────────────────────────────────
const DonutChart = ({ pending, shipped, delivered }) => {
  const total = pending + shipped + delivered || 1;
  const r = 34;
  const circ = 2 * Math.PI * r;

  const slices = [
    { count: delivered, color: "#22c55e", label: "Delivered" },
    { count: shipped, color: "#3b82f6", label: "Shipped" },
    { count: pending, color: "#facc15", label: "Pending" },
  ];

  let offset = 0;
  return (
    <div className="flex flex-col sm:flex-row items-center gap-5 flex-wrap">
      <svg width={86} height={86} viewBox="0 0 86 86">
        {slices.map((s) => {
          const dash = (s.count / total) * circ;
          const el = (
            <circle
              key={s.label}
              cx={43}
              cy={43}
              r={r}
              fill="none"
              stroke={s.color}
              strokeWidth={15}
              strokeDasharray={`${dash} ${circ - dash}`}
              strokeDashoffset={-(offset / total) * circ}
              transform="rotate(-90 43 43)"
            />
          );
          offset += s.count;
          return el;
        })}
        <text
          x={43}
          y={47}
          textAnchor="middle"
          fontSize={12}
          fontWeight={600}
          fill="currentColor"
          fontFamily="inherit"
        >
          {total}
        </text>
      </svg>

      <div className="flex flex-col gap-2">
        {slices.map((s) => (
          <div key={s.label} className="flex items-center gap-2 text-sm">
            <span
              className="w-2.5 h-2.5 rounded-full flex-shrink-0"
              style={{ background: s.color }}
            />
            <span className="text-gray-600">{s.label}</span>
            <span className="ml-auto pl-4 text-gray-400 font-medium">
              {s.count}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ── Main Dashboard ────────────────────────────────────────────────────────────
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
    { label: "Total Revenue", key: "totalRevenue", format: fmt },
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

  const breakdownRows = data
    ? [
        {
          label: "Delivered",
          count: data.orderStatus.delivered,
          colorClass: "bg-green-500",
        },
        {
          label: "Shipped / Out for delivery",
          count: data.orderStatus.shipped,
          colorClass: "bg-blue-500",
        },
        {
          label: "Pending / Packing",
          count: data.orderStatus.pending,
          colorClass: "bg-yellow-400",
        },
      ]
    : [];

  return (
    <div className="flex-1 p-3 sm:p-4 md:p-6 max-w-full overflow-x-hidden">
      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-3">
        <h1 className="text-lg sm:text-xl font-semibold text-gray-800">
          Dashboard
        </h1>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-xs text-gray-400 bg-white border border-gray-200 px-3 py-1 rounded-full whitespace-nowrap">
            {new Date().toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </span>
          <button
            onClick={fetchDashboard}
            disabled={loading}
            className="text-sm px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-50 cursor-pointer transition-colors whitespace-nowrap"
          >
            ↺ Refresh
          </button>
        </div>
      </div>

      {/* ── Stat Cards ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        {loading
          ? [1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-4 border border-gray-100"
              >
                <Skeleton className="h-3 w-1/2 mb-3" />
                <Skeleton className="h-7 w-3/4" />
              </div>
            ))
          : statCards.map(({ label, key, format }) => (
              <div
                key={key}
                className="bg-white rounded-xl p-4 border border-gray-100"
              >
                <p className="text-xs text-gray-400 mb-1.5 tracking-wide">
                  {label}
                </p>
                <p className="text-xl sm:text-2xl font-semibold text-gray-800 leading-none break-words">
                  {data ? format(data[key]) : "—"}
                </p>
              </div>
            ))}
      </div>

      {/* ── Middle Row ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        {/* Donut chart */}
        <div className="bg-white rounded-xl border border-gray-100 p-4">
          <p className="text-sm font-medium text-gray-700 mb-4">Order status</p>
          {loading ? (
            <Skeleton className="h-20 w-full" />
          ) : data ? (
            <DonutChart
              pending={data.orderStatus.pending}
              shipped={data.orderStatus.shipped}
              delivered={data.orderStatus.delivered}
            />
          ) : null}
        </div>

        {/* Progress bars */}
        <div className="bg-white rounded-xl border border-gray-100 p-4">
          <p className="text-sm font-medium text-gray-700 mb-4">
            Status breakdown
          </p>
          {loading
            ? [1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-8 mb-3 w-full" />
              ))
            : data
              ? breakdownRows.map(({ label, count, colorClass }) => {
                  const pct = Math.round(
                    (count / (data.totalOrders || 1)) * 100,
                  );
                  return (
                    <div key={label} className="mb-4 last:mb-0">
                      <div className="flex justify-between text-xs mb-1.5 flex-wrap gap-1">
                        <span className="text-gray-600 truncate">{label}</span>
                        <span className="text-gray-400 whitespace-nowrap">
                          {count} ({pct}%)
                        </span>
                      </div>
                      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-700 ${colorClass}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })
              : null}
        </div>
      </div>

      {/* ── Recent Orders ── */}
      <div className="bg-white rounded-xl border border-gray-100 p-4">
        <p className="text-sm font-medium text-gray-700 mb-4">Recent orders</p>

        {loading ? (
          <div className="flex flex-col gap-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <Skeleton key={i} className="h-8 w-full" />
            ))}
          </div>
        ) : data?.recentOrders?.length ? (
          <>
            {/* Desktop Table View */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-sm border-collapse min-w-[800px]">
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
                        className="text-left text-xs text-gray-400 font-normal pb-2.5 pr-4 tracking-wide whitespace-nowrap"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.recentOrders.map((order) => {
                    const itemCount =
                      order.items?.reduce((s, i) => s + (i.quantity || 1), 0) ??
                      "—";
                    const name = order.address
                      ? `${order.address.firstName ?? ""} ${order.address.lastName ?? ""}`.trim()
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
                        className="border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors"
                      >
                        <td className="py-3 pr-4">
                          <span className="font-mono text-xs text-gray-400">
                            #{String(order._id).slice(-6).toUpperCase()}
                          </span>
                        </td>
                        <td className="py-3 pr-4 text-gray-700 max-w-[120px] truncate">
                          {name || "—"}
                        </td>
                        <td className="py-3 pr-4 text-gray-400">{itemCount}</td>
                        <td className="py-3 pr-4 font-medium text-gray-800">
                          {fmt(order.amount)}
                        </td>
                        <td className="py-3 pr-4 text-gray-400">
                          {order.paymentMethod || "—"}
                        </td>
                        <td className="py-3 pr-4">
                          <span
                            className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusStyle(order.status)}`}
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

            {/* Mobile Card View */}
            <div className="md:hidden flex flex-col gap-3">
              {data.recentOrders.map((order) => {
                const itemCount =
                  order.items?.reduce((s, i) => s + (i.quantity || 1), 0) ??
                  "—";
                const name = order.address
                  ? `${order.address.firstName ?? ""} ${order.address.lastName ?? ""}`.trim()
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
                    <div className="flex justify-between items-start mb-2 flex-wrap gap-2">
                      <span className="font-mono text-xs text-gray-400 bg-white px-2 py-1 rounded">
                        #{String(order._id).slice(-6).toUpperCase()}
                      </span>
                      <span
                        className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusStyle(order.status)}`}
                      >
                        {order.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-sm mb-2">
                      <div>
                        <p className="text-xs text-gray-400">Customer</p>
                        <p className="text-gray-700 font-medium truncate">
                          {name || "—"}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">Items</p>
                        <p className="text-gray-700 font-medium">{itemCount}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">Amount</p>
                        <p className="text-gray-800 font-semibold">
                          {fmt(order.amount)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">Payment</p>
                        <p className="text-gray-700 font-medium truncate">
                          {order.paymentMethod || "—"}
                        </p>
                      </div>
                    </div>
                    <div className="text-xs text-gray-400 pt-1 border-t border-gray-200 mt-1">
                      {date}
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          <p className="text-sm text-gray-400 text-center py-8">
            No recent orders found.
          </p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
