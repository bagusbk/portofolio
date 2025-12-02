"use client";

import { motion } from "framer-motion";
import { Code2, Terminal, Cpu, Globe } from "lucide-react";

const skills = {
  "Languages": ["JavaScript", "PHP", "Ruby", "Golang", "TypeScript", "SQL"],
  "Frontend": ["React JS", "Next JS", "HTML & CSS", "Tailwind CSS"],
  "Backend": ["Node JS", "Express", "Laravel", "Ruby on Rails", "PostgreSQL", "MySQL", "Redis"],
  "Tools & Others": ["Git", "Docker", "REST API", "gRPC"]
};

export function Skills() {
  return (
    <section id="skills" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-4">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400 font-heading"
        >
          Technical Arsenal
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {Object.entries(skills).map(([category, items], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-card/50 backdrop-blur-sm border border-white/10 p-6 rounded-xl hover:border-primary/50 transition-colors"
            >
              <div className="flex items-center gap-3 mb-4">
                {category === "Languages" && <Code2 className="w-6 h-6 text-primary" />}
                {category === "Frontend" && <Globe className="w-6 h-6 text-primary" />}
                {category === "Backend" && <Terminal className="w-6 h-6 text-primary" />}
                {category === "Tools & Others" && <Cpu className="w-6 h-6 text-primary" />}
                <h3 className="text-xl font-semibold text-white">{category}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span 
                    key={skill}
                    className="px-3 py-1 text-sm bg-primary/10 text-primary-foreground rounded-full border border-primary/20"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
