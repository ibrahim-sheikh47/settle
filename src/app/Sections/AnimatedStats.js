import { useState, useEffect, useRef } from "react";

const AnimatedCounter = ({
  target,
  suffix = "",
  duration = 3000,
  isPercentage = false,
}) => {
  const [current, setCurrent] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const counterRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    const startTime = Date.now();
    const startValue = 0;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Use easeOutQuart easing for smooth animation
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      const value = startValue + (target - startValue) * easeProgress;

      setCurrent(Math.round(value));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, target, duration]);

  const formatNumber = (num) => {
    if (isPercentage) return `${num}%`;
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}m`;
    if (num >= 1000) return `${(num / 1000).toFixed(0)}k`;
    return num.toString();
  };

  return (
    <span ref={counterRef} className="tabular-nums">
      {formatNumber(current)}
      {suffix}
    </span>
  );
};

export default function AnimatedStats() {
  const stats = [
    {
      value: 3000000,
      suffix: "+",
      label: "Ad impressions\nmanaged",
      isPercentage: false,
    },
    {
      value: 27,
      suffix: "+",
      label: "Successful\nprojects launched",
      isPercentage: false,
    },
    {
      value: 98,
      label: "Client\nsatisfaction rate",
      isPercentage: true,
    },
    {
      value: 50000,
      suffix: "+",
      label: "Monthly visitors\ndriven through SEO",
      isPercentage: false,
    },
  ];

  return (
    <div className="mt-30">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, index) => (
          <div key={index} className="text-left">
            <div className="text-2xl lg:text-3xl font-bold text-[#090909] mb-3">
              <AnimatedCounter
                target={stat.value}
                suffix={stat.suffix}
                isPercentage={stat.isPercentage}
              />
            </div>
            <p className="text-[#737373] text-sm lg:text-base  whitespace-pre-line">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
