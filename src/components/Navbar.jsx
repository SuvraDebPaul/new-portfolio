"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
} from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const navItems = [
  { name: "Home", href: "#" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Works", href: "#works" },
  { name: "Blogs", href: "#blogs" },
  { name: "Contact", href: "#contact" },
];

// Magnetic Nav Item Component
function MagneticNavItem({ name, href, active, setActive }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-20, 20], [8, -8]);
  const rotateY = useTransform(x, [-20, 20], [-8, 8]);

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - rect.left - rect.width / 2;
    const offsetY = e.clientY - rect.top - rect.height / 2;
    x.set(offsetX / 6);
    y.set(offsetY / 6);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href} // ✅ anchor navigation
      onClick={() => setActive(href)} // ✅ update active state
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x, y, rotateX, rotateY }}
      className="relative px-3 py-2 text-gray-300 hover:text-cyan-300 transition-colors"
    >
      {name}
      {active === href && (
        <motion.div
          layoutId="activeIndicator"
          initial={false}
          animate={{ borderRadius: ["50%", "0%"] }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="absolute -bottom-1 left-0 h-1 bg-linear-to-r from-cyan-400 to-purple-500 shadow-[0_0_8px_rgba(34,211,238,0.6)]"
          style={{ width: "100%" }}
        />
      )}
    </motion.a>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [active, setActive] = useState("#");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const totalHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };

    if (typeof window !== "undefined") {
      window.addEventListener("scroll", handleScroll);
    }
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50"
    >
      {/* Scroll progress bar */}
      <motion.div
        className="fixed top-0 left-0 h-1 bg-linear-to-r from-cyan-400 to-purple-500 z-50"
        style={{ width: `${scrollProgress}%` }}
      />

      <div
        className={`bg-white/10 backdrop-blur-xl border-b border-white/10 rounded-b-2xl transition-all duration-300 ${
          scrolled ? "shadow-lg h-14" : "h-16"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex h-full items-center justify-between relative">
          {/* Logo */}
          <Link
            href="#"
            onClick={() => setActive("#")}
            className="relative z-10 text-lg md:text-xl font-semibold flex items-center gap-3"
          >
            <span className="inline-flex items-center justify-center font-bold text-white w-8 h-8 rounded-md bg-linear-to-br from-cyan-400 to-purple-500 shadow-lg">
              S
            </span>
            <span className="text-white">&lt;/&gt; Suvra Deb Paul</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm z-10 relative">
            {navItems.map((item) => (
              <MagneticNavItem
                key={item.name}
                name={item.name}
                href={item.href}
                active={active}
                setActive={setActive}
              />
            ))}
          </nav>

          {/* CTA Button */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="hidden md:flex relative z-10"
          >
            <Button className="bg-linear-to-r from-cyan-400 to-purple-500 text-black font-semibold px-5 py-2 rounded-full shadow-md hover:bg-black hover:text-white transition-transform">
              Let’s Talk
            </Button>
          </motion.div>

          {/* Mobile hamburger */}
          <div className="md:hidden z-20 flex items-center gap-3">
            <button
              aria-label={isOpen ? "Close menu" : "Open menu"}
              onClick={() => setIsOpen((s) => !s)}
              className="relative z-10 p-2 rounded-md bg-white/10 backdrop-blur hover:bg-white/20 transition"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                className="text-cyan-300"
              >
                <motion.path
                  d="M3 6h18M3 12h18M3 18h18"
                  initial={{ pathLength: 1 }}
                  animate={{
                    rotate: isOpen ? 45 : 0,
                    translateY: isOpen ? 6 : 0,
                  }}
                />
              </svg>
            </button>
          </div>

          {/* Mobile menu overlay */}
          <AnimatePresence>
            {isOpen && (
              <motion.nav
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="fixed top-16 inset-x-4 z-40 rounded-xl bg-white/10 backdrop-blur-lg p-6 shadow-xl md:hidden"
              >
                <ul className="flex flex-col gap-4">
                  {navItems.map((item) => (
                    <li key={item.name}>
                      <a
                        href={item.href}
                        onClick={() => {
                          setActive(item.href);
                          setIsOpen(false);
                        }}
                        className="block w-full text-left px-4 py-3 rounded-md text-base text-gray-200 hover:text-cyan-300 transition"
                      >
                        {item.name}
                      </a>
                    </li>
                  ))}
                  <li>
                    <Button className="w-full bg-linear-to-r from-cyan-400 to-purple-500 text-black font-semibold px-5 py-2 rounded-full shadow-md hover:bg-black hover:text-white transition-transform">
                      Let’s Talk
                    </Button>
                  </li>
                </ul>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.header>
  );
}
