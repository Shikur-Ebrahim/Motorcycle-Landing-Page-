"use client";

import { motion } from "framer-motion";
import { Phone } from "lucide-react";

const PHONE_HREF = "tel:0932912020";

export default function FloatingCallButton() {
  return (
    <div className="fixed bottom-6 right-5 sm:right-6 z-50">
      {/* Subtle bounded pulsing ring effect (kept strictly inside viewport margins) */}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-full bg-green-500/45"
        animate={{ scale: [1, 1.09, 1], opacity: [0.7, 0, 0.7] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
      />
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-full bg-green-400/30"
        animate={{ scale: [1, 1.16, 1], opacity: [0.5, 0, 0.5] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut", delay: 0.3 }}
      />

      <motion.a
        href={PHONE_HREF}
        aria-label="ይደውሉ - Call Now"
        className="relative flex items-center gap-3 bg-gradient-to-r from-green-500 via-green-600 to-green-500 text-white px-6 py-5 md:px-8 md:py-6 rounded-full border-2 border-white/40"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        style={{ boxShadow: "0 12px 36px rgba(22, 163, 74, 0.7)" }}
      >
        <motion.div
          animate={{ rotate: [0, -18, 18, -18, 18, -8, 8, 0] }}
          transition={{ duration: 0.8, repeat: Infinity, repeatDelay: 1.6 }}
        >
          <Phone className="w-8 h-8 md:w-10 md:h-10 fill-white" />
        </motion.div>
        <span className="text-xl md:text-2xl font-black tracking-wide">ይደውሉ</span>
      </motion.a>
    </div>
  );
}
