import { createContext, Profiler, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import API, { header } from "../services/api";

export const ShopContext = createContext();

const ShopContextProvider = (props) => {
  const currency = "₹";
  const delivery_fee = 10;

  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [cartItems, setCartItems] = useState({});
  const [products, setProducts] = useState([]);

  // ✅ FIX: initialize token from localStorage immediately
  const [token, setToken] = useState(localStorage.getItem("token") || "");

  const navigate = useNavigate();

  // ------------------ LOGOUT (NEW FIX) ------------------
  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    setCartItems({});
    navigate("/login");
  };

  // ------------------ REGISTER ------------------
  const register = async (name, email, password) => {
    try {
      const response = await API.post("/api/user/register", {
        name,
        email,
        password,
      });

      if (response.data.success) {
        localStorage.setItem("token", response.data.token);
        setToken(response.data.token);
        fetchCartData(response.data.token);
      }

      return response.data;
    } catch (error) {
      return error.response?.data;
    }
  };

  // ------------------ VERIFY EMAIL ------------------
  const verifyEmail = async (otp) => {
    try {
      const response = await API.post(
        "/api/user/verify-otp",
        { otp },
        header(),
      );
      return response.data;
    } catch (error) {
      return error.response?.data;
    }
  };

  // ------------------ RESEND OTP ------------------
  const resendOtp = async () => {
    try {
      const response = await API.post("/api/user/resend-otp", {}, header());
      return response.data;
    } catch (error) {
      return error.response?.data;
    }
  };

  // ------------------ LOGIN ------------------
  const login = async (email, password) => {
    try {
      const response = await API.post("/api/user/login", {
        email,
        password,
      });

      if (response.data.success) {
        localStorage.setItem("token", response.data.token);
        setToken(response.data.token);
        fetchCartData(response.data.token);
      }

      return response.data;
    } catch (error) {
      return error.response?.data;
    }
  };

  const forgotPassword = async (email) => {
    try {
      const response = await API.post("/api/user/forgot-password", { email });
      return response.data;
    } catch (error) {
      return error.response?.data;
    }
  };

  const verifyResetOtp = async (email, otp) => {
    try {
      const response = await API.post("/api/user/verify-reset-otp", {
        email,
        otp,
      });
      return response.data;
    } catch (error) {
      return error.response?.data;
    }
  };

  const resetPassword = async (email, newPassword) => {
    try {
      const response = await API.post("/api/user/reset-password", {
        email,
        newPassword,
      });
      return response.data;
    } catch (error) {
      return error.response?.data;
    }
  };

  // ------------------ ADD TO CART ------------------
  const getAccountDetails = async () => {
    try {
      const response = await API.get("/api/user/account", header());

      if (response.data.success) {
        return {
          user: response.data.user,
          orders: response.data.orders,
        };
      }

      toast.error(response.data.message);
      return null;
    } catch (error) {
      console.log(error);
      toast.error("Failed to load account data");
      return null;
    }
  };

  const updateProfile = async (name, email, phone) => {
    try {
      const response = await API.post(
        "/api/user/update",
        { name, email, phone },
        header(),
      );
      if (response.data.success) {
        toast.success("Profile Updated");
        return response.data.user;
      } else {
        toast.error(response.data.error);
        return null;
      }
    } catch (error) {
      toast.error("Update Failed");
      return null;
    }
  };

  const subscribeNewsletter = async (email) => {
    try {
      const response = await API.post("/api/newsletter/subscribe", { email });
      return response.data;
    } catch (error) {
      return error.response?.data;
    }
  };
  // ------------------ ADD TO CART ------------------
  const addToCart = async (id, size) => {
    if (!size) {
      toast.error("Select Product Size");
      return;
    }

    let cartDataCopy = structuredClone(cartItems);
    cartDataCopy[id] = cartDataCopy[id] || {};
    cartDataCopy[id][size] = (cartDataCopy[id][size] || 0) + 1;

    setCartItems(cartDataCopy);

    if (token) {
      try {
        await API.post("/api/cart/add", { id, size }, header());
      } catch (error) {
        toast.error(error.message);
      }
    }
  };

  // ------------------ GET CART COUNT ------------------
  const getCartCount = () => {
    let totalCount = 0;

    for (const productId in cartItems) {
      for (const size in cartItems[productId]) {
        totalCount += cartItems[productId][size] || 0;
      }
    }

    return totalCount;
  };

  // ------------------ UPDATE CART ------------------
  const updateQuantity = async (id, size, quantity) => {
    let cartDataCopy = structuredClone(cartItems);

    if (!cartDataCopy[id]) cartDataCopy[id] = {};
    cartDataCopy[id][size] = quantity;

    setCartItems(cartDataCopy);

    if (token) {
      try {
        await API.post("/api/cart/update", { id, size, quantity }, header());
      } catch (error) {
        console.log(error);
      }
    }
  };

  // ------------------ FETCH CART ------------------
  const fetchCartData = async () => {
    if (!token) return;

    try {
      const response = await API.post("/api/cart/get", {}, header());

      if (response.data.success) {
        setCartItems(response.data.cartData || {});
      }
    } catch (error) {
      console.log(error);
    }
  };

  // ------------------ CART TOTAL ------------------
  const getCartTotalAmount = () => {
    let total = 0;

    for (const productId in cartItems) {
      for (const size in cartItems[productId]) {
        const quantity = cartItems[productId][size];

        if (quantity > 0) {
          const product = products.find((p) => p._id === productId);
          if (product) {
            total += product.price * quantity;
          }
        }
      }
    }

    return total;
  };

  // ------------------ FETCH PRODUCTS ------------------
  const getProductData = async () => {
    try {
      const response = await API.get("/api/product/list");

      if (response.data?.products) {
        setProducts(response.data.products);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // ------------------ PLACE ORDER (COD) ------------------
  const placeOrder = async (formData, method) => {
    try {
      let orderItems = [];

      for (const productId in cartItems) {
        for (const size in cartItems[productId]) {
          if (cartItems[productId][size] > 0) {
            const itemInfo = structuredClone(
              products.find((p) => p._id === productId),
            );

            if (itemInfo) {
              itemInfo.size = size;
              itemInfo.quantity = cartItems[productId][size];
              orderItems.push(itemInfo);
            }
          }
        }
      }

      const orderData = {
        address: formData,
        items: orderItems,
        amount: getCartTotalAmount() + delivery_fee,
      };

      if (method.toLowerCase() === "cod") {
        const response = await API.post(
          "/api/order/place",
          orderData,
          header(),
        );

        if (response.data.success) {
          setCartItems({});
          navigate("/orders");
        } else {
          toast.error(response.data.message);
        }
      }
    } catch (error) {
      toast.error("Order failed");
    }
  };

  // ------------------ UPI PAYMENT ------------------
  const upiPayment = async (formData) => {
    try {
      let orderItems = [];

      for (const productId in cartItems) {
        for (const size in cartItems[productId]) {
          if (cartItems[productId][size] > 0) {
            const itemInfo = structuredClone(
              products.find((p) => p._id === productId),
            );

            if (itemInfo) {
              itemInfo.size = size;
              itemInfo.quantity = cartItems[productId][size];
              orderItems.push(itemInfo);
            }
          }
        }
      }

      const orderData = {
        address: formData,
        items: orderItems,
        amount: getCartTotalAmount() + delivery_fee,
      };

      const res = await API.post(
        "/api/order/place-upi",
        { amount: orderData.amount },
        header(),
      );

      const razorpayOrder = res.data.order;

      const options = {
        key: "rzp_test_ShfGhdxnaSAd6o",
        amount: razorpayOrder.amount,
        currency: "INR",
        name: "ELAN WEAR",
        order_id: razorpayOrder.id,

        handler: async function (response) {
          const verifyRes = await API.post(
            "/api/order/verify-payment",
            {
              razorpay_order_id: razorpayOrder.id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              orderData,
            },
            header(),
          );

          if (verifyRes.data.success) {
            setCartItems({});
            navigate("/orders");
            toast.success("Order placed successfully");
          } else {
            toast.error("Payment verification failed");
          }
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.log(error);
      toast.error("Payment failed");
    }
  };

  // ------------------ ORDERS ------------------
  const getUserOrders = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) return [];

      const response = await API.post(
        "/api/order/userorders",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (response.data.success) {
        return response.data.orders;
      }

      return [];
    } catch (error) {
      console.log(error);
      return [];
    }
  };

  // ------------------ LOAD PRODUCTS ------------------
  useEffect(() => {
    getProductData();
  }, []);

  // ------------------ LOAD TOKEN ------------------
  useEffect(() => {
    if (token) {
      fetchCartData();
    }
  }, [token]);

  const value = {
    products,
    currency,
    delivery_fee,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    cartItems,
    setCartItems,
    addToCart,
    getCartCount,
    updateQuantity,
    getCartTotalAmount,
    placeOrder,
    upiPayment,
    register,
    login,
    verifyEmail,
    resendOtp,
    forgotPassword,
    verifyResetOtp,
    resetPassword,
    subscribeNewsletter,
    logout,
    getAccountDetails,
    updateProfile,
    getUserOrders,
    navigate,
    token,
    setToken,
  };

  return (
    <ShopContext.Provider value={value}>{props.children}</ShopContext.Provider>
  );
};

export default ShopContextProvider;
