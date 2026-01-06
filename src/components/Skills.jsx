"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Progress } from "@/components/ui/progress";
import { skills, tools } from "../constants/skills";

gsap.registerPlugin(ScrollTrigger);

export default function Skills() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".skill-card",
        { y: 40, opacity: 0 },
        {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.8,
          ease: "power3.out",
        }
      );

      gsap.fromTo(
        ".tool-card",
        { y: 40, opacity: 0 },
        {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.8,
          ease: "power3.out",
          delay: 0.3,
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills-tools"
      ref={sectionRef}
      className="relative py-32 border-t border-white/10 BG1 overflow-hidden"
    >
      {/* Decorative gradient blobs */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl" />

      <div className="mx-auto max-w-7xl px-6 relative z-10 grid md:grid-cols-2 gap-16 items-start">
        {/* Left: Skills */}
        <div>
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl font-extrabold mb-12 bg-linear-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent"
          >
            Skills
          </motion.h2>

          <div className="space-y-6">
            {skills.map((skill) => (
              <div key={skill.name} className="skill-card">
                <div className="flex justify-between mb-2">
                  <span className="text-white font-medium">{skill.name}</span>
                  <span className="text-cyan-400">{skill.level}%</span>
                </div>
                <Progress value={skill.level} className="h-3 bg-white/20" />
              </div>
            ))}
          </div>
        </div>

        {/* Right: Tools */}
        <div>
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl font-extrabold mb-12 bg-linear-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent"
          >
            Tools
          </motion.h2>

          <div className="space-y-8">
            {Object.entries(tools).map(([category, items]) => (
              <div
                key={category}
                className="tool-card rounded-2xl bg-white/5 border border-white/10 p-6 backdrop-blur-lg shadow-lg"
              >
                <h3 className="text-xl font-semibold text-cyan-400 mb-4">
                  {category}
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {items.map(({ name, icon: Icon }) => (
                    <motion.div
                      key={name}
                      whileHover={{ scale: 1.1 }}
                      className="flex items-center gap-3 text-white hover:text-cyan-400 transition"
                    >
                      <Icon className="text-2xl" />
                      <span>{name}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
