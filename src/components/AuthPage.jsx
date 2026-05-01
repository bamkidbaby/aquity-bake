import React, { useState } from "react";

const AuthPage = ({ onLogin }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    name: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError("");
  };

  const validateForm = () => {
    if (!formData.email || !formData.password) {
      setError("Email and password are required");
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError("Please enter a valid email");
      return false;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return false;
    }

    if (isSignUp) {
      if (!formData.name) {
        setError("Name is required");
        return false;
      }
      if (formData.password !== formData.confirmPassword) {
        setError("Passwords do not match");
        return false;
      }
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      try {
        if (isSignUp) {
          const users = JSON.parse(localStorage.getItem("users") || "[]");
          const existingUser = users.find((u) => u.email === formData.email);

          if (existingUser) {
            setError("Email already registered");
            setLoading(false);
            return;
          }

          const newUser = {
            id: Date.now(),
            name: formData.name,
            email: formData.email,
            password: formData.password,
            joinDate: new Date().toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            }),
            avatar:
              "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&q=80",
            orders: 0,
            orderHistory: [],
          };

          users.push(newUser);
          localStorage.setItem("users", JSON.stringify(users));
          localStorage.setItem(
            "currentUser",
            JSON.stringify({
              id: newUser.id,
              name: newUser.name,
              email: newUser.email,
              joinDate: newUser.joinDate,
              avatar: newUser.avatar,
              orders: newUser.orders,
              orderHistory: newUser.orderHistory,
            }),
          );

          onLogin({
            id: newUser.id,
            name: newUser.name,
            email: newUser.email,
            joinDate: newUser.joinDate,
            avatar: newUser.avatar,
            orders: newUser.orders,
            orderHistory: newUser.orderHistory,
          });
        } else {
          // Login
          const users = JSON.parse(localStorage.getItem("users") || "[]");
          const user = users.find(
            (u) =>
              u.email === formData.email && u.password === formData.password,
          );

          if (!user) {
            setError("Invalid email or password");
            setLoading(false);
            return;
          }

          localStorage.setItem(
            "currentUser",
            JSON.stringify({
              id: user.id,
              name: user.name,
              email: user.email,
              joinDate: user.joinDate,
              avatar: user.avatar,
              orders: user.orders,
              orderHistory: user.orderHistory || [],
            }),
          );

          onLogin({
            id: user.id,
            name: user.name,
            email: user.email,
            joinDate: user.joinDate,
            avatar: user.avatar,
            orders: user.orders,
            orderHistory: user.orderHistory || [],
          });
        }
      } catch (err) {
        setError("An error occurred. Please try again.");
      } finally {
        setLoading(false);
      }
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-purple-900 flex items-center justify-center px-5">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">🧁</div>
          <h1 className="text-3xl font-black text-white">AquityBake</h1>
          <p className="text-purple-200 mt-2">
            {isSignUp ? "Create your account" : "Welcome back"}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignUp && (
            <div>
              <label className="block text-purple-100 text-sm font-semibold mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="John Doe"
                className="w-full px-4 py-3 rounded-2xl bg-white/20 text-white placeholder-purple-300 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
              />
            </div>
          )}

          <div>
            <label className="block text-purple-100 text-sm font-semibold mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="your@email.com"
              className="w-full px-4 py-3 rounded-2xl bg-white/20 text-white placeholder-purple-300 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
            />
          </div>

          <div>
            <label className="block text-purple-100 text-sm font-semibold mb-2">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="••••••"
              className="w-full px-4 py-3 rounded-2xl bg-white/20 text-white placeholder-purple-300 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
            />
          </div>

          {isSignUp && (
            <div>
              <label className="block text-purple-100 text-sm font-semibold mb-2">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                placeholder="••••••"
                className="w-full px-4 py-3 rounded-2xl bg-white/20 text-white placeholder-purple-300 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
              />
            </div>
          )}

          {error && (
            <div className="bg-red-500/20 border border-red-400/50 text-red-200 px-4 py-3 rounded-2xl text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-white text-purple-700 py-4 rounded-2xl font-black text-lg shadow-xl shadow-purple-900/30 hover:bg-purple-50 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading && (
              <svg
                className="animate-spin h-5 w-5"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
            )}
            {isSignUp ? "Create Account" : "Sign In"}
          </button>
        </form>

        {/* Toggle */}
        <div className="mt-6 text-center">
          <p className="text-purple-200 text-sm">
            {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
            <button
              onClick={() => {
                setIsSignUp(!isSignUp);
                setError("");
                setFormData({
                  email: "",
                  password: "",
                  confirmPassword: "",
                  name: "",
                });
              }}
              className="text-white font-bold hover:underline transition-all"
            >
              {isSignUp ? "Sign In" : "Sign Up"}
            </button>
          </p>
        </div>

        {/* Demo Hint */}
        <div className="mt-8 bg-white/10 border border-white/20 rounded-2xl p-4">
          <p className="text-white text-xs font-semibold mb-2">
            Demo Credentials:
          </p>
          <p className="text-purple-200 text-xs">Email: demo@aquity.com</p>
          <p className="text-purple-200 text-xs">Password: demo123</p>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
