import React, { useState, useEffect } from "react";
import StarRating from "./StarRating";
import BakeryListItem from "./BakeryListItem";

const formatNaira = (value) =>
  `₦${Number(value).toLocaleString("en-NG", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;

// Dummy data (same as in HomePage)
const CATEGORIES = [
  { id: 1, label: "All", emoji: "✨" },
  { id: 2, label: "Cupcake", emoji: "🧁" },
  { id: 3, label: "Donut", emoji: "🍩" },
  { id: 4, label: "Biscuit", emoji: "🍪" },
  { id: 5, label: "Pastry", emoji: "🥐" },
  { id: 6, label: "Cake", emoji: "🎂" },
  { id: 7, label: "Bread", emoji: "🍞" },
  { id: 8, label: "Macaron", emoji: "🌸" },
];

const SPECIALS = [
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
    id: 2,
    name: "Velvet Berry Donut",
    price: 3250,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&q=80",
    tag: "Trending",
    calories: 280,
    category: "Donut",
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
  {
    id: 5,
    name: "Matcha Swirl Cake",
    price: 6500,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=400&q=80",
    tag: "Chef's Special",
    calories: 380,
    category: "Cake",
  },
];

const BAKERIES = [
  {
    id: 1,
    name: "Petal & Crumb",
    rating: 4.9,
    reviews: 342,
    distance: "0.3 km",
    openTime: "7:00 – 20:00",
    tags: ["Cupcakes", "Macarons"],
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=120&q=80",
  },
  {
    id: 2,
    name: "The Purple Oven",
    rating: 4.7,
    reviews: 218,
    distance: "1.1 km",
    openTime: "8:00 – 21:00",
    tags: ["Breads", "Pastries"],
    image:
      "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=120&q=80",
  },
  {
    id: 3,
    name: "Sugarcraft Studio",
    rating: 4.8,
    reviews: 189,
    distance: "2.0 km",
    openTime: "9:00 – 19:00",
    tags: ["Cakes", "Custom Orders"],
    image:
      "https://images.unsplash.com/photo-1559620192-032c4bc4674e?w=120&q=80",
  },
  {
    id: 4,
    name: "Bloom Bakes",
    rating: 4.6,
    reviews: 127,
    distance: "2.8 km",
    openTime: "8:30 – 18:00",
    tags: ["Donuts", "Biscuits"],
    image:
      "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=120&q=80",
  },
];

const SearchPage = ({ darkMode }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState(1);
  const [searchResults, setSearchResults] = useState({
    products: [],
    bakeries: [],
  });

  useEffect(() => {
    const filteredProducts = SPECIALS.filter((product) => {
      const matchesQuery = product.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesCategory =
        activeCategory === 1 ||
        product.category.toLowerCase() ===
          CATEGORIES.find((c) => c.id === activeCategory)?.label.toLowerCase();
      return matchesQuery && matchesCategory;
    });

    const filteredBakeries = BAKERIES.filter((bakery) => {
      const matchesQuery =
        bakery.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        bakery.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase()),
        );
      return matchesQuery;
    });

    setSearchResults({
      products: filteredProducts,
      bakeries: filteredBakeries,
    });
  }, [searchQuery, activeCategory]);

  return (
    <div
      className={`min-h-screen pb-24 ${darkMode ? "bg-slate-950 text-slate-100" : "bg-white text-slate-900"}`}
    >
      {/* Search Header */}
      <div
        className={`sticky top-0 z-40 backdrop-blur-md border-b px-5 py-4 ${
          darkMode
            ? "bg-slate-900/95 border-slate-800"
            : "bg-white/95 border-purple-50"
        }`}
      >
        <div className="relative">
          <div
            className={`absolute left-4 top-1/2 -translate-y-1/2 ${
              darkMode ? "text-slate-500" : "text-gray-400"
            }`}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </div>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search cupcakes, pastries, bakeries..."
            aria-label="Search for baked goods and bakeries"
            className={`w-full rounded-2xl py-3.5 pl-10 pr-12 text-sm border focus:outline-none focus:ring-2 transition-all ${
              darkMode
                ? "bg-slate-800 text-slate-100 placeholder-slate-500 border-slate-700 focus:ring-purple-400 focus:border-purple-500"
                : "bg-purple-50 text-gray-700 placeholder-gray-400 border-purple-100 focus:ring-purple-300 focus:border-purple-200"
            }`}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-gray-200 rounded-xl flex items-center justify-center hover:bg-gray-300 active:scale-95 transition-all"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          )}
        </div>
      </div>

      <div className={`px-5 pt-5 space-y-6 ${darkMode ? "bg-slate-950" : ""}`}>
        {/* Categories */}
        <div>
          <p
            className={`font-bold text-sm mb-3 ${
              darkMode ? "text-slate-100" : "text-gray-800"
            }`}
          >
            Filter by Category
          </p>
          <div className="flex gap-2.5 overflow-x-auto pb-1 -mx-5 px-5 scrollbar-hide">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                aria-pressed={activeCategory === cat.id}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-200 select-none ${
                  activeCategory === cat.id
                    ? "bg-purple-600 text-white shadow-lg shadow-purple-200 scale-105"
                    : darkMode
                      ? "bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700"
                      : "bg-white text-gray-600 hover:bg-purple-50 hover:text-purple-700 border border-purple-100"
                }`}
              >
                <span>{cat.emoji}</span>
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Search Results */}
        {searchQuery || activeCategory !== 1 ? (
          <>
            {/* Products */}
            {searchResults.products.length > 0 && (
              <div>
                <p
                  className={`font-bold text-base mb-3 ${
                    darkMode ? "text-slate-100" : "text-gray-800"
                  }`}
                >
                  Products ({searchResults.products.length})
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {searchResults.products.map((product) => (
                    <div key={product.id} className="relative">
                      <button
                        className={`group flex-shrink-0 w-full rounded-3xl overflow-hidden text-left transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-purple-400 hover:shadow-xl hover:-translate-y-1 ${
                          darkMode
                            ? "bg-slate-800 shadow-lg shadow-slate-900/60 hover:shadow-slate-900/70"
                            : "bg-white shadow-lg shadow-purple-100/60 hover:shadow-purple-200/70"
                        }`}
                        aria-label={`View ${product.name}`}
                      >
                        <div className="relative h-32 overflow-hidden">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                          />
                          <span className="absolute top-2 left-2 bg-purple-600 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow">
                            {product.tag}
                          </span>
                        </div>
                        <div className="p-3">
                          <p
                            className={`font-bold text-sm leading-snug line-clamp-2 mb-1 ${
                              darkMode ? "text-slate-100" : "text-gray-800"
                            }`}
                          >
                            {product.name}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1">
                              <StarRating rating={product.rating} size={11} />
                              <span
                                className={`text-[10px] font-medium ${
                                  darkMode ? "text-slate-500" : "text-gray-400"
                                }`}
                              >
                                {product.rating}
                              </span>
                            </div>
                            <span className="text-purple-700 font-bold text-sm">
                              {formatNaira(product.price)}
                            </span>
                          </div>
                        </div>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Bakeries */}
            {searchResults.bakeries.length > 0 && (
              <div>
                <p
                  className={`font-bold text-base mb-3 ${
                    darkMode ? "text-slate-100" : "text-gray-800"
                  }`}
                >
                  Bakeries ({searchResults.bakeries.length})
                </p>
                <div className="space-y-3">
                  {searchResults.bakeries.map((bakery) => (
                    <BakeryListItem
                      key={bakery.id}
                      bakery={bakery}
                      darkMode={darkMode}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* No Results */}
            {searchResults.products.length === 0 &&
              searchResults.bakeries.length === 0 && (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">🔍</div>
                  <p
                    className={`text-base font-medium ${
                      darkMode ? "text-slate-400" : "text-gray-500"
                    }`}
                  >
                    No results found
                  </p>
                  <p
                    className={`text-sm mt-1 ${
                      darkMode ? "text-slate-500" : "text-gray-400"
                    }`}
                  >
                    Try adjusting your search or filters
                  </p>
                </div>
              )}
          </>
        ) : (
          /* Popular Searches */
          <div>
            <p
              className={`font-bold text-base mb-3 ${
                darkMode ? "text-slate-100" : "text-gray-800"
              }`}
            >
              Popular Searches
            </p>
            <div className="space-y-2">
              {[
                "Cupcakes",
                "Donuts",
                "Pastries",
                "Macarons",
                "Custom Cakes",
              ].map((term) => (
                <button
                  key={term}
                  onClick={() => setSearchQuery(term)}
                  className={`w-full text-left rounded-2xl p-4 transition-colors ${
                    darkMode
                      ? "bg-slate-800 hover:bg-slate-700"
                      : "bg-purple-50 hover:bg-purple-100"
                  }`}
                >
                  <p
                    className={`font-medium ${
                      darkMode ? "text-slate-100" : "text-gray-700"
                    }`}
                  >
                    {term}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
