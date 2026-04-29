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
import { ToastContainer } from "react-toastify";
import Register from "./pages/Register";

import FullLayout from "./layouts/FullLayout";
import VerifyOtp from "./pages/VerifyOtp";
import Account from "./pages/Account";
import UpdateProfile from "./pages/UpdateProfile";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import VerifyOtpPage from "./pages/VerifyOtpPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";

const App = () => {
  return (
    <div>
      {/* Custom Toast Container with same styling as your first app */}
      <ToastContainer
        position="top-center"
        autoClose={500}
        hideProgressBar
        closeOnClick={false}
        pauseOnHover={false}
        draggable={false}
        closeButton={false}
        toastStyle={{
          background: "#FFFFFF",
          color: "#333333",
          borderRadius: "8px",
          fontSize: "14px",
          padding: "8px 16px",
          minHeight: "auto",
          textAlign: "center",
          boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
          width: "auto",
          maxWidth: "fit-content",
        }}
        bodyStyle={{
          padding: 0,
          textAlign: "center",
          margin: 0,
        }}
      />
      <style>
        {`
          .Toastify__toast-container {
            width: auto !important;
          }
          .Toastify__toast {
            width: auto !important;
            display: inline-flex !important;
            margin: 0 auto !important;
          }
          .Toastify__toast-icon {
            width: 16px !important;
            height: 16px !important;
            margin: 0 6px 0 0 !important;
          }
          .Toastify__toast-icon svg {
            width: 14px !important;
            height: 14px !important;
          }
          .Toastify__toast-body {
            margin: 0 !important;
            padding: 0 !important;
            white-space: nowrap !important;
          }
        `}
      </style>

      <Routes>
        <Route element={<FullLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/orders" element={<Orders />} />
        </Route>

        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/placeorder" element={<PlaceOrder />} />
        <Route path="/account" element={<Account />} />
        <Route path="/update-profile" element={<UpdateProfile />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/verify-password-otp" element={<VerifyOtpPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
      </Routes>
    </div>
  );
};

export default App;
