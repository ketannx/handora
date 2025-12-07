import React from "react";
import { motion } from "framer-motion";

const items = [
  "CONTENT",
  "ENVIRONMENTS",
  "EXPERIENCES",
  "DIGITAL SPACES",
  "BRAND IDENTITIES",
];

export default function Marquee() {
  // Duplicate items for seamless scrolling
  const marqueeItems = [...items, ...items];

  return (
    <div
      className="w-full overflow-hidden bg-white rounded-xl"
      style={{ paddingTop: "2.5rem", paddingBottom: "2.5rem" }}
    >
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
      >
        {marqueeItems.map((item, i) => (
          <span
            key={i}
            className="text-black font-bold tracking-tight text-[6.5vw] flex items-center"
            style={{ marginLeft: "1rem", marginRight: "0.3rem" }}
          >
            {item}
            <span
              className="text-black text-[7vw]"
              style={{ marginLeft: "1rem", marginRight: "1rem" }}
            >
              •
            </span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
