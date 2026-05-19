"use client";

import { motion } from "framer-motion";

const features = [
  { label: "Decisões baseadas em dados", before: false, after: true },
  { label: "Previsão de riscos", before: false, after: true },
  { label: "Alertas automáticos", before: false, after: true },
  { label: "Análise manual de relatórios", before: true, after: false },
  { label: "Atrasos inesperados", before: true, after: false },
  { label: "Replanejamento reativo", before: true, after: false },
  { label: "Otimização contínua com IA", before: false, after: true },
  { label: "Visibilidade total do cronograma", before: false, after: true },
];

const metrics = [
  { label: "Atrasos", before: "42 dias/mês", after: "14 dias/mês", reduction: "-67%" },
  { label: "Custos extras", before: "US$ 8.2M", after: "US$ 2.1M", reduction: "-74%" },
  { label: "Eficiência", before: "62%", after: "94%", reduction: "+52%" },
  { label: "Previsibilidade", before: "38%", after: "91%", reduction: "+53pp" },
];

export default function BeforeAfter() {
  return (
    <section className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <span className="text-[10px] tracking-[0.3em] text-cyan-embraer uppercase font-medium">
            Comparativo
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
            Antes vs Depois
          </h2>
          <p className="text-embraer-200 text-sm mt-2 max-w-xl">
            Veja o impacto real da Inteligência Artificial na gestão de projetos aeroespaciais.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass-card rounded-xl p-6 border-l-4 border-l-red-400/50"
          >
            <h3 className="text-lg font-bold text-red-400 mb-6">Antes</h3>
            <div className="space-y-3">
              {features
                .filter((f) => f.before)
                .map((f) => (
                  <div key={f.label} className="flex items-center gap-3">
                    <span className="w-4 h-4 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-red-400 text-[8px]">✕</span>
                    </span>
                    <span className="text-sm text-embraer-200">{f.label}</span>
                  </div>
                ))}
            </div>
            <div className="mt-6 pt-4 border-t border-white/5">
              <div className="text-xs text-red-400/60 italic">
                "Reagir aos problemas, não antecipá-los."
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass-card rounded-xl p-6 border-l-4 border-l-green-400/50"
          >
            <h3 className="text-lg font-bold text-green-400 mb-6">Depois</h3>
            <div className="space-y-3">
              {features
                .filter((f) => f.after)
                .map((f) => (
                  <div key={f.label} className="flex items-center gap-3">
                    <span className="w-4 h-4 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-green-400 text-[8px]">✓</span>
                    </span>
                    <span className="text-sm text-white">{f.label}</span>
                  </div>
                ))}
            </div>
            <div className="mt-6 pt-4 border-t border-white/5">
              <div className="text-xs text-green-400/60 italic">
                "Antecipar cenários. Decidir com dados. Otimizar continuamente."
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((m, idx) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="glass-card rounded-xl p-5 text-center"
            >
              <div className="text-[10px] text-embraer-200/60 uppercase tracking-wider mb-3">{m.label}</div>
              <div className="flex items-center justify-center gap-3 mb-2">
                <div>
                  <div className="text-[10px] text-red-400">Antes</div>
                  <div className="text-xs text-embraer-200 line-through">{m.before}</div>
                </div>
                <div className="text-lg font-bold text-white">→</div>
                <div>
                  <div className="text-[10px] text-green-400">Depois</div>
                  <div className="text-sm font-bold text-white">{m.after}</div>
                </div>
              </div>
              <div className="text-lg font-bold text-cyan-embraer">{m.reduction}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
