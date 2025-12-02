"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    company: "PT Adira Dinamika Multi Finance, Tbk.",
    role: "Digital Engineer Specialist / Fullstack Developer",
    period: "March 2022 – Dec 2024",
    location: "Jakarta, Indonesia",
    points: [
      "Built and maintained the frontend of the Moservice website using Next.js.",
      "Developed the backend using TypeScript, ensuring performance, scalability, and security.",
      "Created the frontend for the admin panel using TypeScript.",
      "Continuously improved the app based on user feedback."
    ]
  },
  {
    company: "PT. Arga Digdaya Indo Cipta Teladan",
    role: "Junior Developer",
    period: "Nov 2017 – Apr 2018",
    location: "Karawaci, Indonesia",
    points: [
      "Developed and maintained web applications using Ruby on Rails.",
      "Designed and implemented database architectures using MySQL.",
      "Managed and monitored web application performance."
    ]
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-background to-secondary/20 -z-10" />
      
      <div className="container mx-auto px-4">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400 font-heading"
        >
          Work Experience
        </motion.h2>

        <div className="max-w-4xl mx-auto space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative pl-8 md:pl-0"
            >
              <div className="md:grid md:grid-cols-12 md:gap-8">
                <div className="hidden md:block md:col-span-1 relative">
                  <div className="h-full w-px bg-border mx-auto relative">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary shadow-[0_0_10px_rgba(56,189,248,0.5)]" />
                  </div>
                </div>

                <div className="md:col-span-3 text-right hidden md:block pt-1">
                  <span className="text-lg font-medium text-primary">{exp.period}</span>
                  <p className="text-sm text-muted-foreground">{exp.location}</p>
                </div>

                <div className="absolute left-0 top-0 bottom-0 w-px bg-border md:hidden">
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary" />
                </div>

                <div className="md:col-span-8 bg-card/30 backdrop-blur-sm p-6 rounded-xl border border-white/5 hover:border-primary/30 transition-colors">
                  <div className="md:hidden mb-2">
                    <span className="text-sm font-medium text-primary block">{exp.period}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-1">{exp.role}</h3>
                  <div className="flex items-center gap-2 text-lg text-muted-foreground mb-4">
                    <Briefcase className="w-4 h-4" />
                    {exp.company}
                  </div>

                  <ul className="space-y-2">
                    {exp.points.map((point, i) => (
                      <li key={i} className="flex items-start gap-2 text-muted-foreground/90">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary/50 shrink-0" />
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
