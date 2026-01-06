"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { initGSAP } from "@/lib/gsap";
import { FaGithub, FaInstagram, FaDiscord, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  const sectionRef = useRef(null);

  useEffect(() => {
    initGSAP();

    const ctx = gsap.context(() => {
      gsap.from(".footer-item", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 90%",
        },
        y: 20,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={sectionRef}
      className="border-t border-white/10 BG1 py-16 relative overflow-hidden"
    >
      {/* Decorative gradient blobs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />

      <div className="mx-auto max-w-7xl px-6 relative z-10 grid md:grid-cols-3 gap-12">
        {/* About */}
        <div className="footer-item space-y-4">
          <h3 className="text-xl font-semibold text-white">About Me</h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            I’m Suvra, a full‑stack developer passionate about building modern,
            user‑friendly platforms with polished UI/UX. Always exploring new
            ideas and technologies.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-item space-y-4">
          <h3 className="text-xl font-semibold text-white">Quick Links</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>
              <a href="#works" className="hover:text-cyan-400 transition">
                Works
              </a>
            </li>
            <li>
              <a href="#blogs" className="hover:text-cyan-400 transition">
                Blogs
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-cyan-400 transition">
                Contact
              </a>
            </li>
            <li>
              <a href="#privacy" className="hover:text-cyan-400 transition">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#terms" className="hover:text-cyan-400 transition">
                Terms & Conditions
              </a>
            </li>
          </ul>
        </div>

        {/* Socials */}
        <div className="footer-item space-y-4">
          <h3 className="text-xl font-semibold text-white">Connect</h3>
          <div className="flex gap-4 text-gray-400">
            <a
              href="https://github.com/yourusername"
              target="_blank"
              className="hover:text-cyan-400 transition transform hover:scale-110"
            >
              <FaGithub size={22} />
            </a>
            <a
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              className="hover:text-cyan-400 transition transform hover:scale-110"
            >
              <FaLinkedin size={22} />
            </a>
            <a
              href="https://instagram.com/yourusername"
              target="_blank"
              className="hover:text-cyan-400 transition transform hover:scale-110"
            >
              <FaInstagram size={22} />
            </a>
            <a
              href="https://discord.gg/yourinvite"
              target="_blank"
              className="hover:text-cyan-400 transition transform hover:scale-110"
            >
              <FaDiscord size={22} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mt-12 border-t border-white/10 pt-6 text-center text-gray-400 text-sm footer-item">
        © {new Date().getFullYear()} Suvra. All rights reserved.
      </div>
    </footer>
  );
}
