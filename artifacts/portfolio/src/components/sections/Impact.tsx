import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { TrendingUp, Clock, FolderKanban, Zap, Code2, Users } from "lucide-react";

interface StatCardProps {
  icon: React.ElementType;
  end: number;
  suffix?: string;
  prefix?: string;
  label: string;
  sublabel: string;
  color: string;
  bg: string;
  glow: string;
  duration?: number;
}

function StatCard({ icon: Icon, end, suffix = "", prefix = "", label, sublabel, color, bg, glow, duration = 2 }: StatCardProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  useEffect(() => {
    if (!isInView) return;
    let start: number;
    const step = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isInView, end, duration]);

  return (
    <div
      ref={ref}
      className={`group relative bg-card border border-border ${glow} rounded-2xl p-6 flex flex-col gap-3 transition-all duration-300 hover:-translate-y-2 overflow-hidden cursor-default`}
    >
      {/* BG glow */}
      <div className={`absolute inset-0 ${bg} opacity-0 group-hover:opacity-100 transition-opacity duration-400`} />

      <div className={`relative z-10 w-12 h-12 rounded-xl ${bg} border border-border flex items-center justify-center ${color} group-hover:scale-110 transition-transform duration-300`}>
        <Icon className="w-5 h-5" />
      </div>

      <div className="relative z-10">
        <div className={`text-4xl md:text-5xl font-bold font-heading ${color} leading-none`}>
          {prefix}{count.toLocaleString()}{suffix}
        </div>
        <div className="text-foreground font-semibold mt-2 text-sm">{label}</div>
        <div className="text-muted-foreground text-xs mt-0.5">{sublabel}</div>
      </div>

      {/* Animated border top */}
      <div className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r ${color.replace('text-', 'from-').replace('-400', '-500/60')} to-transparent`} />
    </div>
  );
}

const stats = [
  {
    icon: TrendingUp,
    prefix: "₹",
    end: 500000,
    suffix: "+",
    label: "Discrepancy Value Identified",
    sublabel: "Revenue recovered via anomaly detection",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    glow: "hover:shadow-[0_0_40px_rgba(52,211,153,0.15)] hover:border-emerald-400/30",
  },
  {
    icon: Clock,
    end: 60,
    suffix: " min",
    prefix: "≤",
    label: "Daily Processing Time Saved",
    sublabel: "Real-time warehouse tracking automation",
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
    glow: "hover:shadow-[0_0_40px_rgba(34,211,238,0.15)] hover:border-cyan-400/30",
  },
  {
    icon: FolderKanban,
    end: 6,
    suffix: "+",
    label: "Major Projects Delivered",
    sublabel: "Data systems, dashboards & web apps",
    color: "text-violet-400",
    bg: "bg-violet-400/10",
    glow: "hover:shadow-[0_0_40px_rgba(167,139,250,0.15)] hover:border-violet-400/30",
  },
  {
    icon: Users,
    end: 500,
    suffix: "+",
    label: "Concurrent Users Supported",
    sublabel: "Scalable app architecture",
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    glow: "hover:shadow-[0_0_40px_rgba(96,165,250,0.15)] hover:border-blue-400/30",
  },
  {
    icon: Zap,
    end: 95,
    suffix: "%+",
    label: "Performance Results",
    sublabel: "Optimization-first engineering approach",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    glow: "hover:shadow-[0_0_40px_rgba(245,158,11,0.15)] hover:border-amber-400/30",
  },
  {
    icon: Code2,
    end: 30,
    suffix: " Days",
    label: "of Code Completed",
    sublabel: "Consistency, discipline & daily practice",
    color: "text-rose-400",
    bg: "bg-rose-400/10",
    glow: "hover:shadow-[0_0_40px_rgba(251,113,133,0.15)] hover:border-rose-400/30",
  },
];

export default function Impact() {
  return (
    <section id="impact" className="py-8 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="space-y-14"
      >
        {/* Header */}
        <div className="space-y-4 text-center">
          <p className="section-label flex items-center justify-center gap-2">
            <span className="inline-block w-6 h-px bg-primary" />
            Impact
            <span className="inline-block w-6 h-px bg-primary" />
          </p>
          <h2 className="text-4xl md:text-5xl font-bold font-heading">
            Numbers that <span className="gradient-text">Speak</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Results driven by data engineering precision and analytical depth.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <StatCard {...stat} duration={2 + i * 0.2} />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
