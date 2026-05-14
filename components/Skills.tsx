"use client";

import { motion } from "framer-motion";
import { Code, Server, Database, Smartphone } from "lucide-react";
import { Skill } from "@/types";

export default function Skills({ skills }: { skills: Skill[] }) {
  return (
    <section id="skills" className="py-20 bg-slate-900">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Keahlian <span className="text-cyan-400">Teknis</span></h2>
          <div className="w-20 h-1 bg-cyan-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {skills.length > 0 ? (
            skills.map((skill, index) => (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700 hover:border-cyan-500/50 transition-colors group"
              >
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-slate-700 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                      {/* You can map skill.icon to a Lucide icon if needed, for now just a default */}
                      <Code size={20} />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-200">{skill.name}</h3>
                  </div>
                  <span className="text-cyan-400 font-bold">{skill.percentage}%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2.5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="bg-gradient-to-r from-blue-500 to-cyan-400 h-2.5 rounded-full"
                  ></motion.div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="col-span-2 text-center text-slate-500">Belum ada data skill.</div>
          )}
        </div>
      </div>
    </section>
  );
}
