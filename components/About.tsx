"use client";

import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Users, Calendar } from "lucide-react";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-20 bg-slate-900/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Tentang <span className="text-blue-400">Saya</span></h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Profile Image & Bio */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto mb-8">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-blue-500 to-cyan-400 rotate-6 opacity-50 blur-lg"></div>
              <div className="absolute inset-0 rounded-2xl bg-slate-800 border border-slate-700 overflow-hidden z-10 flex items-center justify-center">
                {/* Fallback avatar if no image */}
                <div className="text-slate-500 flex flex-col items-center">
                  <Users size={64} className="mb-2" />
                  <span>Foto Profile</span>
                </div>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed text-lg mb-6">
              Saya adalah mahasiswa Informatika yang memiliki passion tinggi dalam pengembangan web fullstack.
              Selalu antusias mempelajari teknologi baru dan menerapkannya dalam proyek nyata. 
              Berkomitmen untuk terus berkembang dan menciptakan solusi digital yang bermanfaat.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                <span className="text-blue-400 font-bold text-2xl">3+</span>
                <p className="text-slate-400 text-sm mt-1">Tahun Pengalaman</p>
              </div>
              <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                <span className="text-cyan-400 font-bold text-2xl">10+</span>
                <p className="text-slate-400 text-sm mt-1">Project Selesai</p>
              </div>
            </div>
          </motion.div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Education */}
            <div>
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <GraduationCap className="text-blue-400" /> Pendidikan
              </h3>
              <div className="relative border-l border-slate-700 ml-3 pl-6 space-y-6">
                <div className="relative">
                  <div className="absolute -left-[31px] bg-slate-900 border-2 border-blue-400 w-4 h-4 rounded-full mt-1.5"></div>
                  <h4 className="text-lg font-semibold text-slate-200">S1 Teknik Informatika</h4>
                  <p className="text-blue-400 text-sm mb-2">Universitas Teknologi Modern</p>
                  <p className="text-slate-400 text-sm">2020 - Sekarang | IPK: 3.85</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
