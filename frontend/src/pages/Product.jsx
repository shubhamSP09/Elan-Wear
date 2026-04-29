import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import Rating from "@mui/material/Rating";
import Stack from "@mui/material/Stack";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import AssignmentReturnIcon from "@mui/icons-material/AssignmentReturn";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import RelatedProduct from "../components/RelatedProduct";

const Product = () => {
  const { id } = useParams();
  const { products, currency, addToCart, token, navigate } =
    useContext(ShopContext); // added token & navigate
  const [productData, setProductData] = useState(false);
  const [image, setImage] = useState("");
  const [size, setSize] = useState([]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  useEffect(() => {
    const product = products.find((item) => item._id === id);
    if (product) {
      setProductData(product);
      setImage(product.image[0]);
    }
  }, [id, products]);

  // Handle add to cart with login check
  const handleAddToCart = () => {
    if (!token) {
      // Option 1: Show a toast message and redirect
      // toast.error("Please login to add items to cart");
      navigate("/login");
      return;
    }
    if (!size) {
      // Optional: show error if no size selected
      alert("Please select a size");
      return;
    }
    addToCart(productData._id, size);
  };

  return productData ? (
    <div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Product data */}
        <div className="flex gap-8 sm:gap-12 flex-col lg:flex-row">
          {/* product images */}
          <div className="lg:w-1/2">
            <div className="flex flex-col-reverse gap-4 sm:flex-row sm:gap-6">
              <div className="flex sm:flex-col overflow-x-auto sm:overflow-y-auto sm:max-h-[500px] gap-3 sm:gap-4 sm:w-24">
                {productData.image.map((item, index) => (
                  <img
                    onClick={() => setImage(item)}
                    src={item}
                    alt=""
                    key={index}
                    className={`w-20 h-auto sm:w-full object-cover rounded-lg cursor-pointer border-2 transition-all duration-200 ${
                      image === item
                        ? "border-blue-500"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  />
                ))}
              </div>

              <div className="flex-1 relative">
                {productData.bestseller && (
                  <div className="absolute top-4 left-4 z-10">
                    <span className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-3 py-1.5 rounded-md text-sm font-bold flex items-center gap-1 shadow-md">
                      <WorkspacePremiumIcon style={{ fontSize: 16 }} />
                      Bestseller
                    </span>
                  </div>
                )}
                <div className="bg-gray-50 rounded-lg p-4">
                  <img
                    src={image}
                    alt={productData.name}
                    className="w-full h-auto rounded-lg"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* product info */}
          <div className="lg:w-1/2">
            <h1 className="font-bold text-2xl sm:text-3xl text-gray-900 mb-2">
              {productData.name}
            </h1>

            <div className="flex items-center gap-2 mb-4">
              <Stack spacing={1}>
                <Rating
                  name="half-rating"
                  defaultValue={4.5}
                  precision={0.5}
                  readOnly
                  size="medium"
                />
              </Stack>
              <p className="text-gray-600 text-sm">(114 reviews)</p>
            </div>

            <p className="text-2xl font-semibold text-gray-900 mb-6">
              {currency} {productData.price}
            </p>

            <p className="text-gray-700 mb-8 leading-relaxed">
              {productData.description}
            </p>

            <div className="mb-8">
              <p className="font-medium text-lg mb-3">Select Size:</p>
              <div className="flex gap-2 flex-wrap">
                {productData.sizes.map((item, index) => (
                  <button
                    onClick={() => setSize(item)}
                    key={index}
                    className={`px-4 py-3 border rounded-md font-medium transition-all duration-200 ${
                      size === item
                        ? "border-blue-600 bg-blue-600 text-white"
                        : "border-gray-300 bg-white text-gray-700 hover:border-gray-400"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Conditional button based on login status */}
            {!token ? (
              <button
                onClick={() => navigate("/login")}
                className="w-full sm:w-auto bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200 mb-8"
              >
                Please Login to Add to Cart
              </button>
            ) : (
              <button
                onClick={handleAddToCart}
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200 mb-8"
              >
                ADD TO CART
              </button>
            )}

            {/* Shipping & Return Info */}
            <div className="border-t pt-6 mt-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-50 p-2 rounded-lg">
                    <LocalShippingIcon className="text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Free Shipping</p>
                    <p className="text-sm text-gray-600">On all orders</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="bg-green-50 p-2 rounded-lg">
                    <AssignmentReturnIcon className="text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">30-Day Returns</p>
                    <p className="text-sm text-gray-600">Easy returns</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <hr />
        <div className="py-5">
          <button className="border py-3 px-4">description</button>
          <div className="border py-3 px-4">
            <p>
              At ÉlanWear, we believe clothing should feel as good as it looks.
              Our collections are designed with a focus on comfort, simplicity,
              and modern style for men, women, and children. Each piece reflects
              our commitment to quality fabrics, clean silhouettes, and timeless
              design—created for those who value effortless fashion in their
              everyday lives.
            </p>
          </div>
        </div>
        <RelatedProduct
          category={productData.category}
          subCategory={productData.subCategory}
          currentProductId={productData._id}
        />
      </div>
    </div>
  ) : (
    <div className="flex justify-center items-center min-h-screen">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading...</p>
      </div>
    </div>
  );
};

export default Product;
