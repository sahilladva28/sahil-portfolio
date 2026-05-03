import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, Linkedin, X, Lock, Bot, Trophy, Code, BookOpen, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Crypto X",
    emoji: "🔐",
    icon: Lock,
    color: "from-rose-500/30 via-rose-500/10 to-transparent",
    accent: "text-rose-400",
    border: "hover:border-rose-500/40",
    glow: "hover:shadow-[0_0_40px_rgba(244,63,94,0.15)]",
    pill: "bg-rose-500/10 text-rose-400 border-rose-500/20",
    featured: true,
    description: "A secure encryption web application with strong authentication, integrity checks, and role-based access. Built with military-grade encryption standards for real-world data security.",
    highlights: ["Role-based dashboard & audit logging", "AES-256 + ChaCha20 hybrid encryption", "Time-limited file sharing with access tracking", "Email verification & tokenized access"],
    tags: ["PHP", "MySQL", "JavaScript", "Tailwind CSS", "AES-256", "ChaCha20", "HMAC"],
    linkedin: "https://linkedin.com/in/sahilladva",
  },
  {
    title: "Multi-Agent Farming AI",
    emoji: "🌾",
    icon: Bot,
    color: "from-emerald-500/30 via-emerald-500/10 to-transparent",
    accent: "text-emerald-400",
    border: "hover:border-emerald-500/40",
    glow: "hover:shadow-[0_0_40px_rgba(52,211,153,0.15)]",
    pill: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    featured: true,
    description: "AI-powered farming recommendation system combining real-time data, market insights, and LLM-based advice to support sustainable farming decisions.",
    highlights: ["Farmer Data Agent + Market Agent", "LLM Advisor Agent with context-aware advice", "Real-time data integration", "Sustainable impact focus"],
    tags: ["Python", "AI Agents", "LLMs", "Real-time Data", "Agriculture AI"],
  },
  {
    title: "Accenture Gen AI Hackathon",
    emoji: "🏆",
    icon: Trophy,
    color: "from-amber-500/30 via-amber-500/10 to-transparent",
    accent: "text-amber-400",
    border: "hover:border-amber-500/40",
    glow: "hover:shadow-[0_0_40px_rgba(245,158,11,0.15)]",
    pill: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    featured: true,
    description: "A hackathon project built for Accenture's GenAI competition, showcasing rapid AI prototyping, data innovation, and professional problem-solving under competition pressure.",
    highlights: ["GenAI-powered solution", "Data and AI innovation track", "Rapid prototype delivery", "Professional competition context"],
    tags: ["GenAI", "Python", "Data Innovation", "AI/ML"],
    linkedin: "https://linkedin.com/in/sahilladva",
  },
  {
    title: "BookKart",
    emoji: "📚",
    icon: BookOpen,
    color: "from-blue-500/30 via-blue-500/10 to-transparent",
    accent: "text-blue-400",
    border: "hover:border-blue-500/40",
    glow: "hover:shadow-[0_0_40px_rgba(96,165,250,0.15)]",
    pill: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    featured: false,
    description: "A donation management system with live search, admin dashboard, pagination, and real-time inventory tracking for book donations.",
    highlights: ["Live search with AJAX filtering", "Admin dashboard with reports", "Donation inventory tracking", "Secure validation & pagination"],
    tags: ["PHP", "MySQL", "JavaScript", "Bootstrap", "AJAX"],
  },
  {
    title: "Sales Analytics Dashboard",
    emoji: "📊",
    icon: BarChart3,
    color: "from-violet-500/30 via-violet-500/10 to-transparent",
    accent: "text-violet-400",
    border: "hover:border-violet-500/40",
    glow: "hover:shadow-[0_0_40px_rgba(167,139,250,0.15)]",
    pill: "bg-violet-500/10 text-violet-400 border-violet-500/20",
    featured: false,
    description: "An interactive analytics dashboard for sales data, featuring automated reporting and business trend analysis built with Python, Power BI, and Excel.",
    highlights: ["Interactive Power BI dashboards", "Automated weekly reporting", "Sales pattern analysis", "Business trend visualization"],
    tags: ["Python", "Power BI", "Excel", "Data Analytics"],
  },
  {
    title: "30 Days of Code",
    emoji: "💻",
    icon: Code,
    color: "from-cyan-500/30 via-cyan-500/10 to-transparent",
    accent: "text-cyan-400",
    border: "hover:border-cyan-500/40",
    glow: "hover:shadow-[0_0_40px_rgba(34,211,238,0.15)]",
    pill: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    featured: false,
    description: "A discipline and growth milestone showcasing 30 consecutive days of coding practice — demonstrating consistency, problem-solving, and continuous learning mindset.",
    highlights: ["30 consecutive days", "Algorithm & data structure practice", "Strong learning discipline", "Public accountability"],
    tags: ["Problem Solving", "Algorithms", "Consistency", "Python"],
  },
];

