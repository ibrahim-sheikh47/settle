"use client";

import MagicLoader from "@/components/lightswind/magic-loader"; // <-- adjust path if needed

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
      <MagicLoader
        size={200} // loader size (px)
        particleCount={2} // how many particles to spawn per frame
        speed={1.2} // animation speed
        hueRange={[180, 300]} // color range (HSL)
        className="drop-shadow-lg"
      />
    </div>
  );
}
