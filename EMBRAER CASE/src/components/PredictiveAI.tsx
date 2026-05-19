"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";

const delayPrediction = [
  { mes: "Jan", real: 12, previsto: 11 },
  { mes: "Fev", real: 15, previsto: 14 },
  { mes: "Mar", real: 10, previsto: 10 },
  { mes: "Abr", real: 18, previsto: 16 },
  { mes: "Mai", real: 22, previsto: 20 },
  { mes: "Jun", real: 16, previsto: 15 },
  { mes: "Jul", real: 20, previsto: 19 },
  { mes: "Ago", real: 24, previsto: 22 },
];

const bottleneckData = [
  { etapa: "Certificação", gargalo: 92, eficiencia: 68 },
  { etapa: "Produção", gargalo: 45, eficiencia: 82 },
  { etapa: "Testes", gargalo: 78, eficiencia: 55 },
  { etapa: "Logística", gargalo: 34, eficiencia: 88 },
  { etapa: "Fornecedores", gargalo: 85, eficiencia: 45 },
  { etapa: "Montagem", gargalo: 52, eficiencia: 76 },
];

const supplierRisk = [
  { name: "Delta Aerospace", probabilidade: 92, impacto: "Crítico", desc: "Fornecedor com alto histórico de atrasos. IA recomenda plano de contingência." },
  { name: "VoltAero Systems", probabilidade: 74, impacto: "Alto", desc: "Inconsistências recentes na qualidade. Auditoria preventiva recomendada." },
  { name: "Precision Parts", probabilidade: 28, impacto: "Baixo", desc: "Desempenho consistente. Risco controlado." },
  { name: "Global Wings", probabilidade: 15, impacto: "Mínimo", desc: "Fornecedor confiável. Baixa probabilidade de impacto." },
  { name: "AeroTech Sol.", probabilidade: 35, impacto: "Moderado", desc: "Risco moderado. Monitoramento regular suficiente." },
];

function ChartHeader({ label, text, rightText }: { label: string; text: string; rightText?: string }) {
  const [hover, setHover] = useState(false);
  return (
    <div className="flex items-center justify-between mb-4">
      <div className="relative" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
        <div className="flex items-center gap-2 cursor-default">
          <h3 className="text-sm font-medium text-white">{label}</h3>
          <span className="w-3.5 h-3.5 rounded-full border border-embraer-400/30 flex items-center justify-center text-[8px] text-embraer-400 flex-shrink-0">?</span>
        </div>
        <AnimatePresence>
          {hover && (
            <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }} className="absolute top-full left-0 mt-2 z-20 w-72">
              <div className="bg-embraer-800/95 backdrop-blur-xl border border-embraer-400/20 rounded-lg p-3 text-xs text-embraer-100 shadow-xl leading-relaxed">{text}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {rightText && <span className="text-[10px] text-embraer-200/40">{rightText}</span>}
    </div>
  );
}

