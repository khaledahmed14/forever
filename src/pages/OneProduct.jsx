import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { axiosInstance } from "../utils/axiosInstance";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60";

export default function OneProduct() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState("");

  useEffect(() => {
    setLoading(true);
    axiosInstance
      .get(`products/${id}`)
      .then((res) => {
        const productData = res.data.data;
        setItem(productData);
        const primaryImg = productData?.image?.trim()
          ? productData.image
          : FALLBACK_IMAGE;
        setActiveImage(primaryImg);
      })
      .catch((err) => {
        console.error("Error fetching product details:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <div className="text-center py-20 text-lg">Loading Product...</div>;
  }

  if (!item) {
    return (
      <div className="text-center py-20 text-lg text-red-500">
        Product not found!
      </div>
    );
  }

  const mainImg = item.image?.trim() ? item.image : FALLBACK_IMAGE;
  const productImages = Array.from(
    new Set([
      mainImg,
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=60",
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&auto=format&fit=crop&q=60",
    ])
  );

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row gap-10 items-start bg-white dark:bg-gray-900 p-8 rounded-xl shadow-md border border-gray-100 dark:border-gray-800">
        <div className="w-full md:w-1/2 flex flex-col items-center">
          <div className="w-full h-80 bg-gray-50 dark:bg-gray-800 rounded-lg p-4 flex items-center justify-center mb-4 border border-gray-200 dark:border-gray-700">
            <img
              src={activeImage || mainImg}
              alt={item.title}
              onError={(e) => {
                e.currentTarget.src = FALLBACK_IMAGE;
              }}
              className="max-h-full max-w-full object-contain transition-all duration-300"
            />
          </div>
          <div className="flex gap-3 justify-center overflow-x-auto w-full py-2">
            {productImages.map((imgUrl, index) => (
              <button
                type="button"
                key={imgUrl}
                onClick={() => setActiveImage(imgUrl)}
                className={`w-16 h-16 rounded-lg border-2 p-1 bg-white dark:bg-gray-800 flex items-center justify-center transition-all cursor-pointer ${
                  activeImage === imgUrl
                    ? "border-black dark:border-white scale-105 shadow-md ring-2 ring-offset-2 ring-black dark:ring-white"
                    : "border-gray-200 dark:border-gray-700 opacity-60 hover:opacity-100"
                }`}
              >
                <img
                  src={imgUrl}
                  alt={`Thumbnail ${index + 1}`}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                  className="max-h-full max-w-full object-contain"
                />
              </button>
            ))}
          </div>
        </div>
        <div className="flex-1 text-center md:text-left">
          <span className="text-sm uppercase tracking-wider text-gray-500 dark:text-gray-400 font-semibold">
            {item.category}
          </span>
          <h1 className="text-2xl md:text-3xl font-bold my-3 text-gray-900 dark:text-white">
            {item.title}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
            {item.description}
          </p>
          <div className="flex items-center justify-center md:justify-between flex-wrap gap-4">
            <span className="text-3xl font-extrabold text-gray-900 dark:text-white">
              ${item.price}
            </span>
            <button
              type="button"
              className="bg-black dark:bg-white text-white dark:text-black px-6 py-3 rounded-lg font-semibold hover:opacity-80 transition-opacity cursor-pointer"
            >
              Add To Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}