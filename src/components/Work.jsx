"use client";

import projects from "@/constants/projects"; // must be an array of {title, description, tech, image, link}
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Works() {
  return (
    <section
      id="works"
      className="relative BG2 py-32 border-t border-white/10 overflow-hidden"
    >
      {/* Decorative gradient blobs */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl" />

      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <h2 className="text-5xl font-extrabold mb-12 text-center bg-linear-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
          Selected Works
        </h2>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-12">
          {projects.map((project) => (
            <div
              key={project.title}
              className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-lg shadow-lg overflow-hidden hover:scale-[1.02] transition-transform duration-300"
            >
              {/* Project Image */}
              {project.image && (
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={project.image || "/placeholder.png"}
                    alt={project.title}
                    width={600}
                    height={400}
                    className="object-cover rounded-t-3xl"
                  />
                </div>
              )}

              {/* Project Content */}
              <div className="p-6 space-y-4">
                <h3 className="text-2xl font-semibold text-white">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm">{project.description}</p>

                {/* Tech stack badges */}
                <div className="flex flex-wrap gap-2">
                  {project.tech?.map((t) => (
                    <span
                      key={t}
                      className="text-xs rounded-full border border-white/10 px-3 py-1 text-gray-300 hover:border-cyan-400 hover:text-cyan-400 transition"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* CTA Button */}
                <Button
                  asChild
                  className="mt-4 bg-cyan-400 text-black hover:bg-cyan-300 shadow-lg"
                >
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Project
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
