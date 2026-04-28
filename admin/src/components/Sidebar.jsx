import React from "react";
import { NavLink } from "react-router-dom";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";

const Sidebar = () => {
  return (
    <aside className="bg-white border-r border-gray-200 h-screen sticky top-0 w-16 md:w-64 transition-all duration-300">
      <div className="p-3 md:p-6">
        <nav className="flex flex-col gap-2">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex items-center justify-center md:justify-start gap-3 px-3 md:px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? "bg-gray-100 text-gray-900 font-medium"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`
            }
          >
            <AddCircleOutlineIcon className="!w-5 !h-5" />
            <p className="hidden md:block">Dashboard</p>
          </NavLink>
          <NavLink
            to="/add"
            className={({ isActive }) =>
              `flex items-center justify-center md:justify-start gap-3 px-3 md:px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? "bg-gray-100 text-gray-900 font-medium"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`
            }
          >
            <AddCircleOutlineIcon className="!w-5 !h-5" />
            <p className="hidden md:block">Add Items</p>
          </NavLink>

          <NavLink
            to="/lists"
            className={({ isActive }) =>
              `flex items-center justify-center md:justify-start gap-3 px-3 md:px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? "bg-gray-100 text-gray-900 font-medium"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`
            }
          >
            <BookmarkBorderIcon className="!w-5 !h-5" />
            <p className="hidden md:block">List Items</p>
          </NavLink>

          <NavLink
            to="/orders"
            className={({ isActive }) =>
              `flex items-center justify-center md:justify-start gap-3 px-3 md:px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? "bg-gray-100 text-gray-900 font-medium"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`
            }
          >
            <ShoppingBagIcon className="!w-5 !h-5" />
            <p className="hidden md:block">Orders</p>
          </NavLink>
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
