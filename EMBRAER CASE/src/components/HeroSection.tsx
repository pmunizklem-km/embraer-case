"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-embraer-900/50 via-transparent to-embraer-950" />

      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px]">
        <div className="absolute inset-0 bg-gradient-radial from-embraer-400/5 via-transparent to-transparent rounded-full animate-pulse-glow" />
        <div className="absolute inset-[15%] bg-gradient-radial from-cyan-embraer/3 via-transparent to-transparent rounded-full animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
        <div className="absolute inset-[30%] bg-gradient-radial from-embraer-300/3 via-transparent to-transparent rounded-full animate-pulse-glow" style={{ animationDelay: "3s" }} />
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs text-embraer-200 tracking-widest uppercase">
              Sistema Online — Embraer Divisão de IA
            </span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6"
        >
          <span className="gradient-text">Embraer</span>
          <br />
          <span className="text-white">AeroSync AI</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="text-lg md:text-xl text-embraer-200 max-w-2xl mx-auto mb-4 font-light"
        >
          Inteligência Artificial para Gestão Aeroespacial Inteligente
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          className="text-sm text-embraer-50/40 italic mb-12"
        >
          Prevendo riscos. Otimizando o futuro.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.a
            href="#dashboard"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-embraer-500 to-embraer-400 text-white font-medium text-sm tracking-wide hover:shadow-lg hover:shadow-embraer-500/25 transition-shadow"
          >
            Explorar Plataforma
          </motion.a>
          <motion.a
            href="#simulacao"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-3.5 rounded-xl border border-white/20 text-white/80 font-medium text-sm tracking-wide hover:bg-white/5 hover:border-embraer-400/50 transition-colors"
          >
            Iniciar Simulação
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-20 flex items-center justify-center gap-10 text-embraer-50/20"
        >
          <div className="flex items-center gap-6">
            {["FAA", "EASA", "ANAC", "IATA"].map((cert) => (
              <span
                key={cert}
                className="text-[10px] tracking-[0.2em] font-light"
              >
                {cert}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.a
          href="#dashboard"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="block text-embraer-400/50"
        >
          <svg width="20" height="30" viewBox="0 0 20 30" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="1" y="1" width="18" height="28" rx="9" />
            <circle cx="10" cy="12" r="2" fill="currentColor" stroke="none" />
          </svg>
        </motion.a>
      </motion.div>
    </section>
  );
}
