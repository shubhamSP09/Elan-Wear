import { useContext, useState, useEffect } from "react";
import { ShopContext } from "../context/ShopContext";
import { Link, NavLink } from "react-router-dom";
import SearchIcon from "@mui/icons-material/Search";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import IconButton from "@mui/material/IconButton";
import Badge from "@mui/material/Badge";
import MenuOutlinedIcon from "@mui/icons-material/MenuOutlined";
import ArrowBackIosOutlinedIcon from "@mui/icons-material/ArrowBackIosOutlined";

const Navbar = () => {
  const [visible, setVisible] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const context = useContext(ShopContext);

  // ✅ FALLBACK: use localStorage if context token is missing
  const [localToken, setLocalToken] = useState(null);

  useEffect(() => {
    // Listen to storage changes (in case token is updated in another tab)
    const handleStorageChange = () => {
      setLocalToken(localStorage.getItem("token"));
    };
    window.addEventListener("storage", handleStorageChange);
    setLocalToken(localStorage.getItem("token"));
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // Use context token first, fallback to localStorage token
  const token = context?.token || localToken;

  // Other context values (with fallbacks)
  const setToken = context?.setToken || (() => {});
  const setCartItems = context?.setCartItems || (() => {});
  const navigate = context?.navigate;
  const getCartCount = context?.getCartCount || (() => 0);
  const setShowSearch = context?.setShowSearch || (() => {});
  const showSearch = context?.showSearch;

  // Close dropdown when clicking outside
  useEffect(() => {
    const closeDropdown = (e) => {
      if (dropdownOpen && !e.target.closest(".account-dropdown")) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("click", closeDropdown);
    return () => document.removeEventListener("click", closeDropdown);
  }, [dropdownOpen]);

  const logOut = async () => {
    localStorage.removeItem("token");
    setLocalToken(null);
    if (setToken) setToken(null);
    if (setCartItems) setCartItems({});
    if (navigate) navigate("/login");
  };

  const handleAccountClick = () => {
    if (!token) {
      if (navigate) navigate("/login");
    } else {
      setDropdownOpen(!dropdownOpen);
    }
  };

  // Debug logs
  console.log("✅ Final token used in Navbar:", token);
  console.log("📦 localStorage token:", localStorage.getItem("token"));

  return (
    <div className="flex justify-between items-center px-6 lg:px-10 py-8">
      {/* Logo */}
      <NavLink to="/" className="playfair-display text-2xl md:text-3xl">
        ÉlanWear
      </NavLink>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-3 lg:gap-8">
        <NavLink to="/" className="flex flex-col items-center">
          <p>HOME</p>
          <hr className="hidden w-1/2" />
        </NavLink>
        <NavLink to="/collection" className="flex flex-col items-center">
          <p>COLLECTION</p>
          <hr className="hidden w-1/2" />
        </NavLink>
        <NavLink to="/about" className="flex flex-col items-center">
          <p>ABOUT</p>
          <hr className="hidden w-1/2" />
        </NavLink>
        <NavLink to="/contact" className="flex flex-col items-center">
          <p>CONTACT</p>
          <hr className="hidden w-1/2" />
        </NavLink>
      </div>

      {/* Right Icons */}
      <div className="flex items-center gap-1 md:gap-4 lg:gap-6">
        {/* Search */}
        <div onClick={() => setShowSearch && setShowSearch(!showSearch)}>
          <IconButton>
            <SearchIcon />
          </IconButton>
        </div>

        {/* Account Icon + Dropdown */}
        <div className="relative account-dropdown">
          <div onClick={handleAccountClick}>
            <IconButton>
              <AccountCircleOutlinedIcon />
            </IconButton>
          </div>

          {/* Dropdown */}
          {token && dropdownOpen && (
            <div className="absolute right-0 pt-4 z-10">
              <div className="flex flex-col gap-2 w-36 bg-gray-100 py-5 px-5 shadow-md rounded-md">
                <p
                  onClick={() => {
                    setDropdownOpen(false);
                    if (navigate) navigate("/account");
                  }}
                  className="cursor-pointer hover:font-bold"
                >
                  My Profile
                </p>
                <p
                  onClick={() => {
                    setDropdownOpen(false);
                    if (navigate) navigate("/orders");
                  }}
                  className="cursor-pointer hover:font-bold"
                >
                  Orders
                </p>
                <p
                  onClick={() => {
                    setDropdownOpen(false);
                    logOut();
                  }}
                  className="cursor-pointer hover:font-bold"
                >
                  LogOut
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Cart */}
        <NavLink to="/cart">
          <IconButton>
            <Badge badgeContent={getCartCount()} color="secondary">
              <ShoppingBagOutlinedIcon />
            </Badge>
          </IconButton>
        </NavLink>

        {/* Mobile Menu Toggle */}
        <IconButton onClick={() => setVisible(!visible)}>
          <MenuOutlinedIcon className="!block md:!hidden" />
        </IconButton>
      </div>

      {/* Mobile Sidebar - same as before */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white z-50 transform transition-transform duration-300 ease-in-out ${
          visible ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="py-8 px-5">
          <div
            onClick={() => setVisible(false)}
            className="flex items-center gap-2 cursor-pointer border-b pb-3 mb-4 text-gray-600 hover:text-black transition-colors"
          >
            <ArrowBackIosOutlinedIcon fontSize="small" />
            <p className="font-medium">Back</p>
          </div>
          <div className="flex flex-col gap-2">
            <NavLink
              to="/"
              onClick={() => setVisible(false)}
              className={({ isActive }) =>
                `py-2 pl-4 rounded-md transition-all ${isActive ? "bg-gray-100 font-semibold" : "hover:bg-gray-50"}`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/collection"
              onClick={() => setVisible(false)}
              className={({ isActive }) =>
                `py-2 pl-4 rounded-md transition-all ${isActive ? "bg-gray-100 font-semibold" : "hover:bg-gray-50"}`
              }
            >
              Collection
            </NavLink>
            <NavLink
              to="/about"
              onClick={() => setVisible(false)}
              className={({ isActive }) =>
                `py-2 pl-4 rounded-md transition-all ${isActive ? "bg-gray-100 font-semibold" : "hover:bg-gray-50"}`
              }
            >
              About
            </NavLink>
            <NavLink
              to="/contact"
              onClick={() => setVisible(false)}
              className={({ isActive }) =>
                `py-2 pl-4 rounded-md transition-all ${isActive ? "bg-gray-100 font-semibold" : "hover:bg-gray-50"}`
              }
            >
              Contact
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
