import React, { useContext, useState, useEffect } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";

const Orders = () => {
  const { getUserOrders, currency } = useContext(ShopContext);
  const [orderData, setOrderData] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadOrderData = async () => {
    try {
      setLoading(true);

      const orders = await getUserOrders();

      let allOrderItem = [];

      orders.forEach((order) => {
        order.items.forEach((item) => {
          allOrderItem.push({
            ...item,
            status: order.status,
            payment: order.payment,
            paymentMethod: order.paymentMethod,
            date: order.date,
          });
        });
      });

      setOrderData(allOrderItem.reverse());
    } catch (error) {
      console.error("Failed to load orders:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrderData();
  }, [getUserOrders]); // safer dependency

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-full px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="mb-8">
          <Title text1={"MY"} text2={"ORDERS"} />
          <p className="text-gray-500 mt-2">Your order history</p>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <p className="text-gray-600">Loading your orders...</p>
          </div>
        ) : orderData.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500">You haven't placed any orders</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <div className="min-w-full">
              {orderData.map((item, index) => (
                <div key={index} className="border-b border-gray-200 py-6">
                  <div className="flex flex-col md:flex-row md:items-center gap-6">
                    {/* Product Info */}
                    <div className="flex items-start gap-4 flex-1">
                      <img
                        className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded"
                        src={item.image?.[0]}
                        alt={item.name}
                      />

                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900 mb-1">
                          {item.name}
                        </h3>

                        <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-2">
                          <span>
                            <strong>Price:</strong> {currency}
                            {item.price}
                          </span>
                          <span>
                            <strong>Qty:</strong> {item.quantity}
                          </span>
                          <span>
                            <strong>Size:</strong> {item.size}
                          </span>
                          <span>
                            <strong>Payment:</strong> {item.paymentMethod}
                          </span>
                        </div>

                        <p className="text-gray-500 text-sm">
                          Ordered on: {new Date(item.date).toDateString()}
                        </p>
                      </div>
                    </div>

                    {/* Status */}
                    <div className="flex items-center justify-between md:justify-end gap-4 md:w-1/3">
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-2 h-2 rounded-full ${
                            item.status === "delivered"
                              ? "bg-green-500"
                              : item.status === "pending"
                                ? "bg-yellow-500"
                                : "bg-blue-500"
                          }`}
                        ></div>

                        <span className="text-sm font-medium">
                          {item.status}
                        </span>
                      </div>

                      <button
                        onClick={loadOrderData}
                        className="border border-blue-600 text-blue-600 hover:bg-blue-50 px-4 py-2 text-sm font-medium rounded"
                      >
                        Track
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
