"use client";

import { motion } from "framer-motion";
import { AWARDS } from "@/data";

export default function Awards() {
  return (
    <section id="awards" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0F1E] via-[#0d1225] to-[#0A0F1E]" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-8 h-px bg-salesforce" />
            <span className="text-salesforce font-semibold tracking-widest uppercase text-sm">Recognition</span>
            <span className="w-8 h-px bg-salesforce" />
          </div>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white">
            Awards & <span className="text-gradient">Achievements</span>
          </h2>
        </motion.div>

        {/* Awards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {AWARDS.map((award, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass p-6 rounded-2xl border border-white/10 hover:border-salesforce/40 transition-all duration-300 group hover:shadow-[0_0_30px_rgba(233,30,140,0.1)] cursor-default"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-2xl bg-salesforce/10 border border-salesforce/20 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {award.icon}
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-white mb-1 group-hover:text-salesforce transition-colors">
                {award.title}
              </h3>

              {/* Category */}
              <p className="text-gray-400 text-sm mb-3">
                {award.category}
              </p>

              {/* Company Badge */}
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-gray-300">
                <span className="w-1.5 h-1.5 rounded-full bg-salesforce" />
                {award.company}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
