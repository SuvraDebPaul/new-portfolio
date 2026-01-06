"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { initGSAP } from "@/lib/gsap";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast"; // shadcn toast hook

export default function Contact() {
  const sectionRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    initGSAP();
    const ctx = gsap.context(() => {
      gsap.from(".contact-field", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        y: 40,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: "power3.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.target);
    const body = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      setLoading(false);

      if (res.ok) {
        toast({
          title: "✅ Message Sent",
          description: "Thanks for reaching out! I’ll get back to you soon.",
          className:
            "bg-gradient-to-r from-cyan-400 to-purple-400 text-black font-semibold shadow-lg",
        });
        e.target.reset();
      } else {
        toast({
          title: "❌ Failed to Send",
          description: "Something went wrong. Please try again later.",
          className: "bg-red-500 text-white font-semibold shadow-lg",
        });
      }
    } catch (error) {
      setLoading(false);
      toast({
        title: "❌ Error",
        description: "Network issue. Please try again.",
        className: "bg-red-500 text-white font-semibold shadow-lg",
      });
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="BG2 py-32 border-t border-white/10 relative overflow-hidden"
    >
      {/* Decorative gradient blobs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />

      <div className="mx-auto max-w-3xl px-6 relative z-10">
        <h2 className="text-5xl font-extrabold mb-16 text-center bg-linear-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
          Let’s Connect
        </h2>

        <form className="space-y-8" onSubmit={handleSubmit}>
          {/* Name */}
          <div className="contact-field">
            <label className="block mb-2 text-sm font-medium text-gray-300">
              Your Name*
            </label>
            <input
              type="text"
              name="name"
              required
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
              placeholder="Enter your name"
            />
          </div>

          {/* Email */}
          <div className="contact-field">
            <label className="block mb-2 text-sm font-medium text-gray-300">
              Your Email*
            </label>
            <input
              type="email"
              name="email"
              required
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
              placeholder="Enter your email"
            />
          </div>

          {/* Message */}
          <div className="contact-field">
            <label className="block mb-2 text-sm font-medium text-gray-300">
              Your Message*
            </label>
            <textarea
              name="message"
              required
              rows={6}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
              placeholder="Write your message..."
            />
          </div>

          {/* Submit */}
          <div className="contact-field text-center">
            <Button
              type="submit"
              disabled={loading}
              className="bg-linear-to-r from-cyan-400 to-purple-400 text-black font-semibold px-8 py-3 rounded-full shadow-lg hover:from-cyan-300 hover:to-purple-300 transition-transform hover:scale-105"
            >
              {loading ? "Sending..." : "Send Message"}
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
