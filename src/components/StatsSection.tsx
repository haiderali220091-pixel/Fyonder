import React, { useState, useEffect } from "react";
import { STATISTICS_DATA } from "../data";

export default function StatsSection() {
  const [counts, setCounts] = useState<Record<string, number>>({
    deals: 0,
    clients: 0,
    experience: 0,
    satisfaction: 0
  });

  useEffect(() => {
    // Smooth increment counter simulation
    const duration = 2000; // 2 seconds total animation time
    const frameRate = 1000 / 60; // 60 FPS
    const totalFrames = duration / frameRate;
    
    let frame = 0;
    const timer = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      
      // Easing function outQuad
      const easedProgress = progress * (2 - progress);

      const nextCounts = STATISTICS_DATA.reduce((acc, stat) => {
        const targetValue = stat.numericValue;
        const currentCount = Math.round(targetValue * easedProgress);
        acc[stat.id] = currentCount > targetValue ? targetValue : currentCount;
        return acc;
      }, {} as Record<string, number>);

      setCounts(nextCounts);

      if (frame >= totalFrames) {
        clearInterval(timer);
        // Ensure final counts match targets exactly
        const finalCounts = STATISTICS_DATA.reduce((acc, stat) => {
          acc[stat.id] = stat.numericValue;
          return acc;
        }, {} as Record<string, number>);
        setCounts(finalCounts);
      }
    }, frameRate);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 bg-brand-deep text-white relative overflow-hidden">
      {/* Visual map outline grid in background */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_0.75px,transparent_0.75px)] [background-size:20px_20px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {STATISTICS_DATA.map((stat) => {
            const currentValue = counts[stat.id];
            return (
              <div key={stat.id} className="text-center group">
                <div className="flex justify-center items-baseline mb-3">
                  <span className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-brand-light tracking-tight tabular-nums">
                    {currentValue}
                  </span>
                  <span className="font-display font-bold text-2xl sm:text-3xl text-brand-light ml-0.5 select-none">
                    {stat.suffix}
                  </span>
                </div>
                <h4 className="font-display font-bold text-sm sm:text-base text-gray-100 tracking-wide mb-2">
                  {stat.label}
                </h4>
                <p className="text-xs text-gray-400 max-w-xs mx-auto leading-relaxed">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
