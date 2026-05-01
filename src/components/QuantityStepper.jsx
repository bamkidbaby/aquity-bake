import React from "react";

const QuantityStepper = ({ qty, onChange }) => (
  <div className="flex items-center gap-3 bg-purple-50 rounded-2xl p-1">
    <button
      onClick={() => onChange(Math.max(1, qty - 1))}
      aria-label="Decrease quantity"
      className="w-9 h-9 rounded-xl bg-white shadow-sm text-purple-700 font-bold text-lg flex items-center justify-center hover:bg-purple-100 active:scale-95 transition-all"
    >
      −
    </button>
    <span className="w-6 text-center font-bold text-purple-800 text-base select-none">
      {qty}
    </span>
    <button
      onClick={() => onChange(qty + 1)}
      aria-label="Increase quantity"
      className="w-9 h-9 rounded-xl bg-purple-600 shadow-md text-white font-bold text-lg flex items-center justify-center hover:bg-purple-700 active:scale-95 transition-all"
    >
      +
    </button>
  </div>
);

export default QuantityStepper;
