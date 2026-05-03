import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Database, BarChart3, Cpu, Wrench, Brain, Shield, Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";

const skillCategories = [
  {
    id: "programming",
    title: "Programming",
    icon: Code2,
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
    border: "hover:border-cyan-400/40",
    glow: "hover:shadow-[0_0_30px_rgba(34,211,238,0.12)]",
    skills: ["Python", "SQL", "JavaScript", "PHP"],
  },
  {
    id: "data-eng",
    title: "Data Engineering",
    icon: Cpu,
    color: "text-violet-400",
    bg: "bg-violet-400/10",
    border: "hover:border-violet-400/40",
    glow: "hover:shadow-[0_0_30px_rgba(167,139,250,0.12)]",
    skills: ["ETL Pipelines", "Data Modeling", "Data Warehousing", "Data Transformation"],
  },
  {
    id: "analytics",
    title: "Data Analytics",
    icon: BarChart3,
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    border: "hover:border-emerald-400/40",
    glow: "hover:shadow-[0_0_30px_rgba(52,211,153,0.12)]",
    skills: ["Power BI", "Excel", "Data Visualization", "KPI Dashboards"],
  },
  {
    id: "databases",
    title: "Databases",
    icon: Database,
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    border: "hover:border-blue-400/40",
    glow: "hover:shadow-[0_0_30px_rgba(96,165,250,0.12)]",
    skills: ["MySQL", "PostgreSQL", "Supabase"],
  },
  {
    id: "security",
    title: "Web & Security",
    icon: Shield,
    color: "text-rose-400",
    bg: "bg-rose-400/10",
    border: "hover:border-rose-400/40",
    glow: "hover:shadow-[0_0_30px_rgba(251,113,133,0.12)]",
    skills: ["HTML", "CSS", "Bootstrap", "Tailwind CSS", "Auth", "AES-256", "ChaCha20", "HMAC"],
  },
  {
    id: "concepts",
    title: "Core Concepts",
    icon: Brain,
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    border: "hover:border-amber-400/40",
    glow: "hover:shadow-[0_0_30px_rgba(251,191,36,0.12)]",
    skills: ["Real-Time Processing", "Data Validation", "Data Auditing", "Query Optimization"],
  },
  {
    id: "tools",
    title: "Tools",
    icon: Wrench,
    color: "text-pink-400",
    bg: "bg-pink-400/10",
    border: "hover:border-pink-400/40",
    glow: "hover:shadow-[0_0_30px_rgba(244,114,182,0.12)]",
    skills: ["Hex", "TallyPrime", "Git", "VS Code", "Figma"],
  },
];

const filterTabs = [
  { id: "all", label: "All" },
  { id: "programming", label: "Languages" },
  { id: "data-eng", label: "Data Eng" },
  { id: "analytics", label: "Analytics" },
  { id: "databases", label: "Databases" },
  { id: "security", label: "Security" },
  { id: "tools", label: "Tools" },
];

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCategories = useMemo(() => {
    let cats = skillCategories;
    if (activeFilter !== "all") cats = cats.filter((c) => c.id === activeFilter);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      cats = cats
        .map((cat) => ({
          ...cat,
          skills: cat.skills.filter((s) => s.toLowerCase().includes(q)),
        }))
        .filter((cat) => cat.skills.length > 0 || cat.title.toLowerCase().includes(q));
    }
    return cats;
  }, [activeFilter, searchQuery]);

  const totalSkills = skillCategories.reduce((a, c) => a + c.skills.length, 0);
  const matchedSkills = filteredCategories.reduce((a, c) => a + c.skills.length, 0);

  return (
    <section id="skills" className="py-8 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="space-y-12"
      >
        {/* Header */}
        <div className="space-y-4">
          <p className="section-label flex items-center gap-2">
            <span className="inline-block w-6 h-px bg-primary" />
            Technical Arsenal
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="text-4xl md:text-5xl font-bold font-heading">
              Skills &amp; <span className="gradient-text">Expertise</span>
            </h2>
            <p className="text-sm text-muted-foreground">
              {matchedSkills} / {totalSkills} skills
            </p>
          </div>
        </div>

        {/* Controls: search + filter */}
        <div className="space-y-4">
          {/* Search */}
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <Input
              placeholder="Search skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-9 h-10 bg-card border-border rounded-xl focus-visible:ring-primary"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2">
            {filterTabs.map((tab) => (
              <motion.button
                key={tab.id}
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveFilter(tab.id)}
                className={`relative px-4 py-1.5 text-sm font-medium rounded-full border transition-all duration-200 ${
                  activeFilter === tab.id
                    ? "bg-primary text-primary-foreground border-primary shadow-[0_0_15px_rgba(0,220,255,0.3)]"
                    : "bg-card border-border text-muted-foreground hover:text-foreground hover:border-border/80"
                }`}
              >
                {tab.label}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Cards grid */}
        <AnimatePresence mode="wait">
          {filteredCategories.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-16 text-muted-foreground"
            >
              <Search className="w-8 h-8 mx-auto mb-3 opacity-40" />
              <p>No skills found for "<span className="text-foreground">{searchQuery}</span>"</p>
              <button onClick={() => setSearchQuery("")} className="mt-2 text-primary text-sm hover:underline">
                Clear search
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={activeFilter + searchQuery}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
            >
              {filteredCategories.map((cat, index) => {
                const Icon = cat.icon;
                return (
                  <motion.div
                    key={cat.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.06 }}
                    whileHover={{ y: -5 }}
                    className={`group bg-card border border-border ${cat.border} ${cat.glow} rounded-2xl p-6 space-y-5 transition-all duration-300 cursor-default relative overflow-hidden`}
                  >
                    <div className={`absolute inset-0 ${cat.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                    <div className="relative z-10">
                      <div className={`w-10 h-10 ${cat.bg} rounded-xl flex items-center justify-center ${cat.color} mb-2 group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className={`text-xs font-bold uppercase tracking-wider ${cat.color}`}>{cat.title}</h3>
                    </div>
                    <div className="relative z-10 flex flex-wrap gap-2">
                      {cat.skills.map((skill) => {
                        const isMatch = searchQuery && skill.toLowerCase().includes(searchQuery.toLowerCase());
                        return (
                          <motion.span
                            key={skill}
                            layout
                            whileHover={{ scale: 1.06 }}
                            className={`px-2.5 py-1 text-xs font-medium rounded-lg border transition-all duration-200 ${
                              isMatch
                                ? "bg-primary/15 border-primary/40 text-primary"
                                : "bg-background/60 border-border text-foreground hover:border-current"
                            }`}
                          >
                            {skill}
                          </motion.span>
                        );
                      })}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
