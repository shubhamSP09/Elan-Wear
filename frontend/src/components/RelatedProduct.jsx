import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";
import ProductItem from "./ProductItem";

const RelatedProduct = ({ category, subCategory, currentProductId }) => {
  const { products } = useContext(ShopContext);
  const [related, setRelated] = useState([]);

  useEffect(() => {
    if (products.length > 0) {
      // Filter products by category, subcategory, and exclude current product
      const filtered = products.filter(
        (item) =>
          item.category === category &&
          item.subCategory === subCategory &&
          item._id !== currentProductId
      );

      // Shuffle the filtered array
      const shuffled = filtered.sort(() => 0.5 - Math.random());

      // Pick first 5 from the shuffled array
      const randomFive = shuffled.slice(0, 5);

      setRelated(randomFive);
    }
  }, [products, category, subCategory, currentProductId]);

  return (
    <div>
      <div className="text-center py-8">
        <Title text1="RELATED" text2="PRODUCTS" />
        <p className="w-3/4 mx-auto text-xs sm:text-sm md:text-base text-gray-500">
          You may also like these products
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {related.map((item) => (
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
  );
};

export default RelatedProduct;
