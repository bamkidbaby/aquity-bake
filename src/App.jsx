import "./App.css";
import { useMemo, useState, useEffect } from "react";
import { FaMoon, FaSun } from "react-icons/fa";
import AuthPage from "./components/AuthPage";
import OnboardingPage from "./components/OnboardingPage";
import HomePage from "./components/HomePage";
import ProductDetailPage from "./components/ProductDetailPage";
import SearchPage from "./components/SearchPage";
import FavoritesPage from "./components/FavoritesPage";
import CartPage from "./components/CartPage";
import ProfilePage from "./components/ProfilePage";
import BottomNav from "./components/BottomNav";

const WHATSAPP_NUMBER = "2347041078074";

// Initialize demo users in localStorage
const initializeDemoUsers = () => {
  const existingUsers = localStorage.getItem("users");
  if (!existingUsers) {
    const demoUsers = [
      {
        id: 1,
        name: "Demo User",
        email: "demo@aquity.com",
        password: "demo123",
        joinDate: "January 2024",
        avatar:
          "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&q=80",
        orders: 5,
        orderHistory: [
          {
            id: "ORD001",
            date: "2026-04-28",
            items: ["Lavender Dream Cupcake", "Velvet Berry Donut"],
            total: 7750,
            status: "Delivered",
          },
          {
            id: "ORD002",
            date: "2026-04-20",
            items: ["Matcha Swirl Cake"],
            total: 6500,
            status: "Delivered",
          },
          {
            id: "ORD003",
            date: "2026-04-15",
            items: ["Rose Petal Macaron", "Honey Almond Croissant"],
            total: 7750,
            status: "Delivered",
          },
        ],
      },
    ];
    localStorage.setItem("users", JSON.stringify(demoUsers));
  }
};

