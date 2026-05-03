import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

const skillCategories = [
  {
    title: "Programming",
    skills: ["Python", "SQL", "JavaScript", "PHP"],
  },
  {
    title: "Data Engineering",
    skills: ["ETL Pipelines", "Data Modeling", "Data Warehousing", "Data Transformation"],
  },
  {
    title: "Data Analytics",
    skills: ["Power BI", "Excel", "Data Visualization", "KPI Dashboards"],
  },
  {
    title: "Databases",
    skills: ["MySQL", "PostgreSQL", "Supabase"],
  },
  {
    title: "Web & Security",
    skills: ["HTML", "CSS", "Bootstrap", "Tailwind CSS", "Authentication", "AES-256", "ChaCha20", "HMAC"],
  },
  {
    title: "Core Concepts",
    skills: ["Real-Time Data Processing", "Data Validation", "Data Auditing", "Query Optimization"],
  },
  {
    title: "Tools",
    skills: ["Hex", "TallyPrime", "Git", "VS Code", "Figma"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 scroll-mt-20">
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
            Technical Arsenal
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            A comprehensive toolkit spanning data architecture, analytics, and secure software development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-card border border-border rounded-2xl p-6 hover:border-primary/50 transition-colors"
            >
              <h3 className="text-lg font-semibold font-heading mb-4 text-foreground">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <Badge 
                    key={skill} 
                    variant="outline" 
                    className="bg-background/50 hover:bg-primary/10 hover:text-primary transition-colors"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
