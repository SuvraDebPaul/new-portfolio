"use client";
import gsap from "gsap";
import { initGSAP } from "@/lib/gsap";
import { useEffect, useRef } from "react";
import { FaCode, FaRocket, FaCheckCircle, FaBolt } from "react-icons/fa";

export default function About() {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    initGSAP();

    const ctx = gsap.context(() => {
      gsap.from(textRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(cardRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        x: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay: 0.3,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative BG2 py-32 border-t border-white/10"
    >
      {/* Decorative gradient blob */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl" />

      <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-16 items-center relative z-10">
        {/* Left */}
        <div className="space-y-6">
          <h2 className="text-5xl font-extrabold bg-linear-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <p
            ref={textRef}
            className="text-gray-300 leading-relaxed text-lg max-w-lg"
          >
            I’m a passionate Full Stack Developer focused on building
            performant, accessible, and visually engaging digital experiences. I
            love turning complex problems into simple, beautiful solutions with
            clean architecture and polished UI/UX.
          </p>
        </div>

        {/* Right */}
        <div
          ref={cardRef}
          className="rounded-3xl bg-white/5 border border-white/10 p-10 backdrop-blur-lg shadow-xl hover:scale-105 transition-transform duration-300"
        >
          <ul className="space-y-6 text-gray-200 text-lg">
            <li className="flex items-center gap-3">
              <FaRocket className="text-cyan-400" /> 2+ Years Experience
            </li>
            <li className="flex items-center gap-3">
              <FaCode className="text-purple-400" /> MERN Stack Specialist
            </li>
            <li className="flex items-center gap-3">
              <FaCheckCircle className="text-green-400" /> Clean Code Advocate
            </li>
            <li className="flex items-center gap-3">
              <FaBolt className="text-yellow-400" /> Performance Focused
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
