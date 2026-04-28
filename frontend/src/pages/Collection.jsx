import React, { useContext, useState, useEffect } from "react";
import { ShopContext } from "../context/ShopContext";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import Title from "../components/Title";
import ProductItems from "../components/ProductItem";

const Collection = () => {
  const { products, search, showSearch } = useContext(ShopContext);

  const [showFilter, setShowFilter] = useState(false);
  const [filterProducts, setFilterProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortOption, setSortOption] = useState("relevant");

  // Toggle category selection
  const toggleCategory = (e) => {
    const value = e.target.value;
    if (category.includes(value)) {
      setCategory((prev) => prev.filter((item) => item !== value));
    } else {
      setCategory((prev) => [...prev, value]);
    }
  };

  // Toggle sub-category selection
  const toggleSubCategory = (e) => {
    const value = e.target.value;
    if (subCategory.includes(value)) {
      setSubCategory((prev) => prev.filter((item) => item !== value));
    } else {
      setSubCategory((prev) => [...prev, value]);
    }
  };

  // Filter & sort products whenever category, subCategory, sortOption, or products change
  useEffect(() => {
    let filtered = [...products]; //  always copy

    // Filter by category
    if (category.length > 0) {
      filtered = filtered.filter((item) => category.includes(item.category));
    }

    // Filter by sub-category
    if (subCategory.length > 0) {
      filtered = filtered.filter((item) =>
        subCategory.includes(item.subCategory)
      );
    }

    // Sort products (NON-MUTATING)
    if (sortOption === "low-high") {
      filtered = [...filtered].sort((a, b) => a.price - b.price);
    } else if (sortOption === "high-low") {
      filtered = [...filtered].sort((a, b) => b.price - a.price);
    }

    if (showSearch && search) {
      filtered = filtered.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFilterProducts(filtered);
  }, [category, subCategory, sortOption, search, showSearch, products]);

  return (
    <div className="flex flex-col md:flex-row gap-6 sm:gap-10 py-10 border-t px-4 sm:px-6 lg:px-20">
      {/* Filter Sidebar */}
      <div className="min-w-[200px]">
        {/* Filter toggle for small screens */}
        <div
          onClick={() => setShowFilter(!showFilter)}
          className="flex items-center justify-between md:justify-start cursor-pointer gap-2 text-lg sm:text-xl font-medium"
        >
          <p>Filters</p>
          <ArrowBackIosIcon
            className="block sm:hidden text-gray-400"
            sx={{
              transform: showFilter ? "rotate(270deg)" : "rotate(180deg)",
              fontSize: 18,
              transition: "transform 0.3s ease",
            }}
          />
        </div>

        {/* Filter options */}
        <div
          className={` md:block mt-4 border border-gray-300 rounded-md p-4 bg-white shadow-sm transition-all duration-300 ${
            showFilter ? "block" : "hidden"
          }`}
        >
          {/* Categories */}
          <div className="mb-4">
            <p className="text-sm font-semibold mb-2">CATEGORIES</p>
            <div className="flex flex-col gap-2 text-gray-700 text-sm">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="w-4 h-4"
                  value="Men"
                  onChange={toggleCategory}
                />
                Men
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="w-4 h-4"
                  value="Women"
                  onChange={toggleCategory}
                />
                Women
              </label>
            </div>
          </div>

          {/* Subcategories */}
          <div>
            <p className="text-sm font-semibold mb-2">SUB-CATEGORIES</p>
            <div className="flex flex-col gap-2 text-gray-700 text-sm">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="w-4 h-4"
                  value="Topwear"
                  onChange={toggleSubCategory}
                />
                Topwear
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="w-4 h-4"
                  value="Bottomwear"
                  onChange={toggleSubCategory}
                />
                Bottomwear
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="w-4 h-4"
                  value="Winterwear"
                  onChange={toggleSubCategory}
                />
                Winterwear
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="flex-1">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-center mb-6 gap-4">
          <Title text1="All" text2="Products" />

          <select
            className="border border-gray-300 rounded-md px-3 py-2 text-sm sm:text-base"
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
          >
            <option value="relevant">Sort by: Relevant</option>
            <option value="low-high">Sort by: Low - High</option>
            <option value="high-low">Sort by: High - Low</option>
          </select>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filterProducts?.map((item) => (
            <ProductItems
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

export default Collection;
