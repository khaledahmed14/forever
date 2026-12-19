import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { axiosInstance } from "../utils/axiosInstance";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosInstance
      .get("products")
      .then((res) => {
        setProducts(res.data.data || []);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="text-center py-20 text-lg">Loading Products...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="text-center my-8">
        <h1 className="text-3xl font-bold mb-2 text-gray-900 dark:text-white">
          Welcome to Our Store
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Explore our latest products fetched via Axios Instance
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => {
          const productKey = product._id || product.id;
          const productRouteId = product.id ?? product._id;
          const imgSrc = product.image?.trim() ? product.image : FALLBACK_IMAGE;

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
                <h3 className="text-sm font-semibold mb-2 line-clamp-2 h-10 text-gray-900 dark:text-white">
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
    </div>
  );
}