"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Certificate } from "@/types";
import Image from "next/image";
import { Award, Calendar, X } from "lucide-react";

export default function Certificates({ certificates }: { certificates: Certificate[] }) {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  return (
    <section id="certificates" className="py-20 bg-slate-900">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Sertifikat <span className="text-purple-400">Penghargaan</span></h2>
          <div className="w-20 h-1 bg-purple-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.length > 0 ? (
            certificates.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden group cursor-pointer hover:border-purple-500/50 transition-colors"
                onClick={() => setSelectedCert(cert)}
              >
                <div className="relative h-48 w-full bg-slate-700">
                  {cert.image ? (
                    <Image
                      src={cert.image}
                      alt={cert.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-slate-500">No Image</div>
                  )}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-200 mb-2 group-hover:text-purple-400 transition-colors">{cert.title}</h3>
                  <div className="flex items-center text-slate-400 text-sm mb-2 gap-2">
                    <Award size={16} className="text-purple-400" /> {cert.issuer}
                  </div>
                  {cert.date && (
                    <div className="flex items-center text-slate-500 text-sm gap-2">
                      <Calendar size={16} /> {new Date(cert.date).toLocaleDateString('id-ID', { year: 'numeric', month: 'long' })}
                    </div>
                  )}
                </div>
              </motion.div>
            ))
          ) : (
            <div className="col-span-3 text-center text-slate-500">Belum ada sertifikat.</div>
          )}
        </div>
      </div>

      {/* Preview Modal */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCert(null)}
              className="absolute inset-0 bg-slate-900/90 backdrop-blur-sm"
            ></motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-5xl bg-slate-800 p-2 rounded-2xl shadow-2xl z-10"
            >
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute -top-12 right-0 md:-right-12 z-10 w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-white hover:bg-red-500 transition-colors border border-slate-700"
              >
                <X size={20} />
              </button>
              
              <div className="relative w-full aspect-[4/3] md:aspect-[16/9] bg-slate-900 rounded-xl overflow-hidden">
                {selectedCert.image ? (
                  <Image
                    src={selectedCert.image}
                    alt={selectedCert.title}
                    fill
                    className="object-contain"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-slate-500">No Image</div>
                )}
              </div>
              <div className="p-4 text-center">
                <h3 className="text-xl font-bold text-white">{selectedCert.title}</h3>
                <p className="text-purple-400">{selectedCert.issuer}</p>
                {selectedCert.description && (
                  <p className="text-slate-400 mt-2 text-sm max-w-2xl mx-auto">{selectedCert.description}</p>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
