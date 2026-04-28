import React, { useContext, useMemo } from "react";
import { ShopContext } from "../context/ShopContext";

const CartTotal = () => {
  const { products, currency, cartItems } = useContext(ShopContext);

  const totalAmount = useMemo(() => {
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
  }, [cartItems, products]);

  return (
    <div>
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Total</h3>
          <p className="text-sm text-gray-600">Including all taxes</p>
        </div>
        <div className="text-right">
          <p className="text-3xl font-bold text-gray-900">
            {currency}
            {totalAmount.toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CartTotal;
