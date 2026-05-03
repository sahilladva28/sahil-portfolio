import { motion } from "framer-motion";
import { Briefcase, Calendar, TrendingUp, Clock, ShieldCheck, BarChart2, Database, LineChart } from "lucide-react";

const achievements = [
  {
    icon: BarChart2,
    text: "Built real-time dashboards using Supabase, TallyPrime, and Hex to monitor live financial and operational data.",
    highlight: "Real-Time Dashboards",
    color: "text-cyan-400",
  },
  {
    icon: TrendingUp,
    text: "Developed price validation and anomaly detection system — identified discrepancies worth ₹5,00,000+ enabling revenue recovery.",
    highlight: "₹5,00,000+ recovered",
    color: "text-emerald-400",
  },
  {
    icon: Clock,
    text: "Designed real-time warehouse tracking system (rack-level product movement) — reduced backend processing by 30–60 minutes daily.",
    highlight: "30–60 min saved daily",
    color: "text-violet-400",
  },
  {
    icon: Database,
    text: "Created overdue payment dashboard (30/60/90-day client buckets) — improved collection efficiency significantly.",
    highlight: "Payment Tracking",
    color: "text-blue-400",
  },
  {
    icon: ShieldCheck,
    text: "Conducted large-scale data audit and reconciliation — identified missing and inconsistent records, improving data accuracy.",
    highlight: "Data Integrity",
    color: "text-amber-400",
  },
  {
    icon: LineChart,
    text: "Built sales performance dashboards to analyze reward-based strategies and measure business impact.",
    highlight: "Sales Analytics",
    color: "text-rose-400",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-8 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="space-y-14"
      >
        {/* Header */}
        <div className="space-y-4">
          <p className="section-label flex items-center gap-2">
            <span className="inline-block w-6 h-px bg-primary" />
            Experience
          </p>
          <h2 className="text-4xl md:text-5xl font-bold font-heading">
            Where I've <span className="gradient-text">Made Impact</span>
          </h2>
        </div>

        {/* Experience card */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-primary/30 to-transparent" />

          <div className="pl-16">
            {/* Timeline dot */}
            <div className="absolute left-0 top-2 flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 border-2 border-primary text-primary shadow-[0_0_20px_rgba(0,220,255,0.3)]">
              <Briefcase className="w-5 h-5" />
            </div>

            {/* Role header */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-8"
            >
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-semibold">
                  <Calendar className="w-3 h-3" />
                  Jan 2026 – Present
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-glow" />
                  Currently Active
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold font-heading text-foreground">Data Analyst</h3>
              <p className="text-lg text-primary font-semibold mt-1">Real-Time Data Systems</p>
              <p className="text-muted-foreground mt-0.5">Genoa Sales LLP · Mumbai, India</p>
            </motion.div>

            {/* Achievements grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {achievements.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: i * 0.08 }}
                    whileHover={{ y: -3 }}
                    className="group bg-card border border-border hover:border-primary/30 rounded-xl p-5 space-y-3 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,220,255,0.08)] relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative z-10">
                      <div className="flex items-center gap-2.5 mb-2">
                        <div className={`w-8 h-8 rounded-lg bg-background border border-border flex items-center justify-center ${item.color}`}>
                          <Icon className="w-4 h-4" />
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
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-6 flex flex-wrap gap-2"
            >
              <span className="section-label mr-2 self-center">Tech Stack:</span>
              {["Supabase", "TallyPrime", "Hex", "SQL", "Python", "Power BI", "Excel"].map(tech => (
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
