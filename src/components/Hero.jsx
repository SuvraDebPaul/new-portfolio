"use client";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import SDP from "../../public/SDP.png";
import Image from "next/image";
import { FaArrowDown } from "react-icons/fa";

export default function Hero() {
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section className="min-h-[90vh] flex items-center relative overflow-hidden BG1">
      {/* Aurora gradient background */}
      <motion.div
        className="absolute inset-0 bg-linear-to-r from-cyan-500/20 via-purple-500/20 to-cyan-500/20 blur-3xl"
        animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        style={{ backgroundSize: "200% 200%" }}
      />

      {/* Floating decorative blobs */}
      <motion.div
        className="absolute -left-20 -top-20 w-72 h-72 rounded-full bg-cyan-400/20 blur-3xl pointer-events-none"
        animate={{ y: [0, -20, 0], x: [0, 10, 0], rotate: [0, 20, 0] }}
        transition={{
          duration: 6,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute -right-16 top-40 w-56 h-56 rounded-full bg-purple-500/20 blur-3xl pointer-events-none"
        animate={{ y: [0, 18, 0], x: [0, -10, 0] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
      />

      <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Content */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p variants={fadeUp} className="text-cyan-400 mb-4">
            Hey, I’m
          </motion.p>

          {/* Name text normal style */}
          <motion.h1
            variants={fadeUp}
            className="text-5xl md:text-7xl font-extrabold leading-tight text-white relative"
          >
            Suvra Deb Paul
            <br />
            <span className="text-gray-300 font-medium">
              Full Stack Developer
            </span>
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-6 text-gray-300 max-w-lg">
            I build fast, scalable, and visually engaging web applications using
            modern technologies like React, Next.js, and Node.js.
          </motion.p>

          {/* Buttons */}
          <motion.div variants={fadeUp} className="mt-8 flex gap-4">
            <Button className="bg-cyan-400 text-black font-semibold px-6 py-3 rounded-full shadow-lg hover:bg-black hover:text-white hover:scale-105 transition-transform">
              View Work
            </Button>
            <Button
              variant="outline"
              className="border border-cyan-400 text-cyan-400 font-semibold px-6 py-3 rounded-full hover:bg-cyan-400 hover:text-black hover:scale-105 transition-transform"
            >
              Contact Me
            </Button>
          </motion.div>
        </motion.div>

        {/* Right Visual with alternating ring animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="relative h-110 w-110 mx-auto md:mt-12"
        >
          {/* Alternating concentric rings */}
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              className={`absolute inset-0 rounded-full border ${
                i % 2 === 0 ? "border-cyan-400/40" : "border-purple-400/40"
              }`}
              animate={{ scale: [1, 1.6, 1], opacity: [0.6, 0, 0.6] }}
              transition={{
                duration: 4 + i,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}

          {/* Profile image with subtle float */}
          <motion.div
            whileHover={{ y: -8, scale: 1.03 }}
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              repeatType: "reverse",
            }}
            className="relative"
          >
            <Image
              src={SDP}
              alt="Image"
              width={500}
              height={500}
              className="absolute inset-0 mx-auto h-100 w-100 object-contain rounded-full"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll down indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-gray-400"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <FaArrowDown className="text-cyan-400 mb-2" />
        <span className="text-sm">Scroll Down</span>
      </motion.div>
    </section>
  );
}
