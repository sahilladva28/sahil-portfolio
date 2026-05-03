import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

interface CounterProps {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  label: string;
}

function Counter({ end, suffix = "", prefix = "", duration = 2, label }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let startTimestamp: number;
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
        
        // Easing function
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        setCount(Math.floor(easeOutQuart * end));
        
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, end, duration]);

  return (
    <div ref={ref} className="flex flex-col items-center justify-center p-6 text-center bg-card border border-border rounded-2xl">
      <div className="text-4xl md:text-5xl font-bold font-heading text-primary mb-2">
        {prefix}{count}{suffix}
      </div>
      <div className="text-sm md:text-base text-muted-foreground font-medium uppercase tracking-wider">
        {label}
      </div>
    </div>
  );
}

export default function Impact() {
  return (
    <section className="py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="space-y-12"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4 inline-flex items-center gap-4">
            Quantifiable Impact
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Results driven by data engineering and analytical precision.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          <Counter prefix="₹" end={500} suffix=",000+" label="Discrepancy Identified" />
          <Counter end={30} suffix="-60 min" label="Saved Daily" />
          <Counter end={500} suffix="+" label="Concurrent Users" />
          <Counter end={3} suffix="+" label="Major Projects" />
          <Counter end={95} suffix="%+" label="Performance Results" />
          <Counter end={30} suffix=" Days" label="Of Code Completed" />
        </div>
      </motion.div>
    </section>
  );
}
