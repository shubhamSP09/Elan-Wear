import React, { useState, useContext, useEffect } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";
import ProductItem from "./ProductItem";

const LastestCollection = () => {
  const { products } = useContext(ShopContext);
  const [latesProducts, setLatesProducts] = useState([]);
  useEffect(() => {
    if (products && products.length > 0) {
      setLatesProducts(products.slice(0, 10));
    }
  }, [products]);

  return (
    <div>
      <div className="mx-6 md:mx-12 lg:mx-20 my-5">
        <div className="text-center py-8 text-3xl">
          <Title text1={"LATEST"} text2={"COLLECTION"} />
          <p className="w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-500">
            Lorem ipsum dolor sit amet consectetur adipisicing elit
          </p>
        </div>
        {/* rendering products-------------------------------------------- */}

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {latesProducts.map((item) => (
            <ProductItem
              key={item._id}
              id={item._id}
              image={item.image}
              name={item.name}
              price={item.price}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default LastestCollection;
