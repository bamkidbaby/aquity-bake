import React, { useState, useEffect, useRef } from "react";
import CategoryChip from "./CategoryChip";
import ProductCard from "./ProductCard";
import BakeryListItem from "./BakeryListItem";
import Sparkles from "./Sparkles";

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

const formatNaira = (value) =>
  `₦${Number(value).toLocaleString("en-NG", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;

const HomePage = ({
  onProductClick,
  favorites,
  onToggleFavorite,
  darkMode,
}) => {
  const [activeCategory, setActiveCategory] = useState(1);
  const carouselRef = useRef(null);
  const time = new Date().getHours();
  const greeting =
    time < 12 ? "Good morning" : time < 17 ? "Good afternoon" : "Good evening";

  return (
    <div
      className={`min-h-screen pb-24 ${darkMode ? "bg-slate-950" : ""}`}
      style={{
        background: darkMode
          ? "linear-gradient(180deg, #020617 0%, #111827 60%, #020617 100%)"
          : "linear-gradient(180deg, #F5F0FF 0%, #FAF8FF 60%, #FFFFFF 100%)",
      }}
    >
      {/* Top Bar */}
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-purple-50 px-5 py-3.5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs text-gray-400 font-medium">Delivering to</p>
            <button className="flex items-center gap-1 text-sm font-bold text-gray-800 hover:text-purple-700 transition-colors">
              <svg
                width="12"
                height="12"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="text-purple-600"
              >
                <path
                  fillRule="evenodd"
                  d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                  clipRule="evenodd"
                />
              </svg>
              Victoria Island, Lagos
              <svg
                width="12"
                height="12"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="text-gray-400"
              >
                <path
                  fillRule="evenodd"
                  d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button
              aria-label="Search"
              className="w-10 h-10 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600 hover:bg-purple-100 active:scale-95 transition-all"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>
            <button
              aria-label="Notifications"
              className="w-10 h-10 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600 hover:bg-purple-100 active:scale-95 transition-all relative"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" />
              </svg>
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
            </button>
          </div>
        </div>
      </div>

      <div className="px-5 pt-5 space-y-7">
        {/* Greeting + Search */}
        <div>
          <h1
            className="text-2xl font-black text-gray-800 leading-tight"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            {greeting}
          </h1>
          <p className="text-gray-400 text-sm mt-0.5 font-medium">
            What do you crave today?
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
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
            placeholder="Search cupcakes, pastries..."
            aria-label="Search for baked goods"
            className="w-full bg-white rounded-2xl py-3.5 pl-10 pr-12 text-sm text-gray-700 placeholder-gray-400 shadow-md shadow-purple-100/50 border border-purple-50 focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-purple-200 transition-all"
          />
          <button
            aria-label="Filter"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-purple-600 rounded-xl flex items-center justify-center hover:bg-purple-700 active:scale-95 transition-all"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2.5"
            >
              <line x1="4" y1="6" x2="20" y2="6" />
              <line x1="8" y1="12" x2="16" y2="12" />
              <line x1="11" y1="18" x2="13" y2="18" />
            </svg>
          </button>
        </div>

        {/* Promo Banner */}
        <div
          className="relative rounded-3xl overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #6D28D9 0%, #A78BFA 100%)",
          }}
        >
          <Sparkles />
          <div className="relative flex items-center justify-between px-5 py-4">
            <div>
              <p className="text-yellow-300 text-xs font-bold uppercase tracking-wider">
                Limited Time 🎉
              </p>
              <p
                className="text-white font-black text-xl leading-tight mt-1"
                style={{ fontFamily: "'Quicksand', sans-serif" }}
              >
                30% off your
                <br />
                first order!
              </p>
              <button
                className="mt-3 inline-flex items-center gap-2 bg-white text-purple-700 text-xs font-bold px-4 py-2 rounded-full hover:bg-yellow-50 active:scale-95 transition-all cursor-pointer"
                onClick={() =>
                  window.open(
                    "https://wa.me/2348012345678?text=Hi%20AquityBake!%20I%20want%20to%20claim%20the%2030%25%20off%20deal.",
                    "_blank",
                  )
                }
              >
                Claim Now
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            <div className="text-6xl opacity-90 select-none">🧁</div>
          </div>
        </div>

        {/* Categories */}
        <div>
          <p
            className={`font-black text-base mb-3 ${
              darkMode ? "text-white" : "text-gray-800"
            }`}
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Browse Category
          </p>
          <div className="flex gap-2.5 overflow-x-auto pb-1 -mx-5 px-5 scrollbar-hide">
            {CATEGORIES.map((cat) => (
              <CategoryChip
                key={cat.id}
                label={cat.label}
                emoji={cat.emoji}
                active={activeCategory === cat.id}
                onClick={() => setActiveCategory(cat.id)}
              />
            ))}
          </div>
        </div>

        {/* Special for You */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <p
              className={`font-black text-base ${
                darkMode ? "text-white" : "text-gray-800"
              }`}
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              Special for You ✨
            </p>
            <button className="text-purple-600 text-sm font-bold hover:text-purple-800 transition-colors">
              See all
            </button>
          </div>
          <div
            ref={carouselRef}
            className="flex gap-4 overflow-x-auto pb-2 -mx-5 px-5 scrollbar-hide"
          >
            {SPECIALS.map((item) => (
              <div key={item.id} className="relative">
                <ProductCard item={item} onClick={() => onProductClick(item)} />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavorite(item.id);
                  }}
                  aria-label={
                    favorites.has(item.id)
                      ? "Remove from favorites"
                      : "Add to favorites"
                  }
                  className="absolute top-2 right-8 w-7 h-7 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm hover:scale-110 active:scale-90 transition-all cursor-pointer"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill={favorites.has(item.id) ? "#EF4444" : "none"}
                    stroke={favorites.has(item.id) ? "#EF4444" : "#9CA3AF"}
                    strokeWidth="2"
                  >
                    <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
                  </svg>
                </button>
                <span className="absolute bottom-2 left-3 bg-white/90 text-[10px] font-bold text-gray-700 px-2 py-1 rounded-full shadow-sm">
                  {formatNaira(item.price)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Popular Bakeries */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <p
              className={`font-black text-base ${
                darkMode ? "text-white" : "text-gray-800"
              }`}
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              Popular Bakeries 🏅
            </p>
            <button className="text-purple-600 text-sm font-bold hover:text-purple-800 transition-colors">
              See all
            </button>
          </div>
          <div className="space-y-3">
            {BAKERIES.map((b) => (
              <BakeryListItem key={b.id} bakery={b} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
