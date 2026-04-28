import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import DeleteIcon from "@mui/icons-material/Delete";
import { NavLink } from "react-router-dom";
import CartTotal from "../components/CartTotal";

const Cart = () => {
  const { products, currency, cartItems, updateQuantity, navigate } =
    useContext(ShopContext);
  const [cartData, setCartData] = useState([]);

  useEffect(() => {
    const tempData = [];
    for (const items in cartItems) {
      for (const item in cartItems[items]) {
        if (cartItems[items][item] > 0) {
          tempData.push({
            _id: items,
            size: item,
            quantity: cartItems[items][item],
          });
        }
      }
    }
    setCartData(tempData);
  }, [cartItems]);

  // Calculate total
  const calculateTotal = () => {
    return cartData.reduce((total, item) => {
      const productData = products.find((product) => product._id === item._id);
      return total + (productData?.price || 0) * item.quantity;
    }, 0);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <div className="text-3xl md:text-4xl mb-2">
            <Title text1={"Your"} text2={"Cart"} />
          </div>
          <p className="text-gray-600">
            {cartData.length === 0
              ? "Your cart is empty"
              : `You have ${cartData.length} item${
                  cartData.length !== 1 ? "s" : ""
                } in your cart`}
          </p>
        </div>

        {cartData.length > 0 ? (
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            {/* Cart Header */}
            <div className="hidden sm:grid grid-cols-12 bg-gray-100 px-6 py-4 text-sm font-semibold text-gray-700 uppercase tracking-wider">
              <div className="col-span-6">Product</div>
              <div className="col-span-2 text-center">Size</div>
              <div className="col-span-2 text-center">Quantity</div>
              <div className="col-span-2 text-right">Actions</div>
            </div>

            {/* Cart Items */}
            <div className="divide-y divide-gray-200">
              {cartData.map((item, index) => {
                const productData = products.find(
                  (product) => product._id === item._id,
                );

                return (
                  <div
                    key={index}
                    className="px-4 sm:px-6 py-6 hover:bg-gray-50 transition-colors duration-200"
                  >
                    <div className="flex flex-col sm:grid sm:grid-cols-12 gap-4 items-center">
                      {/* Product Info */}
                      <div className="col-span-6 flex items-start space-x-4">
                        <div className="relative">
                          <img
                            className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-lg border border-gray-200 shadow-sm"
                            src={productData.image[0]}
                            alt={productData.name}
                          />
                          <div className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                            {item.quantity}
                          </div>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 mb-1">
                            {productData.name}
                          </h3>
                          <p className="text-xl font-bold text-blue-600">
                            {currency}
                            {(productData.price * item.quantity).toFixed(2)}
                          </p>
                          <p className="text-sm text-gray-500 mt-1">
                            {currency}
                            {productData.price} each
                          </p>
                        </div>
                      </div>

                      {/* Size */}
                      <div className="col-span-2">
                        <div className="inline-flex items-center justify-center px-3 py-1.5 bg-gray-100 rounded-full">
                          <span className="text-sm font-medium text-gray-700">
                            {item.size}
                          </span>
                        </div>
                      </div>

                      {/* Quantity */}
                      <div className="col-span-2">
                        <div className="flex items-center justify-center">
                          <input
                            type="number"
                            min={1}
                            value={item.quantity} // ✅ bind to state
                            onChange={(e) => {
                              const value = Number(e.target.value);
                              if (value > 0) {
                                updateQuantity(item._id, item.size, value); // updates context & backend
                              }
                            }}
                            className="w-20 px-3 py-2 text-center border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                          />
                        </div>
                      </div>

                      {/* Delete */}
                      <div className="col-span-2 flex justify-end">
                        <button
                          onClick={() => updateQuantity(item._id, item.size, 0)}
                          className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors duration-200"
                          aria-label="Remove item"
                        >
                          <DeleteIcon className="text-xl" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Cart Summary */}
            <div className="border-t border-gray-200 px-6 py-8 bg-gray-50">
              <CartTotal />
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => navigate("/placeorder")}
                  className="flex-1 px-6 py-3 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transition-colors duration-200"
                >
                  Proceed to Checkout
                </button>
                <button
                  onClick={() => navigate("/collection")}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors duration-200"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        ) : (
          // Empty Cart State
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <div className="max-w-md mx-auto">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <DeleteIcon className="text-gray-400 text-4xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Your cart is empty
              </h3>
              <p className="text-gray-600 mb-8">
                Looks like you haven't added any items to your cart yet.
              </p>

              <button
                onClick={() => {
                  navigate("/collection");
                }}
                className="px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                Start Shopping
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
