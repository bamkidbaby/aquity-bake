import React, { useState } from "react";

const ProfilePage = ({ user, onLogout, darkMode }) => {
  const [showOrderDetails, setShowOrderDetails] = useState(null);

  const menuItems = [
    {
      icon: "📦",
      title: "My Orders",
      subtitle: "View order history",
      action: () => setShowOrderDetails(0),
    },
    {
      icon: "❤️",
      title: "Favorites",
      subtitle: "Saved items",
      action: () => console.log("Favorites"),
    },
    {
      icon: "📍",
      title: "Addresses",
      subtitle: "Manage delivery addresses",
      action: () => console.log("Addresses"),
    },
    {
      icon: "💳",
      title: "Payment Methods",
      subtitle: "Manage cards & payment",
      action: () => console.log("Payment"),
    },
    {
      icon: "🔔",
      title: "Notifications",
      subtitle: "App & email preferences",
      action: () => console.log("Notifications"),
    },
    {
      icon: "🎁",
      title: "Promotions",
      subtitle: "Coupons & discounts",
      action: () => console.log("Promotions"),
    },
    {
      icon: "❓",
      title: "Help & Support",
      subtitle: "Get help or contact us",
      action: () => console.log("Help"),
    },
    {
      icon: "📄",
      title: "Terms & Privacy",
      subtitle: "Legal information",
      action: () => console.log("Terms"),
    },
  ];

  return (
    <div
      className={`min-h-screen pb-24 ${darkMode ? "bg-slate-950 text-slate-100" : "bg-white text-slate-900"}`}
    >
      {/* Profile Header */}
      <div className="bg-gradient-to-br from-purple-600 to-purple-800 px-5 py-8">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl overflow-hidden bg-amber-50 border-2 border-white/20"></div>
          <div className="flex-1">
            <h1 className="text-white font-bold text-xl">{user.name}</h1>
            <p className="text-purple-200 text-sm">{user.email}</p>
            <p className="text-purple-200 text-xs mt-1">
              Member since {user.joinDate}
            </p>
          </div>
          <button className="text-white hover:text-purple-200 transition-colors">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className={`px-5 py-4 ${darkMode ? "bg-slate-900" : ""}`}>
        <div className="flex gap-4">
          <div
            className={`flex-1 rounded-2xl p-4 text-center ${
              darkMode ? "bg-slate-800" : "bg-purple-50"
            }`}
          >
            <p className="text-2xl font-bold text-purple-700">
              {user.orders || 0}
            </p>
            <p
              className={`text-xs font-medium ${
                darkMode ? "text-slate-400" : "text-gray-500"
              }`}
            >
              Orders
            </p>
          </div>
          <div
            className={`flex-1 rounded-2xl p-4 text-center ${
              darkMode ? "bg-slate-800" : "bg-purple-50"
            }`}
          >
            <p className="text-2xl font-bold text-purple-700">8</p>
            <p
              className={`text-xs font-medium ${
                darkMode ? "text-slate-400" : "text-gray-500"
              }`}
            >
              Favorites
            </p>
          </div>
          <div
            className={`flex-1 rounded-2xl p-4 text-center ${
              darkMode ? "bg-slate-800" : "bg-purple-50"
            }`}
          >
            <p className="text-2xl font-bold text-purple-700">4.9</p>
            <p
              className={`text-xs font-medium ${
                darkMode ? "text-slate-400" : "text-gray-500"
              }`}
            >
              Rating
            </p>
          </div>
        </div>
      </div>

      {/* Order History Section */}
      {user.orderHistory && user.orderHistory.length > 0 && (
        <div className={`px-5 py-4 ${darkMode ? "bg-slate-900" : ""}`}>
          <h3
            className={`font-bold text-base mb-3 ${
              darkMode ? "text-white" : "text-gray-800"
            }`}
          >
            Recent Orders
          </h3>
          <div className="space-y-2">
            {user.orderHistory.map((order) => (
              <button
                key={order.id}
                onClick={() => setShowOrderDetails(order.id)}
                className={`w-full rounded-2xl p-4 flex items-center justify-between hover:bg-opacity-80 active:scale-98 transition-all text-left ${
                  darkMode
                    ? "bg-slate-800 hover:bg-slate-700"
                    : "bg-purple-50 hover:bg-purple-100"
                }`}
              >
                <div className="flex-1">
                  <p
                    className={`font-semibold text-sm ${
                      darkMode ? "text-white" : "text-gray-800"
                    }`}
                  >
                    {order.id}
                  </p>
                  <p
                    className={`text-xs ${
                      darkMode ? "text-slate-400" : "text-gray-500"
                    }`}
                  >
                    {order.date}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-purple-700 font-bold text-sm">
                    ₦{order.total.toLocaleString("en-NG")}
                  </p>
                  <span
                    className={`text-xs font-medium ${
                      order.status === "Delivered"
                        ? "text-green-600"
                        : "text-yellow-600"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Menu Items */}
      <div className={`px-5 space-y-2 py-4 ${darkMode ? "bg-slate-950" : ""}`}>
        {menuItems.map((item, index) => (
          <button
            key={index}
            onClick={item.action}
            className={`w-full rounded-2xl p-4 flex items-center gap-4 active:scale-98 transition-all text-left ${
              darkMode
                ? "bg-slate-800 hover:bg-slate-700"
                : "bg-white hover:bg-purple-50"
            }`}
          >
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${
                darkMode ? "bg-slate-700" : "bg-purple-100"
              }`}
            >
              {item.icon}
            </div>
            <div className="flex-1">
              <p
                className={`font-semibold text-sm ${
                  darkMode ? "text-white" : "text-gray-800"
                }`}
              >
                {item.title}
              </p>
              <p
                className={`text-xs ${
                  darkMode ? "text-slate-400" : "text-gray-500"
                }`}
              >
                {item.subtitle}
              </p>
            </div>
            <svg
              className={darkMode ? "text-slate-600" : "text-gray-400"}
              width="16"
              height="16"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M7 5l5 5-5 5" />
            </svg>
          </button>
        ))}
      </div>

      {/* Logout Button */}
      <div className="px-5 pt-6 pb-4">
        <button
          onClick={onLogout}
          className="w-full bg-red-50 text-red-600 py-4 rounded-2xl font-bold hover:bg-red-100 active:scale-95 transition-all cursor-pointer"
        >
          Sign Out
        </button>
      </div>

      {/* Version */}
      <div className="px-5 pt-4 text-center">
        <p
          className={`text-xs ${darkMode ? "text-slate-500" : "text-gray-400"}`}
        >
          AquityBake v1.0.0
        </p>
      </div>
    </div>
  );
};

export default ProfilePage;
