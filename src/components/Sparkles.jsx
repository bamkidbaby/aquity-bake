import React from "react";

const Sparkles = () => (
  <svg
    className="absolute inset-0 w-full h-full pointer-events-none opacity-30"
    aria-hidden="true"
  >
    {[
      { cx: "12%", cy: "18%", r: 2.5, delay: 0 },
      { cx: "85%", cy: "12%", r: 1.8, delay: 0.4 },
      { cx: "70%", cy: "75%", r: 3, delay: 0.8 },
      { cx: "25%", cy: "85%", r: 2, delay: 1.2 },
      { cx: "55%", cy: "30%", r: 1.5, delay: 0.6 },
      { cx: "90%", cy: "55%", r: 2.2, delay: 1.0 },
      { cx: "40%", cy: "65%", r: 1.3, delay: 0.2 },
    ].map((s, i) => (
      <circle
        key={i}
        cx={s.cx}
        cy={s.cy}
        r={s.r}
        fill="#C4B5FD"
        style={{
          animation: `sparkle 3s ease-in-out infinite`,
          animationDelay: `${s.delay}s`,
        }}
      />
    ))}
  </svg>
);

export default Sparkles;
