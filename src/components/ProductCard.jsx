import React from "react";
import StarRating from "./StarRating";

const formatNaira = (value) =>
  `₦${Number(value).toLocaleString("en-NG", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;

const ProductCard = ({ item, onClick }) => (
  <button
    onClick={onClick}
    className="group flex-shrink-0 w-44 bg-white rounded-3xl shadow-lg shadow-purple-100/60 overflow-hidden text-left hover:shadow-xl hover:shadow-purple-200/70 hover:-translate-y-1 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-purple-400 cursor-pointer"
    aria-label={`View ${item.name}`}
  >
    <div className="relative h-36 overflow-hidden">
      <img
        src={item.image}
        alt={item.name}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        loading="lazy"
      />
      <span className="absolute top-2.5 left-2.5 bg-purple-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow">
        {item.tag}
      </span>
      <span className="absolute top-2.5 right-2.5 bg-white/90 backdrop-blur-sm text-[10px] font-semibold text-gray-600 px-2 py-1 rounded-full">
        {item.calories} kcal
      </span>
    </div>
    <div className="p-3">
      <p className="font-bold text-gray-800 text-sm leading-snug line-clamp-2 mb-1.5">
        {item.name}
      </p>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          <StarRating rating={item.rating} size={11} />
          <span className="text-[10px] text-gray-400 font-medium">
            {item.rating}
          </span>
        </div>
        <span className="text-purple-700 font-bold text-sm">
          {formatNaira(item.price)}
        </span>
      </div>
    </div>
  </button>
);

export default ProductCard;
