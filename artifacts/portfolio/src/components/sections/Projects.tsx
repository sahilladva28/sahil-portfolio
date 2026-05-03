import { motion } from "framer-motion";
import { ExternalLink, Github, Linkedin, Code } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Crypto X",
    description: "Secure encryption web application with role-based dashboards, time-limited file sharing, audit logging, email verification, and tokenized access.",
    tags: ["PHP", "MySQL", "JavaScript", "Tailwind", "AES-256", "ChaCha20", "HMAC"],
    featured: true,
    link: "#",
    github: "#"
  },
  {
    title: "Multi-Agent Farming Recommendation System",
    description: "AI-powered farming advisor utilizing multiple agents (Farmer Data, Market, Recommendation, LLM Advisor) for real-time context-aware decisions with a focus on sustainable impact.",
    tags: ["Python", "AI Agents", "LLMs", "Data Processing"],
    featured: false,
    link: "#",
    github: "#"
  },
  {
    title: "Accenture Gen AI Hackathon",
    description: "Data and AI innovation project solving complex problems under competition constraints. Showcased ability to prototype and deliver AI solutions quickly.",
    tags: ["GenAI", "Python", "Data Innovation"],
    featured: true,
    link: "#",
    github: "#"
  },
  {
    title: "BookKart",
    description: "Donation management system featuring live search, comprehensive admin dashboard, pagination, and real-time donation inventory tracking.",
    tags: ["PHP", "MySQL", "JS", "Bootstrap", "AJAX"],
    featured: false,
    link: "#",
    github: "#"
  },
  {
    title: "Sales Data Analysis Dashboard",
    description: "Interactive analytics dashboards with automated reporting and sales trend analysis for business intelligence practice.",
    tags: ["Python", "Power BI", "Excel", "Analytics"],
    featured: false,
    link: "#",
    github: "#"
  },
  {
    title: "30 Days of Code Challenge",
    description: "A consistency and growth milestone demonstrating discipline and a continuous learning mindset in software engineering.",
    tags: ["Problem Solving", "Algorithms", "Consistency"],
    featured: false,
    link: "#",
    github: "#"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="space-y-12"
      >
        <div>
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4 flex items-center gap-4">
            <span className="w-8 h-1 bg-primary rounded-full"></span>
            Featured Projects
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            A selection of data systems, secure applications, and analytical dashboards I've built.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group flex flex-col h-full bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/50 hover:shadow-[0_0_30px_rgba(var(--primary),0.1)] transition-all duration-300"
            >
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Code className="w-5 h-5" />
                  </div>
                  {project.featured && (
                    <Badge variant="default" className="bg-primary text-primary-foreground">
                      Featured
                    </Badge>
                  )}
                </div>
                
                <h3 className="text-xl font-bold font-heading mb-3 text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground text-sm mb-6 flex-1">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs font-mono text-muted-foreground bg-muted px-2 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="p-6 pt-0 mt-auto flex items-center gap-4">
                <Button variant="outline" size="sm" className="flex-1 border-border hover:bg-primary/10 hover:text-primary hover:border-primary/30">
                  <Github className="w-4 h-4 mr-2" />
                  Code
                </Button>
                <Button variant="outline" size="sm" className="flex-1 border-border hover:bg-primary/10 hover:text-primary hover:border-primary/30">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
