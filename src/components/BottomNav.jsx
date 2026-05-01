import React from "react";
import {
  FaHome,
  FaSearch,
  FaHeart,
  FaShoppingCart,
  FaUser,
} from "react-icons/fa";

const NAV_ITEMS = [
  {
    id: "home",
    label: "Home",
    icon: (active, darkMode) => (
      <FaHome
        size={22}
        color={
          active
            ? darkMode
              ? "#C4B5FD"
              : "#6D28D9"
            : darkMode
              ? "#94A3B8"
              : "#9CA3AF"
        }
      />
    ),
  },
  {
    id: "search",
    label: "Search",
    icon: (active, darkMode) => (
      <FaSearch
        size={22}
        color={
          active
            ? darkMode
              ? "#C4B5FD"
              : "#6D28D9"
            : darkMode
              ? "#94A3B8"
              : "#9CA3AF"
        }
      />
    ),
  },
  {
    id: "favorites",
    label: "Saved",
    icon: (active, darkMode) => (
      <FaHeart
        size={22}
        color={
          active
            ? darkMode
              ? "#F472B6"
              : "#6D28D9"
            : darkMode
              ? "#94A3B8"
              : "#9CA3AF"
        }
      />
    ),
  },
  {
    id: "cart",
    label: "Cart",
    icon: (active, darkMode) => (
      <FaShoppingCart
        size={22}
        color={
          active
            ? darkMode
              ? "#C4B5FD"
              : "#6D28D9"
            : darkMode
              ? "#94A3B8"
              : "#9CA3AF"
        }
      />
    ),
  },
  {
    id: "profile",
    label: "Profile",
    icon: (active, darkMode) => (
      <FaUser
        size={22}
        color={
          active
            ? darkMode
              ? "#C4B5FD"
              : "#6D28D9"
            : darkMode
              ? "#94A3B8"
              : "#9CA3AF"
        }
      />
    ),
  },
];

const BottomNav = ({ active, setActive, cartCount, darkMode }) => (
  <nav
    className={`fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-lg ${
      darkMode
        ? "bg-slate-900/95 border-slate-800 shadow-slate-950/40"
        : "bg-white/95 border-t border-purple-100 shadow-2xl shadow-purple-200/50"
    } backdrop-blur-md z-50`}
  >
    <ul className="flex justify-around items-center px-2 py-2">
      {NAV_ITEMS.map((item) => (
        <li key={item.id}>
          <button
            onClick={() => setActive(item.id)}
            aria-label={item.label}
            aria-current={active === item.id ? "page" : undefined}
            className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-2xl transition-all duration-200 relative ${
              darkMode ? "hover:bg-slate-800" : "hover:bg-purple-50"
            } active:scale-90`}
          >
            {item.icon(active === item.id, darkMode)}
            <span
              className={`text-[10px] font-semibold transition-colors ${
                active === item.id
                  ? darkMode
                    ? "text-slate-100"
                    : "text-purple-700"
                  : darkMode
                    ? "text-slate-400"
                    : "text-gray-400"
              }`}
            >
              {item.label}
            </span>
            {item.id === "cart" && cartCount > 0 && (
              <span className="absolute -top-0.5 right-1 bg-red-500 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
            {active === item.id && (
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-purple-600 rounded-full" />
            )}
          </button>
        </li>
      ))}
    </ul>
  </nav>
);

export default BottomNav;
