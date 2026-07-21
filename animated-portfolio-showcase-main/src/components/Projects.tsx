import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce app with cart, payments, and admin dashboard.",
    tags: ["React", "Node.js", "Stripe"],
    color: "from-primary/20 to-primary/5",
  },
  {
    title: "Task Management App",
    description: "Real-time collaborative task board with drag-and-drop functionality.",
    tags: ["TypeScript", "WebSocket", "PostgreSQL"],
    color: "from-primary/15 to-primary/5",
  },
  {
    title: "AI Chat Interface",
    description: "Conversational AI interface with streaming responses and markdown support.",
    tags: ["Next.js", "OpenAI", "Tailwind"],
    color: "from-primary/20 to-primary/5",
  },
  {
    title: "Analytics Dashboard",
    description: "Interactive data visualization dashboard with real-time charts and filters.",
    tags: ["React", "D3.js", "REST API"],
    color: "from-primary/15 to-primary/5",
  },
];

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-32">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="text-primary font-mono text-sm mb-3 tracking-wider">02 / Projects</p>
          <h2 className="text-3xl sm:text-5xl font-bold mb-12 text-foreground">
            Selected <span className="text-gradient">work</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 * i, duration: 0.6 }}
              className="group glass-card rounded-xl overflow-hidden hover:border-primary/30 transition-all duration-300"
            >
              {/* Gradient header */}
              <div className={`h-40 bg-gradient-to-br ${project.color} flex items-center justify-center`}>
                <div className="w-16 h-16 rounded-xl bg-primary/20 border border-primary/30" />
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex gap-2 text-muted-foreground">
                    <Github size={16} className="hover:text-primary cursor-pointer transition-colors" />
                    <ExternalLink size={16} className="hover:text-primary cursor-pointer transition-colors" />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
