import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = ({ setToken }) => {
  const handleLogout = () => {
    setToken("");
  };

  return (
    <div className="flex justify-between items-center px-6 lg:px-10 py-8">
      {/* Logo */}
      <NavLink to="/">
        <p className="playfair-display text-2xl md:text-3xl text-gray-900">
          ÉlanWear
        </p>
        <p className="text-xs text-gray-600">Admin Panel</p>
      </NavLink>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="px-4 py-2 bg-gray-900 text-white text-sm rounded"
      >
        Log Out
      </button>
    </div>
  );
};

export default Navbar;
