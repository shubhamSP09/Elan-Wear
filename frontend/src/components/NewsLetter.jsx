import React, { useState, useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { toast } from "react-toastify";

const NewsLetter = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const { subscribeNewsletter } = useContext(ShopContext);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      return toast.error("Please enter email");
    }

    setLoading(true);
    const res = await subscribeNewsletter(email);
    setLoading(false);

    if (res?.success) {
      toast.success(res.message);
      setEmail("");
    } else {
      toast.error(res?.message || "Something went wrong");
    }
  };

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-20 text-center rounded-lg shadow-md">
      <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-gray-800">
        Subscribe now & get 20% off
      </h2>

      <p className="text-gray-600 mb-8 sm:text-lg">
        Stay updated with our latest offers and products.
      </p>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-3 w-full max-w-2xl mx-auto"
      >
        <input
          className="w-full sm:flex-1 px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
          type="email"
          placeholder="Enter your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-gray-900 hover:bg-gray-800 text-white font-semibold px-8 sm:px-10 py-3 rounded-md text-sm sm:text-base transition-colors duration-300"
        >
          {loading ? "SUBSCRIBING..." : "SUBSCRIBE"}
        </button>
      </form>

      <p className="text-gray-500 mt-4 text-xs sm:text-sm">
        We respect your privacy. No spam ever.
      </p>
    </div>
  );
};

export default NewsLetter;
