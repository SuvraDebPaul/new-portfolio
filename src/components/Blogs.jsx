"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import blogs from "@/constants/blogs";
import { Button } from "@/components/ui/button";

export default function Blogs() {
  const sectionRef = useRef(null);

  // Framer Motion variants for staggered entrance
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section
      id="blogs"
      ref={sectionRef}
      className="BG1 py-32 border-t border-white/10 relative overflow-hidden"
    >
      {/* Decorative gradient blobs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />

      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <h2 className="text-5xl font-extrabold mb-16 text-center bg-linear-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
          Latest Blogs
        </h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {blogs.map((blog) => (
            <motion.div
              key={blog.title}
              variants={cardVariants}
              className="blog-card rounded-3xl border border-white/10 bg-white/5 backdrop-blur-lg shadow-lg overflow-hidden transition-transform duration-500 hover:-translate-y-2 hover:shadow-cyan-400/30"
            >
              <div className="p-8 space-y-6">
                <h3 className="text-2xl font-semibold text-white hover:text-cyan-400 transition-colors duration-300">
                  {blog.title}
                </h3>
                <p className="text-gray-300 text-sm line-clamp-3 leading-relaxed">
                  {blog.excerpt}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {blog.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs rounded-full border border-white/10 px-3 py-1 text-gray-300 hover:border-cyan-400 hover:text-cyan-400 transition"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA Button */}
                <Button
                  asChild
                  className="mt-6 bg-cyan-400 text-black font-semibold px-6 py-2 rounded-full shadow-lg hover:bg-cyan-300 transition"
                >
                  <a href={blog.link} target="_blank" rel="noopener noreferrer">
                    Read Blog
                  </a>
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
