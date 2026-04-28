import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import productModel from "../models/productModel.js";

const getDashboardData = async (req, res) => {
  try {
    const orders = await orderModel.find({});
    const users = await userModel.find({});
    const products = await productModel.find({});

    let totalRevenue = 0;

    let pending = 0;
    let shipped = 0;
    let delivered = 0;

    orders.forEach((order) => {
      totalRevenue += order.amount;

      if (order.status === "Order Placed" || order.status === "Packing") {
        pending++;
      } else if (
        order.status === "Shipped" ||
        order.status === "Out For Delivery"
      ) {
        shipped++;
      } else if (order.status === "Delivered") {
        delivered++;
      }
    });

    const recentOrders = orders.sort((a, b) => b.date - a.date).slice(0, 5);

    return res.status(200).json({
      success: true,
      dashboard: {
        totalRevenue,
        totalOrders: orders.length,
        totalProducts: products.length,
        totalUsers: users.length,

        orderStatus: {
          pending,
          shipped,
          delivered,
        },

        recentOrders,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export default getDashboardData;
