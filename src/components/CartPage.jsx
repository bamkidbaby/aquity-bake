import React from "react";
import StarRating from "./StarRating";

const formatNaira = (value) =>
  `₦${Number(value).toLocaleString("en-NG", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;

const CartPage = ({
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onCheckout,
  onBrowse,
  darkMode,
}) => {
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const deliveryFee = subtotal > 15000 ? 0 : 1200;
  const tax = subtotal * 0.08;
  const total = subtotal + deliveryFee + tax;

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
              My Cart
            </h1>
            <p
              className={`text-sm ${darkMode ? "text-slate-400" : "text-gray-500"}`}
            >
              {cartItems.length} items
            </p>
          </div>
          <button
            onClick={onClearCart}
            className="text-purple-600 text-sm font-bold hover:text-purple-800 transition-colors cursor-pointer"
          >
            Clear All
          </button>
        </div>
      </div>

      <div className="px-5 pt-5 space-y-4">
        {cartItems.length > 0 ? (
          <>
            <div className="space-y-3">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className={`rounded-2xl overflow-hidden ${darkMode ? "bg-slate-800 shadow-slate-900/40" : "bg-white shadow-purple-100/50"}`}
                >
                  <div className="flex">
                    <div className="w-20 h-20 flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>

                    <div className="flex-1 p-4">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex-1 min-w-0">
                          <p
                            className={`font-bold text-sm line-clamp-2 mb-1 ${darkMode ? "text-white" : "text-gray-800"}`}
                          >
                            {item.name}
                          </p>
                          <div className="flex items-center gap-1">
                            <StarRating rating={item.rating} size={10} />
                            <span
                              className={`text-xs ${darkMode ? "text-slate-300" : "text-gray-500"}`}
                            >
                              {item.rating}
                            </span>
                          </div>
                        </div>

                        <button
                          onClick={() => onRemoveItem(item.id)}
                          aria-label="Remove item"
                          className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center hover:bg-red-100 hover:text-red-600 active:scale-90 transition-all cursor-pointer"
                        >
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                          >
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                          </svg>
                        </button>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 bg-purple-50 rounded-2xl p-1">
                          <button
                            onClick={() =>
                              onUpdateQuantity(item.id, item.quantity - 1)
                            }
                            aria-label="Decrease quantity"
                            className="w-7 h-7 rounded-xl bg-white shadow-sm text-purple-700 font-bold text-sm flex items-center justify-center hover:bg-purple-100 active:scale-95 transition-all cursor-pointer"
                          >
                            −
                          </button>
                          <span className="w-6 text-center font-bold text-purple-800 text-sm select-none">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              onUpdateQuantity(item.id, item.quantity + 1)
                            }
                            aria-label="Increase quantity"
                            className="w-7 h-7 rounded-xl bg-purple-600 shadow-md text-white font-bold text-sm flex items-center justify-center hover:bg-purple-700 active:scale-95 transition-all cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                        <span className="text-purple-700 font-bold text-base">
                          {formatNaira(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div
              className={`rounded-2xl p-4 space-y-3 ${darkMode ? "bg-slate-800" : "bg-purple-50"}`}
            >
              <h3
                className={`font-bold text-base ${darkMode ? "text-white" : "text-gray-800"}`}
              >
                Order Summary
              </h3>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span
                    className={darkMode ? "text-slate-300" : "text-gray-600"}
                  >
                    Subtotal
                  </span>
                  <span className="font-medium">{formatNaira(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span
                    className={darkMode ? "text-slate-300" : "text-gray-600"}
                  >
                    Delivery Fee
                  </span>
                  <span className="font-medium">
                    {deliveryFee === 0 ? "Free" : formatNaira(deliveryFee)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span
                    className={darkMode ? "text-slate-300" : "text-gray-600"}
                  >
                    Tax
                  </span>
                  <span className="font-medium">{formatNaira(tax)}</span>
                </div>
                <div className="h-px bg-purple-200"></div>
                <div className="flex justify-between font-bold text-base">
                  <span className={darkMode ? "text-white" : "text-gray-800"}>
                    Total
                  </span>
                  <span className="text-purple-700">{formatNaira(total)}</span>
                </div>
              </div>
            </div>

            <button
              onClick={onCheckout}
              className="w-full bg-purple-600 text-white py-4 rounded-2xl font-black text-base shadow-xl shadow-purple-200/70 hover:bg-purple-700 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2.5"
              >
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 001.95-1.57L23 6H6" />
              </svg>
              Checkout
            </button>
          </>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🛒</div>
            <h2
              className={`text-xl font-bold mb-2 ${darkMode ? "text-white" : "text-gray-800"}`}
            >
              Your cart is empty
            </h2>
            <p
              className={`mb-6 ${darkMode ? "text-slate-400" : "text-gray-500"}`}
            >
              Add some delicious treats to get started!
            </p>
            <button
              onClick={onBrowse}
              className="bg-purple-600 text-white px-6 py-3 rounded-2xl font-bold hover:bg-purple-700 active:scale-95 transition-all cursor-pointer"
            >
              Start Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
