import React from "react";

const NewsLetter = () => {
  return (
    <div className=" py-16 px-4 sm:px-6 lg:px-20 text-center rounded-lg shadow-md">
      <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-gray-800">
        Subscribe now & get 20% off
      </h2>
      <p className="text-gray-600 mb-8 sm:text-lg">
        Stay updated with our latest offers and products.
      </p>

      <form className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-3 w-full max-w-2xl mx-auto">
        <input
          className="w-full sm:flex-1 px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
          type="email"
          placeholder="Enter your email address"
        />
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 sm:px-10 py-3 rounded-md text-sm sm:text-base transition-colors duration-300"
        >
          SUBSCRIBE
        </button>
      </form>

      <p className="text-gray-500 mt-4 text-xs sm:text-sm">
        We respect your privacy. No spam ever.
      </p>
    </div>
  );
};

export default NewsLetter;
