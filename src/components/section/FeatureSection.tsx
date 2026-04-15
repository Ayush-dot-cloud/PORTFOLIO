"use client";

import { Github, VisitLink } from "@/assets/icons";
import { PROJECT_DATA } from "@/data";
import Link from "next/link";
import { motion } from "framer-motion";
import { useRef } from "react";
import {
  ExternalLink,
  Github as GithubIcon,
  Terminal,
  Code2,
  Cpu,
} from "lucide-react";

const FeaturedProject = ({
  project,
  index,
}: {
  project: any;
  index: number;
}) => {
  const containerRef = useRef(null);

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative w-full flex flex-col items-center gap-12 mb-32 group"
    >
      {/* Background Decorative Number */}
      <span
        className="absolute -top-20 left-0 font-mono text-[12rem] text-matrix/10 font-bold pointer-events-none select-none z-0 hidden lg:block"
      >
        0{index + 1}
      </span>
      <span className="absolute -top-10 left-0 font-mono text-[6rem] text-matrix/10 font-bold pointer-events-none select-none z-0 lg:hidden">
        0{index + 1}
      </span>

      {/* Project Info Content */}
      <div
        className="flex-1 flex flex-col items-center text-center space-y-6 z-20 max-w-3xl mx-auto"
      >
        <div className="space-y-2">
          <span className="font-mono text-matrix text-xs tracking-widest uppercase">
            [ Featured_Project ]
          </span>
          <h3 className="text-3xl md:text-4xl font-bold text-white group-hover:text-matrix transition-colors duration-300">
            {project.title}
          </h3>
        </div>

        {/* Description Glass Card */}
        <motion.div
          whileHover={{ y: -5 }}
          className="p-6 md:p-8 rounded-2xl bg-[#0D0208]/80 backdrop-blur-xl border border-matrix/10 shadow-2xl relative z-30"
        >
          <p className="text-gray-400 text-sm md:text-base leading-relaxed font-medium">
            {project.description}
          </p>

          {/* Status Metadata */}
          <div
            className="mt-6 pt-4 border-t border-matrix/5 flex items-center gap-4 justify-center"
          >
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-matrix animate-pulse" />
              <span className="font-mono text-[9px] text-matrix/60 uppercase">
                Stable_Build
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-gray-500">
              <Code2 size={12} />
              <span className="font-mono text-[9px] uppercase">
                v2.1.0-delta
              </span>
            </div>
          </div>
        </motion.div>

        {/* Tooling Tags */}
        <div
          className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs text-matrix/70 justify-center"
        >
          {project.tooling.map((tag: string) => (
            <span
              key={tag}
              className="hover:text-matrix transition-colors duration-200"
            >
              #{tag.replace(/\s+/g, "_").toLowerCase()}
            </span>
          ))}
        </div>

        {/* Action Links */}
        <div
          className="flex items-center gap-6 pt-4 justify-center font-medium tracking-wide text-2xl hover:text-theme transition-all ease-in-out duration-300 text-gray-400"
        >
          {project.githubLink && (
            <Link
              href={project.githubLink}
              target="_blank"
              className="p-3 rounded-full bg-matrix/5 border border-matrix/10 text-gray-400 hover:text-matrix hover:border-matrix/40 transition-all duration-300 shadow-lg hover:shadow-matrix/5"
            >
              <GithubIcon size={20} />
            </Link>
          )}
          {project.websiteLink && (
            <Link
              href={project.websiteLink}
              target="_blank"
              className="p-3 rounded-full bg-matrix/5 border border-matrix/10 text-gray-400 hover:text-matrix hover:border-matrix/40 transition-all duration-300 shadow-lg hover:shadow-matrix/5"
            >
              <ExternalLink size={20} />
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const FeaturedSection = () => {
  const featuredProjects = PROJECT_DATA.filter((p) => p.isFeatured);

  return (
    <section
      className="w-full relative pt-32 pb-12 overflow-hidden z-50"
      id="work"
    >
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#10e9560a_1px,transparent_1px),linear-gradient(to_bottom,#10e9560a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="custom-container relative">
        {/* Section Header */}
        <div className="flex items-center w-full mb-24 gap-6">
          <h3 className="font-mono text-matrix text-sm tracking-[0.3em] uppercase">
            {"// 03. Artifact_Archive"}
          </h3>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-matrix/30 to-transparent" />
        </div>

        <div className="flex flex-col">
          {featuredProjects.map((project, idx) => (
            <FeaturedProject key={project.key} project={project} index={idx} />
          ))}
        </div>

        {/* Link to Archive Placeholder */}
        {/* <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="flex justify-center mt-12"
        >
          <Link 
            href="/archive" 
            className="px-8 py-3 rounded-xl border border-matrix/20 text-matrix font-mono text-sm hover:bg-matrix/10 transition-all duration-300 group flex items-center gap-3"
          >
            <Terminal size={16} />
            Request_System_Full_Archive
            <span className="animate-pulse">_</span>
          </Link>
        </motion.div> */}
      </div>
    </section>
  );
};

export default FeaturedSection;
