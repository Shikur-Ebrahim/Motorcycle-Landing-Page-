"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Expand, FileCheck2 } from "lucide-react";
import Lightbox from "./Lightbox";

// Automatically load all 11 gallery images
const galleryImages = Array.from({ length: 11 }, (_, i) => `/gallery/gallery${i + 1}.jpg`);

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.07, ease: "easeOut" as const },
  }),
};

export default function GallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <section className="section-padding bg-gradient-to-b from-slate-50 to-white" id="gallery">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 mb-4">
            ተጨማሪ የሞተርሳይክል ሞዴሎች
          </h2>
          <p className="text-gray-500 text-base md:text-lg max-w-2xl mx-auto">
            ሌሎች ሞዴሎቻችን ይመልከቱ። ሁሉም ምርጥ ጥራት አላቸው።
          </p>
          <div className="w-20 h-1.5 bg-gradient-to-r from-green-500 to-green-300 rounded-full mx-auto mt-5" />
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-5">
          {galleryImages.map((src, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-30px" }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-all duration-400"
              onClick={() => setLightboxIndex(i)}
              style={{ boxShadow: "0 4px 20px rgba(22, 163, 74, 0.07)" }}
            >
              <div className="relative aspect-[4/3] w-full bg-gray-100">
                <Image
                  src={src}
                  alt={`Gallery motorcycle ${i + 1}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  loading="lazy"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-green-900/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {/* Expand icon */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-3 border border-white/30">
                    <Expand className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* 12th Grid Slot: Attractive Business License Button */}
          <motion.button
            type="button"
            custom={galleryImages.length}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-30px" }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => window.dispatchEvent(new Event("open-license"))}
            aria-label="የንግድ ፍቃድ ይመልከቱ"
            className="group relative aspect-[4/3] w-full rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300 bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700 border-2 border-emerald-400/60 flex flex-col items-center justify-center text-center gap-2 sm:gap-2.5"
            style={{ boxShadow: "0 8px 28px rgba(22, 163, 74, 0.28)", padding: "14px" }}
          >
            {/* Subtle glowing background effect */}
            <div className="absolute -top-8 -right-8 w-24 h-24 bg-white/15 rounded-full blur-xl pointer-events-none" />
            <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-amber-300/20 rounded-full blur-xl pointer-events-none" />

            <motion.div
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/20 backdrop-blur-sm border border-white/40 flex items-center justify-center shadow-inner"
            >
              <FileCheck2 className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </motion.div>

            <span className="relative text-base sm:text-lg md:text-xl font-black text-white leading-tight tracking-tight drop-shadow-sm">
              የንግድ ፍቃድ
            </span>

            <span
              className="relative inline-flex items-center gap-1 bg-amber-300 group-hover:bg-amber-200 text-green-950 text-[11px] sm:text-xs font-extrabold rounded-full shadow-md transition-colors"
              style={{ padding: "5px 14px" }}
            >
              ለማየት ይጫኑ
            </span>
          </motion.button>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            images={galleryImages}
            initialIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            altPrefix="Gallery"
          />
        )}
      </AnimatePresence>
    </section>
  );
}
