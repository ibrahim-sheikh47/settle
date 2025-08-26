"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";

const OrbitCard = ({ children, className }) => {
  return (
    <div className={`relative ${className} rounded-xl`}>
      {/* Glow Background */}
      <div className="absolute inset-0 z-0 flex items-center justify-center rounded-xl bg-background">
        <div className="absolute h-full w-full animate-orbit-glow rounded-xl">
          <div className="h-full w-full rounded-xl bg-transparent shadow-[0_0_30px_10px_rgba(255,255,255,0.3)]" />
        </div>
      </div>

      {/* Card Content */}
      <div className="relative z-10 rounded-xl bg-background p-6">
        {children}
      </div>

      {/* Glow Animation */}
      <style jsx>{`
        @keyframes orbit-glow {
          0% {
            transform: scale(1);
            box-shadow: 0 0 30px 10px rgba(255, 255, 255, 0.3);
          }
          50% {
            transform: scale(1.05);
            box-shadow: 0 0 40px 20px rgba(255, 255, 255, 0.15);
          }
          100% {
            transform: scale(1);
            box-shadow: 0 0 30px 10px rgba(255, 255, 255, 0.3);
          }
        }
        .animate-orbit-glow {
          animation: orbit-glow 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default OrbitCard;
