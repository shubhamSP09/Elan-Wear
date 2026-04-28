import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import { useLocation } from "react-router-dom";

const SearchBar = () => {
  const { search, setSearch, showSearch, setShowSearch } =
    useContext(ShopContext);
  const [visible, setVisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (location.pathname.includes("collection")) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  });

  return showSearch && visible ? (
    <div className="w-full bg-gray-50 border-t  py-4 flex justify-center items-center gap-2">
      <div className="flex w-11/12 max-w-xl items-center border border-gray-300 rounded-full bg-white px-4 py-2 shadow-sm transition-all focus-within:shadow-md">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search for products..."
          className="flex-1 text-sm md:text-base outline-none bg-transparent placeholder-gray-400"
        />
        <SearchIcon className="text-gray-500 cursor-pointer hover:text-black transition-colors" />
      </div>
    </div>
  ) : null;
};

export default SearchBar;
