import React, { useState, useEffect } from "react";
import Sparkles from "./Sparkles";

const OnboardingPage = ({ onEnter }) => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
  }, []);

  return (
    <div
      className="relative min-h-screen h-screen flex flex-col overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, #4C1D95 0%, #6D28D9 40%, #A78BFA 80%, #F5F0FF 100%)",
      }}
    >
      <Sparkles />

      {/* Logo */}
      <div
        className={`pt-16 px-8 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}
      >
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-xl">
            🧁
          </div>
          <span
            className="text-white font-black text-xl tracking-tight"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Aquity<span className="text-yellow-300">Bake</span>
          </span>
        </div>
      </div>

      {/* Hero image */}
      <div
        className={`relative flex-1 flex items-center justify-center px-6 py-8 transition-all duration-700 delay-200 ${visible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
      >
        <div className="relative">
          <div className="absolute inset-0 bg-purple-400/30 blur-3xl rounded-full scale-110" />
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white/30 shadow-2xl shadow-purple-900/40">
            <img
              src="https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=600&q=90"
              alt="Beautiful cupcakes"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Floating badges */}
          <div className="absolute -top-3 -right-4 bg-white rounded-2xl shadow-lg px-3 py-1.5 flex items-center gap-1.5 animate-float">
            <span className="text-base">⭐</span>
            <div>
              <p className="text-[10px] font-bold text-gray-800">Top Rated</p>
              <p className="text-[9px] text-gray-500">4.9 / 5.0</p>
            </div>
          </div>
          <div className="absolute -bottom-3 -left-6 bg-white rounded-2xl shadow-lg px-3 py-1.5 flex items-center gap-1.5 animate-float-delayed">
            <span className="text-base">🎉</span>
            <div>
              <p className="text-[10px] font-bold text-gray-800">Fresh Daily</p>
              <p className="text-[9px] text-gray-500">Baked with love</p>
            </div>
          </div>
        </div>
      </div>

      {/* Text + CTA */}
      <div
        className={`px-8 pb-16 space-y-5 transition-all duration-700 delay-400 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      >
        <div>
          <h1
            className="text-4xl md:text-5xl font-black text-white leading-tight mb-3"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            Every Bite a<br />
            <span className="text-yellow-300">Little Magic</span> ✨
          </h1>
          <p className="text-purple-200 text-base leading-relaxed font-medium">
            Discover artisan treats from the finest local bakeries, delivered
            fresh to your door.
          </p>
        </div>

        {/* Indicators */}
        <div className="flex gap-2">
          <span className="w-6 h-2 bg-white rounded-full" />
          <span className="w-2 h-2 bg-white/40 rounded-full" />
          <span className="w-2 h-2 bg-white/40 rounded-full" />
        </div>

        <button
          onClick={onEnter}
          className="w-full bg-white text-purple-700 font-black text-lg py-4 rounded-2xl shadow-xl shadow-purple-900/30 hover:bg-yellow-50 hover:shadow-2xl active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          Let's Explore
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path d="M4 10h12M10 4l6 6-6 6" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default OnboardingPage;