function ProjectModal({ project, onClose }: { project: typeof projects[0]; onClose: () => void }) {
  const Icon = project.icon;
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-lg"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 20 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-xl bg-card border border-border rounded-3xl p-8 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* BG gradient */}
        <div className={`absolute inset-0 bg-gradient-to-br ${project.color} pointer-events-none`} />

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-muted/80 flex items-center justify-center hover:bg-muted transition-colors z-10"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="relative z-10 space-y-6">
          <div className="flex items-start gap-4">
            <div className={`w-14 h-14 rounded-2xl bg-background/60 border border-border flex items-center justify-center ${project.accent} text-2xl`}>
              {project.emoji}
            </div>
            <div>
              <h3 className="text-2xl font-bold font-heading text-foreground">{project.title}</h3>
              {project.featured && (
                <span className={`inline-block mt-1 text-xs font-semibold px-2.5 py-0.5 rounded-full border ${project.pill}`}>
                  Featured Project
                </span>
              )}
            </div>
          </div>

          <p className="text-muted-foreground leading-relaxed">{project.description}</p>

          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Key Highlights</p>
            <ul className="space-y-2">
              {project.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2 text-sm text-foreground">
                  <span className={`mt-1 w-1.5 h-1.5 rounded-full shrink-0 ${project.accent.replace('text-', 'bg-')}`} />
                  {h}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="px-2.5 py-1 text-xs font-medium rounded-lg bg-background/60 border border-border text-foreground">
                {tag}
              </span>
            ))}
          </div>

          <div className="flex gap-3 pt-2">
            {project.linkedin && (
              <Button size="sm" className="flex-1 rounded-xl gap-2" asChild>
                <a href={project.linkedin} target="_blank" rel="noopener noreferrer">
                  <Linkedin className="w-4 h-4" />
                  LinkedIn Post
                </a>
              </Button>
            )}
            <Button size="sm" variant="outline" className="flex-1 rounded-xl gap-2 hover:border-primary/40" asChild>
              <a href="https://github.com/sahilladva" target="_blank" rel="noopener noreferrer">
                <Github className="w-4 h-4" />
                GitHub
              </a>
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  return (
    <section id="projects" className="py-8 scroll-mt-24">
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
            Projects
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 justify-between">
            <h2 className="text-4xl md:text-5xl font-bold font-heading">
              Things I've <span className="gradient-text">Built</span>
            </h2>
            <p className="text-sm text-muted-foreground">Click any card to explore</p>
          </div>
        </div>

        {/* Featured LinkedIn banner */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-5 rounded-2xl bg-card border border-border bg-gradient-to-r from-primary/8 to-transparent"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#0A66C2]/15 border border-[#0A66C2]/25 flex items-center justify-center">
              <Linkedin className="w-4 h-4 text-[#0A66C2]" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Featured on LinkedIn</p>
              <p className="text-xs text-muted-foreground">Crypto X &amp; Accenture Gen AI Hackathon are publicly showcased</p>
            </div>
          </div>
          <Button size="sm" variant="outline" className="sm:ml-auto rounded-xl gap-1.5 text-xs hover:border-[#0A66C2]/40 hover:text-[#0A66C2]" asChild>
            <a href="https://linkedin.com/in/sahilladva" target="_blank" rel="noopener noreferrer">
              View Profile
              <ExternalLink className="w-3 h-3" />
            </a>
          </Button>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
                onClick={() => setSelectedProject(project)}
                className={`group flex flex-col h-full bg-card border border-border ${project.border} ${project.glow} rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer relative`}
              >
                {/* Card gradient top accent */}
                <div className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r ${project.color.replace('/30', '/60').replace('/10', '/0')}`} />

                {/* Background on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-400`} />

                <div className="relative z-10 p-6 flex-1 flex flex-col gap-4">
                  {/* Icon row */}
                  <div className="flex items-start justify-between">
                    <div className={`w-12 h-12 rounded-xl bg-background/60 border border-border flex items-center justify-center text-2xl`}>
                      {project.emoji}
                    </div>
                    {project.featured && (
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${project.pill}`}>
                        Featured
                      </span>
                    )}
                  </div>

                  <div className="flex-1">
                    <h3 className={`text-lg font-bold font-heading text-foreground group-hover:${project.accent} transition-colors mb-2`}>
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span key={tag} className="px-2 py-0.5 text-xs font-medium rounded-md bg-background/60 border border-border text-muted-foreground">
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="px-2 py-0.5 text-xs font-medium rounded-md bg-background/60 border border-border text-muted-foreground">
                        +{project.tags.length - 4}
                      </span>
                    )}
                  </div>
                </div>

                {/* Card footer */}
                <div className="relative z-10 px-6 pb-5 flex items-center gap-2 pt-4 border-t border-border/50">
                  <span className={`text-xs font-medium ${project.accent} group-hover:translate-x-0.5 transition-transform`}>
                    View details
                  </span>
                  <ExternalLink className={`w-3 h-3 ${project.accent} group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform`} />
                  {project.linkedin && (
                    <div className="ml-auto w-6 h-6 rounded-full bg-[#0A66C2]/10 flex items-center justify-center">
                      <Linkedin className="w-3 h-3 text-[#0A66C2]" />
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
