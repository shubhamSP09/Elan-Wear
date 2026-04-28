import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { Link } from "react-router-dom";

const ProductItem = ({ id, image, name, price }) => {
  const { currency } = useContext(ShopContext);

  return (
    <Link
      to={`/product/${id}`}
      className=" block text-gray-700 border border-gray-400 "
    >
      <div className="py-2 px-2  cursor-pointer">
        <div className="w-full  overflow-hidden">
          <img
            src={image[0]}
            alt=""
            className="w-full hover:scale-102 transition-transform duration-700"
          />
        </div>
        <div className="py-3">
          <p className="font-medium text-xs sm:text-sm md:text-base  truncate">
            {name}
          </p>
          <div className="flex gap-1">
            <p>{currency}</p>
            <p>{price}</p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductItem;
