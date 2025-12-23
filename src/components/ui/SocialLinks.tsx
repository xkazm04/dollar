"use client";

import { motion } from "framer-motion";
import { Linkedin, Route } from "lucide-react";
import Link from "next/link";

// X (Twitter) icon - custom since lucide uses old Twitter bird
function XIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const links = [
  {
    id: "linkedin",
    icon: Linkedin,
    url: "https://linkedin.com/in/yourprofile",
    label: "LinkedIn",
    hoverColor: "#0077b5",
  },
  {
    id: "x",
    icon: XIcon,
    url: "https://x.com/yourprofile",
    label: "X (Twitter)",
    hoverColor: "#ffffff",
  },
];

export default function SocialLinks() {
  return (
    <motion.div
      className="fixed top-6 left-6 z-50 flex items-center gap-3"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.5 }}
    >
      {/* Roadmap link */}
      <Link href="/roadmap">
        <motion.div
          className="relative p-2.5 rounded-lg text-white/40 hover:text-white transition-colors duration-300 group cursor-pointer"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
          whileHover={{
            scale: 1.1,
            backgroundColor: "rgba(255,255,255,0.08)",
          }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          aria-label="Roadmap"
        >
          <Route size={18} />
          <motion.div
            className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
            style={{
              background: "radial-gradient(circle at center, #f5920020, transparent)",
            }}
          />
        </motion.div>
      </Link>

      {/* Social links */}
      {links.map((link, index) => {
        const Icon = link.icon;
        return (
          <motion.a
            key={link.id}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="relative p-2.5 rounded-lg text-white/40 hover:text-white transition-colors duration-300 group"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
            whileHover={{
              scale: 1.1,
              backgroundColor: "rgba(255,255,255,0.08)",
            }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 + index * 0.1 }}
            aria-label={link.label}
          >
            <Icon size={18} />

            {/* Hover glow effect */}
            <motion.div
              className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
              style={{
                background: `radial-gradient(circle at center, ${link.hoverColor}20, transparent)`,
              }}
            />
          </motion.a>
        );
      })}
    </motion.div>
  );
}
