"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Cpu, Database, Globe, Layers, Terminal } from "lucide-react";

const AboutSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const capabilities = [
    {
      icon: <Layers size={20} />,
      title: "Quality Assurance",
      desc: "Systematically ensuring product excellence and reliability.",
    },
    {
      icon: <Terminal size={20} />,
      title: "Defect Synthesis",
      desc: "Identifying, tracking, and resolving software vulnerabilities.",
    },
    {
      icon: <Cpu size={20} />,
      title: "Manual Testing",
      desc: "Expertise in SDLC, STLC, and functional testing protocols.",
    },
    {
      icon: <Globe size={20} />,
      title: "IoT Architecture",
      desc: "Designing smart, sensor-driven systems for real-world impact.",
    },
  ];

  return (
    <section className="w-full relative z-50 py-24 overflow-hidden" id="about">
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-matrix/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="custom-container relative">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="w-full"
        >
          {/* Section Header */}
          <div className="flex items-center w-full mb-16 gap-6">
            <h3 className="font-mono text-matrix text-sm tracking-[0.3em] uppercase">
              {"// 01. Identity_Profile"}
            </h3>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-matrix/30 to-transparent" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Bio & Cards */}
            <div className="lg:col-span-7 space-y-8">
              <motion.div variants={itemVariants} className="space-y-6">
                <div className="flex items-center gap-3 text-matrix/80 mb-2">
                  <Terminal size={18} />
                  <span className="font-mono text-xs uppercase tracking-widest">
                    System_Initialization... Success
                  </span>
                </div>

                <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                  Ensuring digital excellence since{" "}
                  <span className="text-matrix">2025</span>.
                </h2>

                <div className="space-y-4 text-gray-400 font-medium leading-relaxed">
                  <p>
                    I am a versatile Software Engineer with a strong foundation in
                    Computer Engineering and a passion for building secure,
                    intelligent systems. My expertise spans across IoT
                    architectures, Cyber Security analysis, and Software
                    Testing.
                  </p>
                  <p>
                    Specializing in{" "}
                    <span className="text-matrix-light">IoT Solutions and Security</span>
                    , I bridge the gap between embedded hardware and cloud-based
                    analytics to deliver high-impact, reliable digital
                    experiences.
                  </p>
                </div>
              </motion.div>

              {/* Capabilities Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">
                {capabilities.map((cap, i) => (
                  <motion.div
                    key={i}
                    variants={itemVariants}
                    whileHover={{
                      scale: 1.02,
                      backgroundColor: "rgba(16, 233, 86, 0.05)",
                    }}
                    className="p-5 rounded-xl border border-matrix/10 bg-black/40 backdrop-blur-sm transition-all duration-300"
                  >
                    <div className="text-matrix mb-3">{cap.icon}</div>
                    <h4 className="text-white font-bold text-sm mb-1 uppercase tracking-wider">
                      {cap.title}
                    </h4>
                    <p className="text-gray-500 text-xs leading-normal">
                      {cap.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right Column: Profile & Stats */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
              <motion.div variants={itemVariants} className="relative group">
                {/* Profile Image with Scanner Effect */}
                <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-2xl overflow-hidden border-2 border-matrix/20 group-hover:border-matrix/50 transition-colors duration-500">
                  <Image
                    src={"/profile.jpeg"}
                    alt="Ayush Khadgi"
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-110"
                  />

                  {/* Scanner Line */}
                  <motion.div
                    animate={{ top: ["0%", "100%", "0%"] }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute left-0 right-0 h-[2px] bg-matrix shadow-[0_0_15px_#10e956] z-10 opacity-50"
                  />

                  {/* Overlay Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                </div>

                {/* Decorative Frame Elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 border-t-2 border-r-2 border-matrix/30 rounded-tr-3xl pointer-events-none" />
                <div className="absolute -bottom-4 -left-4 w-24 h-24 border-b-2 border-l-2 border-matrix/30 rounded-bl-3xl pointer-events-none" />

                {/* Status Badge */}
                <div className="absolute -bottom-2 -right-2 bg-black border border-matrix/40 px-4 py-2 rounded-lg flex items-center gap-2 shadow-xl">
                  <div className="w-2 h-2 rounded-full bg-matrix animate-pulse shadow-[0_0_8px_#10e956]" />
                  <span className="font-mono text-[10px] text-matrix uppercase tracking-widest">
                    Status: Active
                  </span>
                </div>
              </motion.div>

              {/* Technical Core Metadata */}
              <motion.div
                variants={itemVariants}
                className="mt-12 w-full lg:w-72 p-6 border-l border-matrix/20 bg-gradient-to-r from-matrix/5 to-transparent rounded-r-lg"
              >
                <h5 className="font-mono text-[10px] text-matrix/60 uppercase mb-4 tracking-[0.2em]">
                  Core_Directives
                </h5>
                <ul className="space-y-3 font-mono text-[11px] text-gray-400">
                  <li className="flex justify-between">
                    <span>Degree</span>
                    <span className="text-matrix text-right">B.Tech (CSE)</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Graduation</span>
                    <span className="text-matrix">2021 - 2025</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Location</span>
                    <span className="text-matrix text-right">Nagpur, IN</span>
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
