import userModel from "../models/userModel.js";

// ================= ADD TO CART =================
const addToCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id, size } = req.body; // ✅ id instead of itemId

    if (!size) return res.json({ success: false, message: "Size is required" });

    const userData = await userModel.findById(userId); // ✅ fix typo
    let cartData = userData.cartData || {};

    if (cartData[id]) {
      cartData[id][size] = (cartData[id][size] || 0) + 1;
    } else {
      cartData[id] = {};
      cartData[id][size] = 1;
    }

    await userModel.findByIdAndUpdate(userId, { cartData });

    res.json({ success: true, message: "Added to Cart" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// ================= UPDATE CART =================
const updateCart = async (req, res) => {
  try {
    const { id, size, quantity } = req.body;
    const userId = req.user.id;

    const userData = await userModel.findById(userId);
    let cartData = userData.cartData || {};

    if (!cartData[id]) cartData[id] = {};
    cartData[id][size] = quantity;

    await userModel.findByIdAndUpdate(userId, { cartData });

    res.json({ success: true, message: "Cart Updated" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// ================= GET USER CART =================
const getUserCart = async (req, res) => {
  try {
    const userId = req.user.id;

    const userData = await userModel.findById(userId);
    res.json({ success: true, cartData: userData.cartData || {} });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export { addToCart, updateCart, getUserCart };
