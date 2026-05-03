import { motion } from "framer-motion";
import { Code2, Database, BarChart3, Cpu, Wrench, Brain, Shield } from "lucide-react";

const skillCategories = [
  {
    title: "Programming",
    icon: Code2,
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
    border: "hover:border-cyan-400/40",
    glow: "hover:shadow-[0_0_30px_rgba(34,211,238,0.12)]",
    skills: ["Python", "SQL", "JavaScript", "PHP"],
  },
  {
    title: "Data Engineering",
    icon: Cpu,
    color: "text-violet-400",
    bg: "bg-violet-400/10",
    border: "hover:border-violet-400/40",
    glow: "hover:shadow-[0_0_30px_rgba(167,139,250,0.12)]",
    skills: ["ETL Pipelines", "Data Modeling", "Data Warehousing", "Data Transformation"],
  },
  {
    title: "Data Analytics",
    icon: BarChart3,
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    border: "hover:border-emerald-400/40",
    glow: "hover:shadow-[0_0_30px_rgba(52,211,153,0.12)]",
    skills: ["Power BI", "Excel", "Data Visualization", "KPI Dashboards"],
  },
  {
    title: "Databases",
    icon: Database,
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    border: "hover:border-blue-400/40",
    glow: "hover:shadow-[0_0_30px_rgba(96,165,250,0.12)]",
    skills: ["MySQL", "PostgreSQL", "Supabase"],
  },
  {
    title: "Web & Security",
    icon: Shield,
    color: "text-rose-400",
    bg: "bg-rose-400/10",
    border: "hover:border-rose-400/40",
    glow: "hover:shadow-[0_0_30px_rgba(251,113,133,0.12)]",
    skills: ["HTML", "CSS", "Bootstrap", "Tailwind CSS", "Auth", "AES-256", "ChaCha20", "HMAC"],
  },
  {
    title: "Core Concepts",
    icon: Brain,
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    border: "hover:border-amber-400/40",
    glow: "hover:shadow-[0_0_30px_rgba(251,191,36,0.12)]",
    skills: ["Real-Time Processing", "Data Validation", "Data Auditing", "Query Optimization"],
  },
  {
    title: "Tools",
    icon: Wrench,
    color: "text-pink-400",
    bg: "bg-pink-400/10",
    border: "hover:border-pink-400/40",
    glow: "hover:shadow-[0_0_30px_rgba(244,114,182,0.12)]",
    skills: ["Hex", "TallyPrime", "Git", "VS Code", "Figma"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-8 scroll-mt-24">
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
            Technical Arsenal
          </p>
          <h2 className="text-4xl md:text-5xl font-bold font-heading">
            Skills &amp; <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            A comprehensive toolkit spanning data architecture, analytics, and secure software development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {skillCategories.map((cat, index) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -5 }}
                className={`group bg-card border border-border ${cat.border} ${cat.glow} rounded-2xl p-6 space-y-5 transition-all duration-300 cursor-default relative overflow-hidden`}
              >
                {/* Background gradient on hover */}
                <div className={`absolute inset-0 ${cat.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                <div className="relative z-10">
                  <div className={`w-10 h-10 ${cat.bg} rounded-xl flex items-center justify-center ${cat.color} mb-1 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className={`text-sm font-bold font-heading uppercase tracking-wider ${cat.color}`}>{cat.title}</h3>
                </div>

                <div className="relative z-10 flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ scale: 1.05 }}
                      className="px-2.5 py-1 text-xs font-medium rounded-lg bg-background/60 border border-border text-foreground hover:border-current transition-colors duration-200"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