export default function App() {
  useEffect(() => {
    initializeDemoUsers();
  }, []);

  const [authUser, setAuthUser] = useState(null);
  const [page, setPage] = useState("auth");
  const [navTab, setNavTab] = useState("home");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [favorites, setFavorites] = useState(new Set([1, 3]));
  const [cartItems, setCartItems] = useState([]);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  // Load user session on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("currentUser");
    if (savedUser) {
      try {
        setAuthUser(JSON.parse(savedUser));
        setPage("onboarding");
      } catch (e) {
        console.error("Failed to load user session:", e);
        localStorage.removeItem("currentUser");
      }
    }
  }, []);

  // Persist dark mode to localStorage
  useEffect(() => {
    localStorage.setItem("darkMode", darkMode.toString());
  }, [darkMode]);

  const handleLogin = (user) => {
    setAuthUser(user);
    setPage("onboarding");
  };

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setAuthUser(null);
    setPage("auth");
    setNavTab("home");
    setFavorites(new Set([1, 3]));
    setCartItems([]);
  };

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  );

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setPage("detail");
  };

  const handleToggleFavorite = (id) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const handleAddToCart = (product, qty) => {
    const item = product || selectedProduct;
    if (!item) return;

    setCartItems((prev) => {
      const existing = prev.find((entry) => entry.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.id === item.id
            ? { ...entry, quantity: entry.quantity + qty }
            : entry,
        );
      }
      return [...prev, { ...item, quantity: qty }];
    });

    const message = `*AquityBake Order*%0A${qty} x ${item.name} - ₦${item.price.toLocaleString("en-NG")}%0A%0ATotal: ₦${(
      item.price * qty
    ).toLocaleString(
      "en-NG",
    )}%0A%0APlease confirm availability and delivery details.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
  };

  const handleUpdateCartQuantity = (id, qty) => {
    setCartItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: qty } : item))
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveCartItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      window.alert("Your cart is empty. Add something sweet first.");
      return;
    }

    const lines = cartItems.map(
      (item) =>
        `${item.quantity} x ${item.name} - ₦${(
          item.price * item.quantity
        ).toLocaleString("en-NG")}`,
    );
    const total = cartItems
      .reduce((sum, item) => sum + item.price * item.quantity, 0)
      .toLocaleString("en-NG");
    const message = `*AquityBake Order*%0A${lines.join("%0A")}%0A%0ATotal: ₦${total}%0A%0APlease confirm my order and delivery info.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
  };

  const handleThemeToggle = () => setDarkMode((prev) => !prev);

  const renderPage = () => {
    if (!authUser) {
      return <AuthPage onLogin={handleLogin} />;
    }

    if (page === "onboarding") {
      return <OnboardingPage onEnter={() => setPage("home")} />;
    }

    if (page === "detail") {
      return (
        <ProductDetailPage
          product={selectedProduct}
          onBack={() => {
            setPage("home");
            setNavTab("home");
          }}
          onAddToCart={handleAddToCart}
          isFavorite={favorites.has(selectedProduct?.id)}
          onToggleFavorite={handleToggleFavorite}
          darkMode={darkMode}
        />
      );
    }

    switch (navTab) {
      case "home":
        return (
          <HomePage
            onProductClick={handleProductClick}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            darkMode={darkMode}
          />
        );
      case "search":
        return <SearchPage darkMode={darkMode} />;
      case "favorites":
        return (
          <FavoritesPage
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onBrowse={() => {
              setNavTab("home");
              setPage("home");
            }}
            darkMode={darkMode}
          />
        );
      case "cart":
        return (
          <CartPage
            cartItems={cartItems}
            onUpdateQuantity={handleUpdateCartQuantity}
            onRemoveItem={handleRemoveCartItem}
            onClearCart={handleClearCart}
            onCheckout={handleCheckout}
            onBrowse={() => {
              setNavTab("home");
              setPage("home");
            }}
            darkMode={darkMode}
          />
        );
      case "profile":
        return (
          <ProfilePage
            user={authUser}
            onLogout={handleLogout}
            darkMode={darkMode}
          />
        );
      default:
        return (
          <HomePage
            onProductClick={handleProductClick}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            darkMode={darkMode}
          />
        );
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Quicksand:wght@500;600;700;800&family=DM+Sans:wght@400;500;600&display=swap');

        * { box-sizing: border-box; }
        body { margin: 0; font-family: 'DM Sans', sans-serif; scroll-behavior: smooth; background-color: ${darkMode ? "#020617" : "#f3f4f6"}; color: ${darkMode ? "#e2e8f0" : "#0f172a"}; }

        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }

        @keyframes sparkle {
          0%, 100% { opacity: 0.2; transform: scale(0.8); }
          50% { opacity: 0.8; transform: scale(1.4); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-float-delayed { animation: float-delayed 3s ease-in-out infinite 1.5s; }
        .line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
        .line-clamp-3 { display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
      `}</style>

      <div
        className={`min-h-screen flex justify-center ${darkMode ? "bg-slate-950" : "bg-gray-100"}`}
      >
        <div
          className={`relative w-full max-w-lg min-h-screen overflow-hidden shadow-2xl ${darkMode ? "bg-slate-950 text-slate-100" : "bg-white text-slate-900"}`}
        >
          {renderPage()}

          {authUser && page !== "onboarding" && (
            <button
              onClick={handleThemeToggle}
              aria-label="Toggle dark mode"
              className="absolute top-4 right-4 z-50 rounded-2xl border border-white/20 bg-white/90 p-2 text-slate-900 shadow-lg shadow-slate-900/10 hover:bg-white active:scale-95 transition-all"
            >
              {darkMode ? (
                <FaSun size={16} color="#7C3AED" />
              ) : (
                <FaMoon size={16} color="#6D28D9" />
              )}
            </button>
          )}

          {authUser && page !== "onboarding" && page !== "detail" && (
            <BottomNav
              active={navTab}
              setActive={setNavTab}
              cartCount={cartCount}
              darkMode={darkMode}
            />
          )}
        </div>
      </div>
    </>
  );
}
