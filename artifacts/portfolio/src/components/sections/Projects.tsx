import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, Linkedin, X, Lock, Bot, Trophy, Code, BookOpen, BarChart3, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const LINKEDIN_PROFILE = "https://www.linkedin.com/in/sahil-ladva/";

const categories = ["All", "Data", "AI/ML", "Web", "Security", "Analytics"];

const projects = [
  {
    title: "Crypto X",
    emoji: "🔐",
    icon: Lock,
    category: ["Web", "Security"],
    color: "from-rose-500/25 via-rose-500/8 to-transparent",
    accent: "text-rose-400",
    accentBg: "bg-rose-400",
    border: "hover:border-rose-500/40",
    glow: "hover:shadow-[0_0_40px_rgba(244,63,94,0.15)]",
    pill: "bg-rose-500/10 text-rose-400 border-rose-500/20",
    featured: true,
    description: "A secure encryption web application with strong authentication, integrity checks, and role-based access. Built with military-grade encryption standards for real-world data security.",
    highlights: ["Role-based dashboard & audit logging", "AES-256 + ChaCha20 hybrid encryption", "Time-limited file sharing with access tracking", "Email verification & tokenized access"],
    tags: ["PHP", "MySQL", "JavaScript", "Tailwind CSS", "AES-256", "ChaCha20", "HMAC"],
    linkedin: LINKEDIN_PROFILE,
    linkedinEmbed: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7337020852791566336?collapsed=1",
    year: "2024",
  },
  {
    title: "Multi-Agent Farming AI",
    emoji: "🌾",
    icon: Bot,
    category: ["AI/ML"],
    color: "from-emerald-500/25 via-emerald-500/8 to-transparent",
    accent: "text-emerald-400",
    accentBg: "bg-emerald-400",
    border: "hover:border-emerald-500/40",
    glow: "hover:shadow-[0_0_40px_rgba(52,211,153,0.15)]",
    pill: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    featured: true,
    description: "AI-powered farming recommendation system combining real-time data, market insights, and LLM-based advice to support sustainable farming decisions.",
    highlights: ["Farmer Data Agent + Market Agent", "LLM Advisor with context-aware advice", "Real-time data integration", "Sustainable impact focus"],
    tags: ["Python", "AI Agents", "LLMs", "Real-time Data"],
    linkedin: LINKEDIN_PROFILE,
    linkedinEmbed: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7317198397814259713",
    year: "2024",
  },
  {
    title: "Accenture Gen AI Hackathon",
    emoji: "🏆",
    icon: Trophy,
    category: ["AI/ML"],
    color: "from-amber-500/25 via-amber-500/8 to-transparent",
    accent: "text-amber-400",
    accentBg: "bg-amber-400",
    border: "hover:border-amber-500/40",
    glow: "hover:shadow-[0_0_40px_rgba(245,158,11,0.15)]",
    pill: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    featured: true,
    description: "A hackathon project built for Accenture's GenAI competition, showcasing rapid AI prototyping, data innovation, and professional problem-solving under pressure.",
    highlights: ["GenAI-powered solution", "Data and AI innovation track", "Rapid prototype delivery", "Professional competition context"],
    tags: ["GenAI", "Python", "Data Innovation", "AI/ML"],
    linkedin: LINKEDIN_PROFILE,
    linkedinEmbed: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7317198397814259713",
    year: "2024",
  },
  {
    title: "BookKart",
    emoji: "📚",
    icon: BookOpen,
    category: ["Web"],
    color: "from-blue-500/25 via-blue-500/8 to-transparent",
    accent: "text-blue-400",
    accentBg: "bg-blue-400",
    border: "hover:border-blue-500/40",
    glow: "hover:shadow-[0_0_40px_rgba(96,165,250,0.15)]",
    pill: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    featured: false,
    description: "A donation management system with live search, admin dashboard, pagination, and real-time inventory tracking for book donations.",
    highlights: ["Live search with AJAX filtering", "Admin dashboard with reports", "Donation inventory tracking", "Secure validation & pagination"],
    tags: ["PHP", "MySQL", "JavaScript", "Bootstrap", "AJAX"],
    linkedin: null,
    linkedinEmbed: null,
    year: "2023",
  },
  {
    title: "Sales Analytics Dashboard",
    emoji: "📊",
    icon: BarChart3,
    category: ["Data", "Analytics"],
    color: "from-violet-500/25 via-violet-500/8 to-transparent",
    accent: "text-violet-400",
    accentBg: "bg-violet-400",
    border: "hover:border-violet-500/40",
    glow: "hover:shadow-[0_0_40px_rgba(167,139,250,0.15)]",
    pill: "bg-violet-500/10 text-violet-400 border-violet-500/20",
    featured: false,
    description: "An interactive analytics dashboard for sales data, featuring automated reporting and business trend analysis using Python, Power BI, and Excel.",
    highlights: ["Interactive Power BI dashboards", "Automated weekly reporting", "Sales pattern analysis", "Business trend visualization"],
    tags: ["Python", "Power BI", "Excel", "Analytics"],
    linkedin: null,
    linkedinEmbed: null,
    year: "2024",
  },
  {
    title: "30 Days of Code",
    emoji: "💻",
    icon: Code,
    category: ["Web"],
    color: "from-cyan-500/25 via-cyan-500/8 to-transparent",
    accent: "text-cyan-400",
    accentBg: "bg-cyan-400",
    border: "hover:border-cyan-500/40",
    glow: "hover:shadow-[0_0_40px_rgba(34,211,238,0.15)]",
    pill: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    featured: false,
    description: "A discipline and growth milestone demonstrating 30 consecutive days of coding practice — consistency, problem-solving, and a continuous learning mindset.",
    highlights: ["30 consecutive days", "Algorithm & data structure practice", "Strong learning discipline", "Public accountability"],
    tags: ["Problem Solving", "Algorithms", "Python"],
    linkedin: LINKEDIN_PROFILE,
    linkedinEmbed: "https://www.linkedin.com/embed/feed/update/urn:li:share:7216111971463491584",
    year: "2023",
  },
];

