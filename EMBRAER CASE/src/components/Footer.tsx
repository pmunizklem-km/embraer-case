"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative py-16 px-4 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-embraer-400 to-cyan-embraer flex items-center justify-center text-white font-bold text-[10px]">
                EA
              </div>
              <div>
                <span className="text-xs font-bold text-white">AeroSync AI</span>
                <span className="block text-[8px] text-embraer-200 tracking-widest uppercase">Embraer</span>
              </div>
            </div>
            <p className="text-xs text-embraer-200/40 leading-relaxed max-w-xs">
              Plataforma de Inteligência Artificial para Gestão de Projetos Aeroespaciais.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-medium text-white mb-4">Plataforma</h4>
            <div className="space-y-2">
              {["Dashboard", "Simulação", "IA Preditiva", "Resultados"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "-")}`}
                  className="block text-[11px] text-embraer-200/40 hover:text-embraer-200 transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-medium text-white mb-4">Certificações</h4>
            <div className="flex flex-wrap gap-2">
              {["FAA", "EASA", "ANAC", "IATA"].map((cert) => (
                <span
                  key={cert}
                  className="px-3 py-1 rounded-md bg-white/5 text-[10px] text-embraer-200/60"
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-embraer-200/30">
            &copy; 2026 Embraer AeroSync AI — Projeto acadêmico para case de inovação.
          </p>
          <p className="text-[10px] text-embraer-200/20 italic">
            Prevendo riscos. Otimizando o futuro.
          </p>
        </div>
      </div>
    </footer>
  );
}
