import React, { useState } from "react";
import { assets } from "../assets/assets";
import axios from "axios";
import { backendUrl } from "../App";
import { toast } from "react-toastify";

const Add = ({ token }) => {
  const [image1, setImage1] = useState(null);
  const [image2, setImage2] = useState(null);
  const [image3, setImage3] = useState(null);
  const [image4, setImage4] = useState(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Men");
  const [subcategory, setSubcategory] = useState("Topwear");
  const [bestseller, setBestseller] = useState(false);
  const [sizes, setSizes] = useState([]);

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("category", category);
      formData.append("subCategory", subcategory);
      formData.append("bestseller", bestseller);
      formData.append("sizes", JSON.stringify(sizes));

      if (image1) formData.append("image1", image1);
      if (image2) formData.append("image2", image2);
      if (image3) formData.append("image3", image3);
      if (image4) formData.append("image4", image4);

      const response = await axios.post(
        backendUrl + "/api/product/add",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (response.data.success) {
        toast.success("Product added successfully");
        // Reset form
        setName("");
        setDescription("");
        setPrice("");
        setCategory("Men");
        setSubcategory("Topwear");
        setBestseller(false);
        setSizes([]);
        setImage1(null);
        setImage2(null);
        setImage3(null);
        setImage4(null);
      } else {
        toast.error(response.data.message);
      }

      console.log(response.data);
    } catch (error) {
      console.error(error);
      toast.error(error.message);
    }
  };

  return (
    <div className="flex-1 p-3 sm:p-4 md:p-6 max-w-full overflow-x-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-3">
        <h1 className="text-lg sm:text-xl font-semibold text-gray-800">
          Add Product
        </h1>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-xs text-gray-400 bg-white border border-gray-200 px-3 py-1 rounded-full whitespace-nowrap">
            {new Date().toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </span>
          <button
            onClick={() => {
              // Reset form
              setName("");
              setDescription("");
              setPrice("");
              setCategory("Men");
              setSubcategory("Topwear");
              setBestseller(false);
              setSizes([]);
              setImage1(null);
              setImage2(null);
              setImage3(null);
              setImage4(null);
            }}
            className="text-sm px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 cursor-pointer transition-colors whitespace-nowrap"
          >
            ↺ Clear Form
          </button>
        </div>
      </div>

      {/* Form - Full width */}
      <form
        onSubmit={onSubmitHandler}
        className="bg-white rounded-xl border border-gray-100 p-4 sm:p-6 flex flex-col gap-6"
      >
        {/* Upload Images */}
        <div>
          <p className="text-sm font-medium text-gray-700 mb-3">
            Upload Images
          </p>
          <div className="flex gap-3 flex-wrap">
            {[image1, image2, image3, image4].map((img, index) => {
              const setter = [setImage1, setImage2, setImage3, setImage4][
                index
              ];
              return (
                <label
                  key={index}
                  className="cursor-pointer border border-dashed rounded-lg p-2 hover:border-gray-400 transition bg-gray-50"
                >
                  <img
                    className="w-20 h-20 object-contain"
                    src={img ? URL.createObjectURL(img) : assets.upload_area}
                    alt=""
                  />
                  <input
                    type="file"
                    hidden
                    onChange={(e) => setter(e.target.files[0])}
                  />
                </label>
              );
            })}
          </div>
        </div>

        {/* Product Name */}
        <div className="flex flex-col gap-1">
          <p className="text-sm font-medium text-gray-700">Product Name</p>
          <input
            type="text"
            value={name}
            placeholder="Type here..."
            required
            onChange={(e) => setName(e.target.value)}
            className="border border-gray-200 rounded-lg px-4 py-2.5 outline-none focus:border-gray-400 transition-colors text-sm"
          />
        </div>

        {/* Product Description */}
        <div className="flex flex-col gap-1">
          <p className="text-sm font-medium text-gray-700">
            Product Description
          </p>
          <textarea
            value={description}
            rows="4"
            placeholder="Type here..."
            required
            onChange={(e) => setDescription(e.target.value)}
            className="border border-gray-200 rounded-lg px-4 py-2.5 outline-none resize-none focus:border-gray-400 transition-colors text-sm"
          />
        </div>

        {/* Category / Subcategory / Price */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="flex flex-col gap-1">
            <p className="text-sm font-medium text-gray-700">
              Product Category
            </p>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2.5 outline-none focus:border-gray-400 transition-colors text-sm bg-white"
            >
              <option value="Men">Men</option>
              <option value="Women">Women</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <p className="text-sm font-medium text-gray-700">Sub-category</p>
            <select
              value={subcategory}
              onChange={(e) => setSubcategory(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2.5 outline-none focus:border-gray-400 transition-colors text-sm bg-white"
            >
              <option value="Topwear">Topwear</option>
              <option value="Bottomwear">Bottomwear</option>
              <option value="Winterwear">Winterwear</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <p className="text-sm font-medium text-gray-700">Product Price</p>
            <input
              type="number"
              value={price}
              placeholder="100"
              onChange={(e) => setPrice(e.target.value)}
              className="border border-gray-200 rounded-lg px-4 py-2.5 outline-none focus:border-gray-400 transition-colors text-sm"
            />
          </div>
        </div>

        {/* Product Sizes */}
        <div>
          <p className="text-sm font-medium text-gray-700 mb-2">
            Product Sizes
          </p>
          <div className="flex gap-3 flex-wrap">
            {["S", "M", "L", "XL", "XXL"].map((size) => (
              <div
                key={size}
                onClick={() =>
                  setSizes((prev) =>
                    prev.includes(size)
                      ? prev.filter((item) => item !== size)
                      : [...prev, size],
                  )
                }
                className={`${
                  sizes.includes(size)
                    ? "bg-gray-900 text-white"
                    : "bg-white text-gray-800 border border-gray-200"
                } px-4 py-2 rounded-lg cursor-pointer hover:bg-gray-900 hover:text-white transition-all duration-200 text-sm font-medium`}
              >
                {size}
              </div>
            ))}
          </div>
        </div>

        {/* Bestseller */}
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={bestseller}
            id="bestseller"
            onChange={() => setBestseller((prev) => !prev)}
            className="w-4 h-4 rounded border-gray-300 text-gray-900 focus:ring-gray-900"
          />
          <label
            htmlFor="bestseller"
            className="text-sm text-gray-700 cursor-pointer"
          >
            Add to Bestseller
          </label>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="mt-2 w-full sm:w-40 bg-gray-900 text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-all duration-200 text-sm"
        >
          ADD PRODUCT
        </button>
      </form>
    </div>
  );
};

export default Add;
