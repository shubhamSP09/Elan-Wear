import React, { useContext, useState } from "react";
import { toast } from "react-toastify";
import { ShopContext } from "../context/ShopContext";

const Login = () => {
  const { login, navigate } = useContext(ShopContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false); // loading state

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true); // start loading

    try {
      const response = await login(email, password);
      if (response.success) {
        toast.success("Login Successful");
        navigate("/");
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false); // stop loading
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white border rounded-xl shadow-sm p-8">
        <h2 className="text-2xl font-semibold text-center mb-6">Login</h2>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border rounded-md px-4 py-2 text-sm"
          />

          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border rounded-md px-4 py-2 text-sm"
          />

          <button
            type="submit"
            disabled={loading}
            className="bg-gray-900 text-white py-3 rounded-md hover:bg-gray-800 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Both links centered */}
        <div className="mt-6 flex items-center justify-between text-sm">
          <p
            className="cursor-pointer text-gray-600 hover:underline"
            onClick={() => navigate("/forgot-password")}
          >
            Forgot Password?
          </p>
          <p
            className="cursor-pointer text-gray-600 hover:underline"
            onClick={() => navigate("/register")}
          >
            Create new account
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
