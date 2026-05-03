import { motion } from "framer-motion";
import { Database, Code2, LineChart, Zap } from "lucide-react";

const cards = [
  {
    icon: Database,
    title: "Data Engineering",
    desc: "Architecting ETL pipelines, real-time data systems, and reliable data infrastructure at scale.",
    color: "from-cyan-500/20 to-blue-500/10",
    border: "hover:border-cyan-500/40",
    glow: "group-hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]",
  },
  {
    icon: LineChart,
    title: "Analytics & BI",
    desc: "Turning complex datasets into Power BI dashboards, KPI trackers, and actionable insights.",
    color: "from-violet-500/20 to-purple-500/10",
    border: "hover:border-violet-500/40",
    glow: "group-hover:shadow-[0_0_30px_rgba(139,92,246,0.15)]",
  },
  {
    icon: Code2,
    title: "Full-Stack & Security",
    desc: "Building secure web applications with AES-256, role-based access, and modern encryption.",
    color: "from-emerald-500/20 to-green-500/10",
    border: "hover:border-emerald-500/40",
    glow: "group-hover:shadow-[0_0_30px_rgba(52,211,153,0.15)]",
  },
  {
    icon: Zap,
    title: "Real-Time Systems",
    desc: "Designing live financial dashboards and warehouse tracking systems with sub-minute latency.",
    color: "from-amber-500/20 to-orange-500/10",
    border: "hover:border-amber-500/40",
    glow: "group-hover:shadow-[0_0_30px_rgba(245,158,11,0.15)]",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function About() {
  return (
    <section id="about" className="py-8 scroll-mt-24">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="space-y-16"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="space-y-4">
          <p className="section-label flex items-center gap-2">
            <span className="inline-block w-6 h-px bg-primary" />
            About Me
          </p>
          <h2 className="text-4xl md:text-5xl font-bold font-heading leading-tight">
            Data systems architect,<br />
            <span className="gradient-text">analyst, and builder.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Bio text */}
          <motion.div variants={itemVariants} className="lg:col-span-6 space-y-5">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm a <span className="text-foreground font-semibold">Data Engineer and Data Analyst</span> with deep expertise in SQL, Python, ETL pipelines, real-time dashboards, data modeling, warehousing, validation, auditing, and performance optimization.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              My software engineering background shapes how I approach data — I don't just write queries. I build <span className="text-foreground font-medium">robust, scalable systems</span> that organizations can depend on.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Whether it's identifying revenue-saving discrepancies, automating hours of manual work, or securing sensitive financial data — I build things that are <span className="text-foreground font-medium">practical, efficient, and visually impressive</span>.
            </p>

            {/* Quick stats strip */}
            <div className="flex flex-wrap gap-6 pt-4 border-t border-border">
              {[
                { val: "3+", label: "Years building" },
                { val: "6+", label: "Projects shipped" },
                { val: "8.34", label: "CGPA" },
              ].map(({ val, label }) => (
                <div key={label} className="space-y-1">
                  <p className="text-2xl font-bold font-heading gradient-text">{val}</p>
                  <p className="text-xs text-muted-foreground font-medium">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Capability cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cards.map((card, i) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  variants={itemVariants}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ y: -4 }}
                  className={`group bg-card border border-border ${card.border} rounded-2xl p-6 space-y-3 transition-all duration-300 cursor-default ${card.glow} relative overflow-hidden`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                  <div className="relative z-10">
                    <div className="w-11 h-11 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-semibold text-foreground font-heading">{card.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{card.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
