"use client";

import { motion } from "framer-motion";
import { Footer } from "@/components/footer";

const projects = [
  {
    id: "EGGcellent",
    title: "EGGcellent : The Poultry Automation App",
    description: "an innovative app designed to streamline poultry farm management through automation.",
    href: "https://github.com/vivek-rx/EGGcellent-the-poultry-automation-app",
  },
  {
    id: "sci-hub-teleporter",
    title: "Sci-Hub Teleporter",
    description: "a browser extension that adds a Sci-Hub button to academic article pages for instant access to research papers — no paywalls, just knowledge.",
    href: "https://github.com/vivek-rx/sci-hub-teleporter",
  },
  {
    id: "G.B. Rathi Maheshwari Alumni Connect",
    title: "S.S.G.B. Rathi Maheshwari Alumni Connect",
    description: "Official Alumni network for Shri GB Rathi Maheshwari Hostel, Pune — connecting alumni & current students for mentorship, guidance, and community.",
    href: "https://github.com/vivek-rx/sgbrmh-alumni-connect",
  },
  {
    id: "modbus",
    title: "ModSyncX",
    description: "A lightweight Python script for Modbus RTU & TCP communication using PyModbus. Supports reading/writing registers, error handling, and diagnostics.",
    href: "https://github.com/vivek-rx/ModSyncX",
  },
];

export default function Projects() {
  return (
    <motion.div className="relative flex flex-col gap-4">
      {projects.map((project) => (
        <motion.a
          key={project.id}
          href={project.href}
          target="_blank"
          className="relative z-10 -mx-1 flex cursor-pointer flex-col gap-1 rounded-lg border border-secondary-foreground bg-secondary p-4  hover:bg-secondary/80 hover:shadow-lg"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          rel="noreferrer"
        >
          <h1 className="relative z-10 text-sm font-medium md:text-base">{project.title}</h1>
          <p className="text-sm text-secondary-foreground relative z-10">
            {project.description}
          </p>
        </motion.a>
      ))}
      <div className="pt-6">
        <Footer />
      </div>
    </motion.div>
  );
}
