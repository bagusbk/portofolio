"use client";

import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      <div className="absolute inset-0 z-0">
        <Image 
          src="/abstract_dark_tech_background_with_geometric_shapes_and_code_elements.png" 
          alt="Background" 
          fill
          className="object-cover opacity-30"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
          <div className="flex-1 text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-primary font-medium tracking-wide mb-4 uppercase text-sm md:text-base">
                Fullstack Developer
              </h2>
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight font-heading">
                Bagus Bayu <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">
                  Kencana
                </span>
              </h1>
              <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mb-8 leading-relaxed">
                Building scalable web applications with modern technologies. 
                Specialized in React, Next.js, and Node.js ecosystems.
                Based in Jakarta, Indonesia.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
            >
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-medium px-8 rounded-full">
                View Projects
              </Button>
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 rounded-full">
                Contact Me
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex gap-6 mt-12 justify-center md:justify-start"
            >
              <a href="https://github.com/bagusbk" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Github className="w-6 h-6" />
              </a>
              <a href="https://www.linkedin.com/in/bagus-bayu-kencana-7b8a8411a/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="mailto:bagusbayu93@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                <Mail className="w-6 h-6" />
              </a>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, type: "spring" }}
            className="flex-1 relative max-w-md"
          >
            <div className="relative aspect-square">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl animate-pulse" />
              <Image 
                src="/stylized_3d_avatar_of_a_male_developer.png" 
                alt="Bagus Bayu Kencana" 
                width={400}
                height={400}
                className="relative z-10 w-full h-full object-contain drop-shadow-2xl"
              />
              
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute top-10 left-0 bg-card/80 backdrop-blur border border-white/10 p-3 rounded-xl shadow-xl z-20 hidden sm:block"
              >
                <span className="text-sm font-bold text-white">3+ Years Exp.</span>
              </motion.div>
              
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-10 right-0 bg-card/80 backdrop-blur border border-white/10 p-3 rounded-xl shadow-xl z-20 hidden sm:block"
              >
                <span className="text-sm font-bold text-primary">Fullstack Dev</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce"
      >
        <ArrowDown className="w-6 h-6 text-muted-foreground" />
      </motion.div>
    </section>
  );
}
