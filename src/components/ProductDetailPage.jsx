import React, { useState } from "react";
import StarRating from "./StarRating";
import IngredientRing from "./IngredientRing";
import QuantityStepper from "./QuantityStepper";

const PRODUCT_DETAIL = {
  id: 1,
  name: "Lavender Dream Cupcake",
  price: 4500,
  rating: 4.9,
  reviews: 342,
  description:
    "A cloud-soft vanilla sponge kissed with fresh lavender extract, crowned with whipped lavender buttercream and edible silver sprinkles. Each cupcake is hand-piped and finished with a crystallised violet petal — a little work of art you can eat.",
  image:
    "https://images.unsplash.com/photo-1599785209707-a456fc1337bb?w=800&q=90",
  ingredients: [
    { label: "Flour", pct: 38, color: "#A78BFA" },
    { label: "Butter", pct: 22, color: "#F9A8D4" },
    { label: "Sugar", pct: 20, color: "#FBBF24" },
    { label: "Egg", pct: 12, color: "#6EE7B7" },
    { label: "Lavender", pct: 8, color: "#C4B5FD" },
  ],
  calories: 320,
  weight: "85g",
  category: "Cupcake",
};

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
];

const formatNaira = (value) =>
  `₦${Number(value).toLocaleString("en-NG", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;

const ProductDetailPage = ({
  product,
  onBack,
  onAddToCart,
  isFavorite,
  onToggleFavorite,
  darkMode,
}) => {
  const [qty, setQty] = useState(1);
  const [expanded, setExpanded] = useState(false);
  const [added, setAdded] = useState(false);
  const p = product || PRODUCT_DETAIL;

  const handleAdd = () => {
    onAddToCart(p, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div
      className={`min-h-screen pb-28 relative ${darkMode ? "bg-slate-950 text-slate-100" : "bg-white text-slate-900"}`}
    >
      {/* Hero Image */}
      <div className="relative h-72 md:h-96 overflow-hidden">
        <img
          src={p.image}
          alt={p.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-white" />

        {/* Top controls */}
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-5 pt-12">
          <button
            onClick={onBack}
            aria-label="Go back"
            className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-md hover:bg-white active:scale-90 transition-all cursor-pointer"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 20 20"
              fill="none"
              stroke="#374151"
              strokeWidth="2.5"
            >
              <path d="M15 10H5M10 5l-5 5 5 5" />
            </svg>
          </button>
          <button
            onClick={() => onToggleFavorite(p.id)}
            aria-label={
              isFavorite ? "Remove from favorites" : "Add to favorites"
            }
            aria-pressed={isFavorite}
            className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-md hover:bg-white active:scale-90 transition-all cursor-pointer"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill={isFavorite ? "#EF4444" : "none"}
              stroke={isFavorite ? "#EF4444" : "#374151"}
              strokeWidth="2"
            >
              <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
            </svg>
          </button>
        </div>

        {/* Category pill on image */}
        <div className="absolute bottom-4 left-5">
          <span className="bg-purple-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
            {p.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="px-5 pt-4 space-y-5">
        {/* Name + Rating */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <h1
              className="text-2xl font-black leading-tight"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              {p.name}
            </h1>
            <div className="flex items-center gap-2 mt-1.5">
              <StarRating rating={p.rating} size={14} />
              <span className="text-sm font-bold text-gray-700">
                {p.rating}
              </span>
              <span className="text-sm text-gray-400">
                ({p.reviews} reviews)
              </span>
            </div>
          </div>
          <div className="text-right flex-shrink-0">
            <p className="text-2xl font-black text-purple-700">
              {formatNaira(p.price)}
            </p>
            <p className="text-xs text-gray-400 font-medium">per piece</p>
          </div>
        </div>

        {/* Stats row */}
        <div className="flex gap-3">
          {[
            { icon: "🔥", label: "Calories", val: `${p.calories} kcal` },
            { icon: "⚖️", label: "Weight", val: p.weight },
            { icon: "⏱️", label: "Ready in", val: "15 min" },
          ].map((s) => (
            <div
              key={s.label}
              className="flex-1 bg-purple-50 rounded-2xl p-3 text-center"
            >
              <p className="text-lg">{s.icon}</p>
              <p className="text-[10px] text-gray-400 font-medium mt-0.5">
                {s.label}
              </p>
              <p className="text-xs font-bold text-gray-700">{s.val}</p>
            </div>
          ))}
        </div>

        {/* Quantity */}
        <div className="flex items-center justify-between">
          <p className="font-bold text-gray-700 text-sm">Quantity</p>
          <QuantityStepper qty={qty} onChange={setQty} />
        </div>

        {/* Divider */}
        <div className="h-px bg-purple-50" />

        {/* Ingredients */}
        <div>
          <p
            className="font-black text-gray-800 text-base mb-4"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Ingredients Breakdown
          </p>
          <div className="flex justify-between items-start px-2">
            {PRODUCT_DETAIL.ingredients.map((ing) => (
              <IngredientRing
                key={ing.label}
                label={ing.label}
                pct={ing.pct}
                color={ing.color}
              />
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-purple-50" />

        {/* Description */}
        <div>
          <p
            className="font-black text-gray-800 text-base mb-2"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Description
          </p>
          <p
            className={`text-sm text-gray-500 leading-relaxed ${!expanded ? "line-clamp-3" : ""}`}
          >
            {p.description}
          </p>
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-purple-600 text-sm font-bold mt-1.5 hover:text-purple-800 transition-colors cursor-pointer"
          >
            {expanded ? "Show less ↑" : "Read more ↓"}
          </button>
        </div>

        {/* Bakery info */}
        <div className="bg-purple-50 rounded-2xl p-4 flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl overflow-hidden flex-shrink-0">
            <img
              src={BAKERIES[0].image}
              alt={BAKERIES[0].name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1">
            <p className="font-bold text-gray-800 text-sm">
              {BAKERIES[0].name}
            </p>
            <div className="flex items-center gap-1 mt-0.5">
              <StarRating rating={BAKERIES[0].rating} size={11} />
              <span className="text-xs text-gray-500">
                {BAKERIES[0].rating} · {BAKERIES[0].distance}
              </span>
            </div>
          </div>
          <button className="text-xs font-bold text-purple-600 hover:text-purple-800 transition-colors cursor-pointer">
            Visit →
          </button>
        </div>
      </div>

      {/* Sticky Add to Cart */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-lg bg-white/95 backdrop-blur-md border-t border-purple-50 px-5 py-4 z-50">
        <div className="flex items-center gap-3">
          <div className="flex-1">
            <p className="text-xs text-gray-400 font-medium">Total price</p>
            <p className="text-xl font-black text-purple-700">
              {formatNaira(p.price * qty)}
            </p>
          </div>
          <button
            onClick={handleAdd}
            aria-label={`Add ${qty} to cart`}
            className={`flex-1 py-4 rounded-2xl font-black text-base transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer
              ${
                added
                  ? "bg-green-500 text-white scale-95"
                  : "bg-purple-600 text-white hover:bg-purple-700 shadow-xl shadow-purple-200/70 active:scale-95"
              }`}
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            {added ? (
              <>✓ Added to Cart</>
            ) : (
              <>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2.5"
                >
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 01-8 0" />
                </svg>
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
