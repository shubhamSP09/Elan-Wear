import axios from "axios";
import React, { useEffect, useState } from "react";
import { backendUrl, currancy } from "../App";
import { toast } from "react-toastify";

const Lists = ({ token }) => {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchList = async () => {
    try {
      setLoading(true);
      const response = await axios.get(backendUrl + "/api/product/list", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.data.success) {
        setList(response.data.products);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const removeProduct = async (id) => {
    try {
      const response = await axios.post(
        backendUrl + "/api/product/remove",
        { id },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      if (response.data.success) {
        toast.success(response.data.message);
        await fetchList();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  // Skeleton component for loading state
  const Skeleton = ({ className = "" }) => (
    <div className={`animate-pulse bg-gray-200 rounded ${className}`} />
  );

  return (
    <div className="flex-1 p-3 sm:p-4 md:p-6 max-w-full overflow-x-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-3">
        <h1 className="text-lg sm:text-xl font-semibold text-gray-800">
          All Products
        </h1>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-xs text-gray-400 bg-white border border-gray-200 px-3 py-1 rounded-full whitespace-nowrap">
            Total: {list.length} products
          </span>
          <button
            onClick={fetchList}
            disabled={loading}
            className="text-sm px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-50 cursor-pointer transition-colors whitespace-nowrap"
          >
            ↺ Refresh
          </button>
        </div>
      </div>

      {/* Loading State */}
      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="bg-white rounded-xl border border-gray-100 p-4"
            >
              <div className="flex gap-4">
                <Skeleton className="w-16 h-16 rounded" />
                <div className="flex-1">
                  <Skeleton className="h-4 w-3/4 mb-2" />
                  <Skeleton className="h-3 w-1/2 mb-2" />
                  <Skeleton className="h-4 w-1/4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : list.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-100 p-8 text-center">
          <p className="text-gray-500">No products found.</p>
        </div>
      ) : (
        <>
          {/* Desktop Table View */}
          <div className="hidden lg:block bg-white rounded-xl border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    {["Image", "Name", "Category", "Price", "Action"].map(
                      (h) => (
                        <th
                          key={h}
                          className="text-left text-xs text-gray-500 font-medium py-3 px-4 tracking-wide"
                        >
                          {h}
                        </th>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody>
                  {list.map((item) => (
                    <tr
                      key={item._id}
                      className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
                    >
                      <td className="py-3 px-4">
                        <img
                          src={item.image[0]}
                          alt={item.name}
                          className="w-12 h-12 rounded-lg object-cover border border-gray-100"
                        />
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-medium text-gray-800">{item.name}</p>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600">
                          {item.category}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-semibold text-gray-800">
                          {currancy}
                          {item.price}
                        </p>
                      </td>
                      <td className="py-3 px-4">
                        <button
                          onClick={() => removeProduct(item._id)}
                          className="text-red-500 hover:text-red-700 transition-colors text-sm font-medium"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Card View */}
          <div className="lg:hidden space-y-3">
            {list.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-xl border border-gray-100 p-4 hover:shadow-sm transition-shadow"
              >
                <div className="flex gap-4">
                  <img
                    src={item.image[0]}
                    alt={item.name}
                    className="w-16 h-16 rounded-lg object-cover border border-gray-100"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-gray-800 mb-1">
                      {item.name}
                    </p>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600">
                        {item.category}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="font-semibold text-gray-800">
                        {currancy}
                        {item.price}
                      </p>
                      <button
                        onClick={() => removeProduct(item._id)}
                        className="text-red-500 hover:text-red-700 text-sm font-medium transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Lists;