type Project = typeof projects[0];

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const [tab, setTab] = useState<"details" | "post">("details");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-background/85 backdrop-blur-xl"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 16 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-lg bg-card border border-border rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top accent */}
        <div className={`h-1 w-full shrink-0 bg-gradient-to-r ${project.color.replace("/25", "/80").replace("/8", "/20")}`} />

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-muted/80 hover:bg-muted flex items-center justify-center transition-colors z-20"
          style={{ minHeight: "unset" }}
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header — always visible */}
        <div className="px-6 pt-5 pb-0 shrink-0">
          <div className="flex items-start gap-3 pr-10">
            <span className="text-3xl">{project.emoji}</span>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-0.5">
                <h3 className="text-lg font-bold font-heading text-foreground">{project.title}</h3>
                {project.featured && (
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${project.pill}`}>Featured</span>
                )}
              </div>
              <div className="flex flex-wrap gap-1.5 items-center">
                {project.category.map((c) => (
                  <span key={c} className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-md">{c}</span>
                ))}
                <span className="text-xs text-muted-foreground">{project.year}</span>
              </div>
            </div>
          </div>

          {/* Tabs — only show if there's a LinkedIn embed */}
          {project.linkedinEmbed && (
            <div className="flex gap-1 mt-4 p-1 bg-muted/50 rounded-xl">
              {(["details", "post"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`flex-1 py-1.5 text-xs font-semibold rounded-lg capitalize transition-all duration-200 ${
                    tab === t
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  style={{ minHeight: "unset" }}
                >
                  {t === "post" ? "LinkedIn Post" : "Details"}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto flex-1 overscroll-contain">
          <AnimatePresence mode="wait" initial={false}>
            {tab === "details" ? (
              <motion.div
                key="details"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
                className="px-6 py-5 space-y-5"
              >
                <p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p>

                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Key Highlights</p>
                  <ul className="space-y-2">
                    {project.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm">
                        <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${project.accentBg}`} />
                        <span className="text-foreground">{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2.5 py-1 text-xs font-medium rounded-lg bg-background border border-border text-muted-foreground">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3 pt-1">
                  {project.linkedin && (
                    <Button size="sm" className="flex-1 rounded-xl gap-2 text-sm" asChild>
                      <a href={project.linkedin} target="_blank" rel="noopener noreferrer">
                        <Linkedin className="w-3.5 h-3.5" />
                        {project.linkedinEmbed ? "LinkedIn Post" : "LinkedIn"}
                      </a>
                    </Button>
                  )}
                  <Button size="sm" variant="outline" className={`rounded-xl gap-2 text-sm hover:border-primary/40 ${project.linkedin ? "flex-1" : "w-full"}`} asChild>
                    <a href="https://github.com/sahilladva" target="_blank" rel="noopener noreferrer">
                      <Github className="w-3.5 h-3.5" />
                      GitHub
                    </a>
                  </Button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="post"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="px-6 py-4 space-y-3"
              >
                <div className="rounded-xl overflow-hidden border border-border bg-background flex items-center justify-center min-h-[200px]">
                  <iframe
                    src={project.linkedinEmbed!}
                    height="500"
                    width="100%"
                    frameBorder="0"
                    allowFullScreen
                    title={`${project.title} LinkedIn post`}
                    className="block w-full"
                    style={{ minHeight: 320 }}
                  />
                </div>
                <Button size="sm" variant="outline" className="w-full rounded-xl gap-2 text-sm hover:border-[#0A66C2]/40 hover:text-[#0A66C2]" asChild>
                  <a href={project.linkedin!} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-3.5 h-3.5" />
                    Open on LinkedIn
                  </a>
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter((p) => p.category.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section id="projects" className="scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="space-y-10 sm:space-y-12"
      >
        {/* Header */}
        <div className="space-y-3">
          <p className="section-label flex items-center gap-2">
            <span className="inline-block w-6 h-px bg-primary" />
            Projects
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end gap-2 justify-between">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading">
              Things I've <span className="gradient-text">Built</span>
            </h2>
            <p className="text-sm text-muted-foreground shrink-0">{filtered.length} projects</p>
          </div>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileTap={{ scale: 0.94 }}
              onClick={() => setActiveFilter(cat)}
              style={{ minHeight: "unset" }}
              className={`px-4 py-1.5 text-sm font-medium rounded-full border transition-all duration-200 ${
                activeFilter === cat
                  ? "bg-primary text-primary-foreground border-primary shadow-[0_0_15px_rgba(0,220,255,0.3)]"
                  : "bg-card border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* LinkedIn banner */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 sm:p-5 rounded-2xl bg-card border border-border bg-gradient-to-r from-[#0A66C2]/8 to-transparent"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#0A66C2]/15 border border-[#0A66C2]/25 flex items-center justify-center shrink-0">
              <Linkedin className="w-4 h-4 text-[#0A66C2]" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Featured on LinkedIn</p>
              <p className="text-xs text-muted-foreground">Crypto X, Farming AI &amp; 30 Days of Code — view live posts inside each card</p>
            </div>
          </div>
          <Button
            size="sm"
            variant="outline"
            className="sm:ml-auto rounded-xl gap-1.5 text-xs hover:border-[#0A66C2]/40 hover:text-[#0A66C2] shrink-0"
            style={{ minHeight: "unset" }}
            asChild
          >
            <a href={LINKEDIN_PROFILE} target="_blank" rel="noopener noreferrer">
              View Profile <ExternalLink className="w-3 h-3" />
            </a>
          </Button>
        </motion.div>

        {/* Cards grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
          >
            {filtered.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                whileHover={{ y: -5 }}
                onClick={() => setSelected(project)}
                className={`group flex flex-col h-full bg-card border border-border ${project.border} ${project.glow} rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer relative`}
              >
                <div className={`h-px w-full bg-gradient-to-r ${project.color.replace("/25", "/70").replace("/8", "/0")}`} />
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                <div className="relative z-10 p-5 sm:p-6 flex-1 flex flex-col gap-3 sm:gap-4">
                  <div className="flex items-start justify-between">
                    <span className="text-3xl">{project.emoji}</span>
                    <div className="flex flex-col items-end gap-1.5">
                      {project.featured && (
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${project.pill}`}>Featured</span>
                      )}
                      <span className="text-xs text-muted-foreground">{project.year}</span>
                    </div>
                  </div>

                  <div className="flex-1 space-y-1.5">
                    <h3 className="text-base sm:text-lg font-bold font-heading text-foreground">{project.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">{project.description}</p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="px-2 py-0.5 text-xs rounded-md bg-background/60 border border-border text-muted-foreground">
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className="px-2 py-0.5 text-xs rounded-md bg-background/60 border border-border text-muted-foreground">
                        +{project.tags.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                <div className="relative z-10 px-5 sm:px-6 pb-4 sm:pb-5 flex items-center gap-1.5 pt-3 border-t border-border/40">
                  <span className={`text-xs font-medium ${project.accent} flex items-center gap-1`}>
                    {project.linkedinEmbed ? "View post" : "View details"}{" "}
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </span>
                  {project.linkedin && <Linkedin className="w-3.5 h-3.5 text-[#0A66C2] ml-auto" />}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
