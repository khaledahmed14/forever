import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { axiosInstance } from "../utils/axiosInstance";

const CATEGORIES = [
  { label: "Men's Clothing", value: "men's clothing" },
  { label: "Women's Clothing", value: "women's clothing" },
  { label: "Jewelery", value: "jewelery" },
  { label: "Electronics", value: "electronics" },
];

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60";

export default function Collection() {
  const [products, setProducts] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError("");

    const params = {};
    if (selectedCategories.length > 0) {
      params.category = selectedCategories.join(",");
    }

    axiosInstance
      .get("/products", { params })
      .then((res) => {
        if (!isMounted) return;
        setProducts(res.data.data || []);
      })
      .catch((err) => {
        if (!isMounted) return;
        console.error("Error fetching collection products:", err);
        setError("Failed to load collection products.");
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [selectedCategories]);

  const handleCategoryToggle = (categoryValue) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryValue)
        ? prev.filter((item) => item !== categoryValue)
        : [...prev, categoryValue]
    );
  };

  const handleClearFilters = () => {
    setSelectedCategories([]);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8 border-b border-gray-200 dark:border-gray-800 pb-6">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
          ALL COLLECTIONS
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm md:text-base">
          Filter products by category directly from the database.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8 items-start">
        <aside className="w-full md:w-64 shrink-0 border border-gray-200 dark:border-gray-800 rounded-xl p-5 bg-white dark:bg-gray-900 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold tracking-wider uppercase text-gray-900 dark:text-white">
              FILTERS
            </h2>
            {selectedCategories.length > 0 && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          <div className="border-t border-gray-200 dark:border-gray-800 pt-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3">
              CATEGORIES
            </p>
            <div className="flex flex-col gap-3">
              {CATEGORIES.map((cat) => {
                const isChecked = selectedCategories.includes(cat.value);
                return (
                  <label
                    key={cat.value}
                    className="flex items-center gap-2.5 text-sm text-gray-700 dark:text-gray-300 cursor-pointer select-none"
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => handleCategoryToggle(cat.value)}
                      className="w-4 h-4 rounded border-gray-300 text-black focus:ring-black cursor-pointer"
                    />
                    <span>{cat.label}</span>
                  </label>
                );
              })}
            </div>
          </div>
        </aside>

        <section className="flex-1 w-full">
          {loading ? (
            <div className="text-center py-20 text-lg text-gray-700 dark:text-gray-300">
              Loading Collection...
            </div>
          ) : error ? (
            <div className="text-center py-20 text-lg text-red-500">{error}</div>
          ) : products.length === 0 ? (
            <div className="text-center py-20 border border-dashed border-gray-300 dark:border-gray-700 rounded-xl">
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
                No products match the selected filters.
              </p>
              <button
                type="button"
                onClick={handleClearFilters}
                className="bg-black dark:bg-white text-white dark:text-black px-5 py-2 rounded-lg text-sm font-semibold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => {
                const productKey = product._id || product.id;
                const productRouteId = product.id ?? product._id;
                const imgSrc = product.image?.trim()
                  ? product.image
                  : FALLBACK_IMAGE;

                return (
                  <Link
                    key={productKey}
                    to={`/product/${productRouteId}`}
                    className="border border-gray-200 dark:border-gray-800 rounded-lg p-4 flex flex-col justify-between bg-white dark:bg-gray-900 shadow-sm transition-transform hover:scale-[1.02]"
                  >
                    <div>
                      <img
                        src={imgSrc}
                        alt={product.title}
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_IMAGE;
                        }}
                        className="h-48 object-contain mb-4 mx-auto"
                      />
                      <span className="text-[11px] uppercase tracking-wider text-gray-500 dark:text-gray-400 font-medium">
                        {product.category}
                      </span>
                      <h3 className="text-sm font-semibold mt-1 mb-2 line-clamp-2 h-10 text-gray-900 dark:text-white">
                        {product.title}
                      </h3>
                    </div>

                    <div className="flex justify-between items-center mt-4">
                      <span className="font-bold text-lg text-gray-900 dark:text-white">
                        ${product.price}
                      </span>
                      <span className="bg-black dark:bg-white text-white dark:text-black px-4 py-2 rounded text-sm font-semibold hover:opacity-80 transition-opacity">
                        View Details
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
