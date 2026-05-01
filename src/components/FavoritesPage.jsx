import React from "react";
import StarRating from "./StarRating";

// Sample favorites data
const FAVORITE_PRODUCTS = [
  {
    id: 1,
    name: "Lavender Dream Cupcake",
    price: 4500,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1599785209707-a456fc1337bb?w=400&q=80",
    tag: "Staff Pick",
    calories: 320,
    category: "Cupcake",
  },
  {
    id: 3,
    name: "Honey Almond Croissant",
    price: 5000,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&q=80",
    tag: "New",
    calories: 410,
    category: "Pastry",
  },
  {
    id: 4,
    name: "Rose Petal Macaron",
    price: 2750,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1558326567-98ae2405596b?w=400&q=80",
    tag: "Popular",
    calories: 95,
    category: "Macaron",
  },
];

const formatNaira = (value) =>
  `₦${Number(value).toLocaleString("en-NG", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;

const FavoritesPage = ({ favorites, onToggleFavorite, onBrowse, darkMode }) => {
  const savedFavorites = FAVORITE_PRODUCTS.filter((product) =>
    favorites.has(product.id),
  );

  return (
    <div
      className={`min-h-screen pb-24 ${darkMode ? "bg-slate-950 text-slate-100" : "bg-white text-slate-900"}`}
    >
      {/* Header */}
      <div
        className={`sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-purple-50 px-5 py-4 ${darkMode ? "bg-slate-900/95 border-slate-800" : ""}`}
      >
        <div className="flex items-center justify-between">
          <div>
            <h1
              className={`text-xl font-bold ${darkMode ? "text-white" : "text-gray-800"}`}
            >
              My Favorites
            </h1>
            <p
              className={`text-sm ${darkMode ? "text-slate-400" : "text-gray-500"}`}
            >
              {savedFavorites.length} saved items
            </p>
          </div>
          <button className="text-purple-600 text-sm font-bold hover:text-purple-800 transition-colors cursor-pointer">
            Edit
          </button>
        </div>
      </div>

      <div className="px-5 pt-5">
        {savedFavorites.length > 0 ? (
          <div className="space-y-4">
            {savedFavorites.map((product) => (
              <div
                key={product.id}
                className={`rounded-2xl shadow-md overflow-hidden ${darkMode ? "bg-slate-800 shadow-slate-900/40" : "bg-white shadow-purple-100/50"}`}
              >
                <div className="flex">
                  <div className="w-24 h-24 flex-shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>

                  <div className="flex-1 p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <p
                          className={`font-bold text-sm line-clamp-2 mb-1 ${darkMode ? "text-white" : "text-gray-800"}`}
                        >
                          {product.name}
                        </p>
                        <div className="flex items-center gap-2 mb-2">
                          <StarRating rating={product.rating} size={11} />
                          <span
                            className={`text-xs ${darkMode ? "text-slate-300" : "text-gray-500"}`}
                          >
                            {product.rating}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-purple-700 font-bold text-base">
                            {formatNaira(product.price)}
                          </span>
                          <span
                            className={`text-xs ${darkMode ? "text-slate-400" : "text-gray-400"}`}
                          >
                            {product.calories} kcal
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={() => onToggleFavorite(product.id)}
                        aria-label="Remove from favorites"
                        className="w-8 h-8 bg-red-50 rounded-full flex items-center justify-center hover:bg-red-100 active:scale-90 transition-all cursor-pointer"
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="#EF4444"
                          stroke="#EF4444"
                          strokeWidth="2"
                        >
                          <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">❤️</div>
            <h2
              className={`text-xl font-bold mb-2 ${darkMode ? "text-white" : "text-gray-800"}`}
            >
              No favorites yet
            </h2>
            <p
              className={`mb-6 ${darkMode ? "text-slate-400" : "text-gray-500"}`}
            >
              Start exploring and save your favorite treats!
            </p>
            <button
              onClick={onBrowse}
              className="bg-purple-600 text-white px-6 py-3 rounded-2xl font-bold hover:bg-purple-700 active:scale-95 transition-all cursor-pointer"
            >
              Browse Products
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FavoritesPage;
