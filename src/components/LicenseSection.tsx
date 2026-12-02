"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileCheck2, X } from "lucide-react";

export default function LicenseSection() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener("open-license", handleOpen);
    return () => window.removeEventListener("open-license", handleOpen);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="license"
          role="dialog"
          aria-modal="true"
          aria-label="የንግድ ፍቃድ"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-[9999] bg-black/75 backdrop-blur-sm flex items-center justify-center overflow-y-auto"
          style={{ touchAction: "pan-y", padding: "16px" }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-white rounded-2xl overflow-hidden shadow-2xl border-2 border-amber-200 my-auto"
          >
            {/* Header */}
            <div
              className="flex items-center justify-between gap-3 bg-gradient-to-r from-slate-50 to-amber-50/60 border-b border-amber-100"
              style={{ padding: "14px 20px" }}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <FileCheck2 className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-black text-gray-900 leading-tight">
                    📄 የንግድ ፍቃድ
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-500">
                    እኛ ሙሉ ህጋዊ ፍቃድ ያለን ተሰጥኦ የሞተርሳይክል ሽያጭ ነን።
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="ዝጋ"
                className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Static non-zoomable License Image */}
            <div
              className="relative w-full bg-slate-50 flex items-center justify-center select-none"
              style={{ touchAction: "pan-y", padding: "12px" }}
            >
              <img
                src="/license/license.jpg"
                alt="Business License - የንግድ ፍቃድ"
                draggable={false}
                onContextMenu={(e) => e.preventDefault()}
                className="w-full h-auto max-h-[70vh] object-contain shadow-sm rounded-lg pointer-events-none select-none"
              />
            </div>

            {/* Bottom badge & close button */}
            <div
              className="bg-gradient-to-r from-green-50 to-emerald-50 border-t border-green-100 flex items-center justify-between gap-3"
              style={{ padding: "12px 20px" }}
            >
              <div className="flex items-center gap-2 text-green-700 font-semibold text-sm sm:text-base">
                <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse shrink-0" />
                ሙሉ ህጋዊ ሰነዶች አሉን
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-xl bg-gray-900 hover:bg-gray-800 text-white text-sm font-bold transition-colors cursor-pointer shrink-0"
                style={{ padding: "8px 18px" }}
              >
                ዝጋ
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
