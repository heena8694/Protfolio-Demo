import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Github, Linkedin, Twitter } from "lucide-react";

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-32">
      <div className="container mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mx-auto text-center"
        >
          <p className="text-primary font-mono text-sm mb-3 tracking-wider">04 / Contact</p>
          <h2 className="text-3xl sm:text-5xl font-bold mb-6 text-foreground">
            Let's <span className="text-gradient">talk</span>
          </h2>
          <p className="text-muted-foreground mb-10 leading-relaxed">
            Have a project in mind or just want to say hi? 
            I'm always open to new opportunities and collaborations.
          </p>

          <motion.a
            href="mailto:hello@example.com"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.3, duration: 0.5 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity glow"
          >
            <Mail size={18} />
            Say Hello
          </motion.a>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex justify-center gap-6 mt-12"
          >
            {[
              { icon: Github, href: "#" },
              { icon: Linkedin, href: "#" },
              { icon: Twitter, href: "#" },
            ].map(({ icon: Icon, href }) => (
              <a
                key={Icon.displayName}
                href={href}
                className="text-muted-foreground hover:text-primary transition-colors duration-200"
              >
                <Icon size={20} />
              </a>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="container mx-auto px-6 mt-24 pt-8 border-t border-border">
        <p className="text-center text-xs text-muted-foreground">
          © 2026 — Designed & Built with care
        </p>
      </div>
    </section>
  );
};

export default Contact;
