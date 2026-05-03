import { motion } from "framer-motion";
import { Briefcase, Calendar, TrendingUp, Clock, ShieldCheck, BarChart2, Database, LineChart } from "lucide-react";

const achievements = [
  {
    icon: BarChart2,
    text: "Built real-time dashboards using Supabase, TallyPrime, and Hex to monitor live financial and operational data.",
    highlight: "Real-Time Dashboards",
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
  },
  {
    icon: TrendingUp,
    text: "Developed price validation and anomaly detection system — identified discrepancies worth ₹5,00,000+ enabling revenue recovery.",
    highlight: "₹5,00,000+ recovered",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
  },
  {
    icon: Clock,
    text: "Designed real-time warehouse tracking system (rack-level product movement) — reduced backend processing by 30–60 minutes daily.",
    highlight: "30–60 min saved daily",
    color: "text-violet-400",
    bg: "bg-violet-400/10",
  },
  {
    icon: Database,
    text: "Created overdue payment dashboard (30/60/90-day client buckets) — improved collection efficiency significantly.",
    highlight: "Payment Tracking",
    color: "text-blue-400",
    bg: "bg-blue-400/10",
  },
  {
    icon: ShieldCheck,
    text: "Conducted large-scale data audit and reconciliation — identified missing and inconsistent records, improving data accuracy.",
    highlight: "Data Integrity",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
  },
  {
    icon: LineChart,
    text: "Built sales performance dashboards to analyze reward-based strategies and measure business impact.",
    highlight: "Sales Analytics",
    color: "text-rose-400",
    bg: "bg-rose-400/10",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="space-y-10 sm:space-y-14"
      >
        {/* Header */}
        <div className="space-y-3">
          <p className="section-label flex items-center gap-2">
            <span className="inline-block w-6 h-px bg-primary" />
            Experience
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading">
            Where I've <span className="gradient-text">Made Impact</span>
          </h2>
        </div>

        {/* Experience card — mobile: stacked, desktop: timeline */}
        <div className="relative">
          {/* Timeline line — hidden on very small screens */}
          <div className="hidden sm:block absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-primary/30 to-transparent" />

          <div className="sm:pl-14">
            {/* Timeline dot */}
            <div className="hidden sm:flex absolute left-0 top-1 items-center justify-center w-10 h-10 rounded-full bg-primary/10 border-2 border-primary text-primary shadow-[0_0_20px_rgba(0,220,255,0.25)]">
              <Briefcase className="w-4 h-4" />
            </div>

            {/* Role header — mobile gets the briefcase inline */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-6 sm:mb-8"
            >
              {/* Mobile icon */}
              <div className="flex sm:hidden items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 border-2 border-primary text-primary flex items-center justify-center shadow-[0_0_16px_rgba(0,220,255,0.2)]">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div className="h-px flex-1 bg-gradient-to-r from-primary/40 to-transparent" />
              </div>

              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-semibold">
                  <Calendar className="w-3 h-3" />
                  Jan 2026 – Present
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-glow" />
                  Currently Active
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold font-heading text-foreground">Data Analyst</h3>
              <p className="text-base sm:text-lg text-primary font-semibold mt-0.5">Real-Time Data Systems</p>
              <p className="text-muted-foreground text-sm mt-0.5">Genoa Sales LLP · Mumbai, India</p>
            </motion.div>

            {/* Achievements grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {achievements.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: i * 0.07 }}
                    whileHover={{ y: -3 }}
                    className="group bg-card border border-border hover:border-primary/30 rounded-xl p-4 sm:p-5 space-y-2.5 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,220,255,0.08)] relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative z-10">
                      <div className="flex items-center gap-2 mb-1.5">
                        <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg ${item.bg} flex items-center justify-center ${item.color} shrink-0`}>
                          <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        </div>
                        <span className={`text-xs font-bold uppercase tracking-wider ${item.color}`}>{item.highlight}</span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Tech stack */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-5 flex flex-wrap gap-2 items-center"
            >
              <span className="section-label">Stack:</span>
              {["Supabase", "TallyPrime", "Hex", "SQL", "Python", "Power BI", "Excel"].map((tech) => (
                <span key={tech} className="px-3 py-1 text-xs font-medium rounded-full bg-secondary border border-border text-foreground">
                  {tech}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
