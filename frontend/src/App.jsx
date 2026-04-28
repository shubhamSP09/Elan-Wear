import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Collection from "./pages/Collection";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Orders from "./pages/Orders";
import PlaceOrder from "./pages/PlaceOrder";
import Product from "./pages/Product";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import SearchBar from "./components/SearchBar";
import { ToastContainer, toast } from "react-toastify";
import Register from "./pages/Register";

import FullLayout from "./layouts/FullLayout";
import VerifyOtp from "./pages/VerifyOtp";
import Account from "./pages/Account";
import UpdateProfile from "./pages/UpdateProfile";
const App = () => {
  return (
    <div>
      <ToastContainer />
      <Routes>
        <Route element={<FullLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/product/:id" element={<Product />} />{" "}
          <Route path="/orders" element={<Orders />} />
        </Route>

        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/placeorder" element={<PlaceOrder />} />
        <Route path="/account" element={<Account />} />
        <Route path="/update-profile" element={<UpdateProfile />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
      </Routes>
    </div>
  );
};

export default App;
