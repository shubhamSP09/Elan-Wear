import React, { useState } from "react";
import axios from "axios";
import { backendUrl } from "../App";
import { toast } from "react-toastify";
const Login = ({ setToken }) => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});

  const handleSubmit = async (e) => {
    try {
      e.preventDefault();
      const responce = await axios.post(backendUrl + "/api/user/admin", form);
      console.log(responce.data);
      if (responce.data.success) {
        setToken(responce.data.token);
      } else {
        toast.error(responce.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
    let err = {};
    if (!form.email) err.email = "Email required";
    if (!form.password) err.password = "Password required";
    setErrors(err);
    if (!err.email && !err.password) {
      setForm({ email: "", password: "" });
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow">
        <h2 className="text-xl font-bold mb-4">Login</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            name="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="Email"
            className="w-full border p-2 rounded text-sm"
          />
          {errors.email && (
            <p className="text-red-500 text-xs">{errors.email}</p>
          )}

          <input
            name="password"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder="Password"
            className="w-full border p-2 rounded text-sm"
          />
          {errors.password && (
            <p className="text-red-500 text-xs">{errors.password}</p>
          )}

          <button className="w-full bg-black text-white p-2 rounded text-sm">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
