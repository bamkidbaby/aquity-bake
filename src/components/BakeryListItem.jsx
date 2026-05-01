import React from "react";
import StarRating from "./StarRating";

const BakeryListItem = ({ bakery, darkMode }) => (
  <div
    className={`flex items-center gap-4 rounded-2xl p-3.5 transition-all duration-200 cursor-pointer group ${
      darkMode
        ? "bg-slate-800 shadow-md shadow-slate-900/50 hover:shadow-lg hover:shadow-slate-900/60"
        : "bg-white shadow-md shadow-purple-100/50 hover:shadow-lg hover:shadow-purple-200/60"
    }`}
  >
    <div className="flex-shrink-0 w-16 h-16 rounded-2xl overflow-hidden">
      <img
        src={bakery.image}
        alt={bakery.name}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        loading="lazy"
      />
    </div>
    <div className="flex-1 min-w-0">
      <div className="flex items-start justify-between gap-2">
        <p
          className={`font-bold text-sm truncate ${
            darkMode ? "text-slate-100" : "text-gray-800"
          }`}
        >
          {bakery.name}
        </p>
        <div className="flex items-center gap-1 flex-shrink-0">
          <StarRating rating={bakery.rating} size={12} />
          <span
            className={`text-xs font-bold ${
              darkMode ? "text-slate-300" : "text-gray-700"
            }`}
          >
            {bakery.rating}
          </span>
          <span
            className={`text-xs ${
              darkMode ? "text-slate-500" : "text-gray-400"
            }`}
          >
            ({bakery.reviews})
          </span>
        </div>
      </div>
      <div className="flex flex-wrap gap-1 mt-1">
        {bakery.tags.map((t) => (
          <span
            key={t}
            className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
              darkMode
                ? "bg-slate-700 text-purple-300"
                : "bg-purple-50 text-purple-600"
            }`}
          >
            {t}
          </span>
        ))}
      </div>
      <div
        className={`flex items-center gap-3 mt-1.5 text-[11px] font-medium ${
          darkMode ? "text-slate-500" : "text-gray-400"
        }`}
      >
        <span className="flex items-center gap-0.5">
          <svg
            width="10"
            height="10"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M10 2a6 6 0 016 6c0 5-6 10-6 10S4 13 4 8a6 6 0 016-6z" />
            <circle cx="10" cy="8" r="2" />
          </svg>
          {bakery.distance}
        </span>
        <span className="flex items-center gap-0.5">
          <svg
            width="10"
            height="10"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="10" cy="10" r="8" />
            <path d="M10 6v4l3 2" />
          </svg>
          {bakery.openTime}
        </span>
      </div>
    </div>
    <svg
      className={`flex-shrink-0 transition-colors ${
        darkMode
          ? "text-slate-600 group-hover:text-slate-400"
          : "text-purple-300 group-hover:text-purple-500"
      }`}
      width="16"
      height="16"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M7 5l5 5-5 5" />
    </svg>
  </div>
);

export default BakeryListItem;
