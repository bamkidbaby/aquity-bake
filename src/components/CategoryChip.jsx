import React from "react";

const CategoryChip = ({ label, emoji, active, onClick }) => (
  <button
    onClick={onClick}
    aria-pressed={active}
    className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-200 select-none
      ${
        active
          ? "bg-purple-600 text-white shadow-lg shadow-purple-200 scale-105"
          : "bg-white text-gray-600 hover:bg-purple-50 hover:text-purple-700 border border-purple-100"
      }`}
  >
    <span>{emoji}</span>
    {label}
  </button>
);

export default CategoryChip;