export default function PredictiveAI() {
  const [hoveredSupplier, setHoveredSupplier] = useState<string | null>(null);

  return (
    <section id="ia-preditiva" className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="mb-12">
          <span className="text-[10px] tracking-[0.3em] text-cyan-embraer uppercase font-medium">IA Preditiva</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">Antecipe Riscos Antes que Aconteçam</h2>
          <p className="text-embraer-200 text-sm mt-2 max-w-xl">Nossos algoritmos de machine learning analisam milhares de variáveis para prever atrasos, gargalos e falhas.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }} viewport={{ once: true }} className="glass-card rounded-xl p-6">
            <ChartHeader label="Previsão de Atrasos" text="A IA compara o atraso real com a previsão gerada pelo modelo preditivo. A linha azul mostra a predição; a linha vermelha pontilhada mostra o atraso real. Quando as linhas divergem, a IA recalcula o modelo." rightText="dias vs previsão IA" />
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={delayPrediction}>
                <defs><linearGradient id="colorPrev" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#00b4d8" stopOpacity={0.3} /><stop offset="95%" stopColor="#00b4d8" stopOpacity={0} /></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#0a2550" />
                <XAxis dataKey="mes" stroke="#3b5998" fontSize={11} />
                <YAxis stroke="#3b5998" fontSize={11} />
                <Tooltip contentStyle={{ background: "#041026", border: "1px solid rgba(0,180,216,0.2)", borderRadius: "8px", fontSize: "12px" }} />
                <Area type="monotone" dataKey="previsto" stroke="#00b4d8" fill="url(#colorPrev)" strokeWidth={2} />
                <Line type="monotone" dataKey="real" stroke="#ef4444" strokeWidth={1.5} strokeDasharray="4 4" dot={{ r: 3 }} />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.2 }} viewport={{ once: true }} className="glass-card rounded-xl p-6">
            <ChartHeader label="Detecção de Gargalos" text="Identifica as etapas do processo com maior congestionamento. Quanto maior o percentual, mais crítica é a etapa. A IA sugere realocação de recursos para os pontos mais críticos." rightText="% de gargalo por etapa" />
            <div className="space-y-4">
              {bottleneckData.map((item) => (
                <div key={item.etapa}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-embraer-100">{item.etapa}</span>
                    <span className={item.gargalo > 70 ? "text-red-400" : item.gargalo > 50 ? "text-yellow-400" : "text-green-400"}>{item.gargalo}%</span>
                  </div>
                  <div className="h-1.5 bg-embraer-800 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} whileInView={{ width: `${item.gargalo}%` }} transition={{ duration: 1, delay: 0.2 }} viewport={{ once: true }}
                      className={`h-full rounded-full ${item.gargalo > 70 ? "bg-red-400" : item.gargalo > 50 ? "bg-yellow-400" : "bg-green-400"}`} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.3 }} viewport={{ once: true }} className="glass-card rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4 relative">
            <h3 className="text-sm font-medium text-white">Análise de Risco de Fornecedores</h3>
            <div className="relative" onMouseEnter={() => setHoveredSupplier("_header")} onMouseLeave={() => setHoveredSupplier(null)}>
              <span className="w-3.5 h-3.5 rounded-full border border-embraer-400/30 flex items-center justify-center text-[8px] text-embraer-400 cursor-default">?</span>
              <AnimatePresence>
                {hoveredSupplier === "_header" && (
                  <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }} className="absolute top-full left-0 mt-2 z-20 w-72">
                    <div className="bg-embraer-800/95 backdrop-blur-xl border border-embraer-400/20 rounded-lg p-3 text-xs text-embraer-100 shadow-xl leading-relaxed">
                      Probabilidade de falha calculada pela IA para cada fornecedor, baseada em histórico de entregas, qualidade, compliance e estabilidade financeira.
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {supplierRisk.map((s) => (
              <div key={s.name} onMouseEnter={() => setHoveredSupplier(s.name)} onMouseLeave={() => setHoveredSupplier(null)}
                className="relative overflow-hidden rounded-lg p-4 border border-white/5 cursor-default"
              >
                <div className="absolute inset-0 opacity-10" style={{ background: `linear-gradient(180deg, ${s.probabilidade > 70 ? "#ef4444" : s.probabilidade > 40 ? "#f59e0b" : "#22c55e"}, transparent)` }} />
                <div className="relative">
                  <div className="text-xs text-embraer-200/60 mb-1">{s.name}</div>
                  <div className="text-2xl font-bold text-white">{s.probabilidade}%</div>
                  <div className={`text-xs mt-1 ${s.probabilidade > 70 ? "text-red-400" : s.probabilidade > 40 ? "text-yellow-400" : "text-green-400"}`}>{s.impacto}</div>
                </div>
                <AnimatePresence>
                  {hoveredSupplier === s.name && (
                    <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }} className="absolute left-0 right-0 top-full mt-1 z-20 px-2">
                      <div className="bg-embraer-800/95 backdrop-blur-xl border border-embraer-400/20 rounded-lg p-2.5 text-[11px] text-embraer-100 shadow-xl">{s.desc}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
