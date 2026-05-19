"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useData } from "@/lib/store";

function SimTooltip({ text }: { text: string }) {
  const [hover, setHover] = useState(false);
  return (
    <span className="relative inline-flex items-center ml-1.5 align-middle" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <span className="w-3 h-3 rounded-full border border-embraer-400/30 flex items-center justify-center text-[7px] text-embraer-400 cursor-default">?</span>
      <AnimatePresence>
        {hover && (
          <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }} className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-30 w-64">
            <div className="bg-embraer-800/95 backdrop-blur-xl border border-embraer-400/20 rounded-lg p-2.5 text-[11px] text-embraer-100 shadow-xl leading-relaxed">{text}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
}

const simulationAlerts = [
  {
    id: "a1",
    type: "critical" as const,
    supplier: "Delta Aerospace",
    message: "Fornecedor Delta Aerospace apresenta alto risco de atraso.",
    impacts: [
      { label: "Certificação", days: 8 },
      { label: "Produção", days: 12 },
      { label: "Testes", days: 6 },
    ],
    costImpact: 1200000,
    recommendation: "Redirecionar produção para fornecedor alternativo.",
  },
  {
    id: "a2",
    type: "warning" as const,
    supplier: "VoltAero Systems",
    message: "VoltAero Systems apresenta inconsistências nos relatórios de qualidade.",
    impacts: [
      { label: "Qualidade", days: 5 },
      { label: "Homologação", days: 10 },
    ],
    costImpact: 680000,
    recommendation: "Solicitar auditoria extraordinária no fornecedor.",
  },
];

export default function SmartSimulation() {
  const { simulationActive, triggerSimulation, resetSimulation } = useData();
  const [alerts, setAlerts] = useState<typeof simulationAlerts>([]);
  const [selectedAlert, setSelectedAlert] = useState<string | null>(null);
  const [projectRisk, setProjectRisk] = useState(72);
  const [efficiency, setEfficiency] = useState(94);

  const impacts = [
    { label: "Cumprimento de Prazo", before: 82, after: 64 },
    { label: "Qualidade", before: 78, after: 61 },
    { label: "Custo", before: 85, after: 69 },
  ];

  const handleSimulate = () => {
    if (!simulationActive) {
      triggerSimulation();
      setAlerts(simulationAlerts);
      setProjectRisk(88);
      setEfficiency(71);
    } else {
      resetSimulation();
      setAlerts([]);
      setSelectedAlert(null);
      setProjectRisk(72);
      setEfficiency(94);
    }
  };

  return (
    <section id="simulacao" className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <span className="text-[10px] tracking-[0.3em] text-cyan-embraer uppercase font-medium">
            Simulação Inteligente
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
            Simule Cenários em Tempo Real
          </h2>
          <p className="text-embraer-200 text-sm mt-2 max-w-xl">
            Veja como a IA reage a eventos simulados, calculando impactos e recomendando ações corretivas.
          </p>
        </motion.div>

        <div className="flex justify-center mb-12">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSimulate}
            className={`px-10 py-4 rounded-xl text-sm font-medium tracking-wide transition-all ${
              simulationActive
                ? "bg-red-500/20 border border-red-400/30 text-red-400 hover:bg-red-500/30"
                : "bg-gradient-to-r from-embraer-500 to-cyan-embraer/80 text-white hover:shadow-lg hover:shadow-embraer-500/25"
            }`}
          >
            {simulationActive
              ? "Resetar Simulação"
              : "Simular Atraso de Fornecedor"}
          </motion.button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {[
            { label: "Risco do Projeto", value: projectRisk, max: 100, tip: "Indicador calculado pela IA que mede a probabilidade de atraso no projeto. Valores acima de 70% são considerados críticos e exigem ação imediata.", color: projectRisk > 80 ? "text-red-400" : projectRisk > 60 ? "text-yellow-400" : "text-green-400", barColor: projectRisk > 80 ? "bg-red-400" : projectRisk > 60 ? "bg-yellow-400" : "bg-green-400" },
            { label: "Eficiência Operacional", value: efficiency, max: 100, tip: "Percentual de eficiência da equipe e recursos. A IA monitora produtividade, cumprimento de prazos e qualidade para gerar esse indicador.", color: efficiency < 75 ? "text-red-400" : "text-green-400", barColor: efficiency < 75 ? "bg-red-400" : "bg-green-400" },
            { label: "Impacto Financeiro", value: simulationActive ? 1200000 : 0, max: 2000000, tip: "Custo adicional estimado gerado pelo atraso simulado. Inclui multas contratuais, horas extras e replanejamento logístico.", color: simulationActive ? "text-red-400" : "text-green-400", barColor: simulationActive ? "bg-red-400" : "bg-green-400", format: true },
          ].map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="glass-card rounded-xl p-6"
            >
              <div className="text-xs text-embraer-200/60 mb-2">{item.label}<SimTooltip text={item.tip} /></div>
              <div className={`text-3xl font-bold ${item.color} transition-colors duration-500`}>
                {item.format
                  ? `US$ ${(item.value / 1000000).toFixed(1)}M`
                  : `${item.value}%`}
              </div>
              <div className="mt-3 h-1.5 bg-embraer-800 rounded-full overflow-hidden">
                <motion.div
                  animate={{ width: `${(item.value / item.max) * 100}%` }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                  className={`h-full rounded-full ${item.barColor}`}
                />
              </div>
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {simulationActive && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="space-y-4"
            >
              {alerts.map((alert) => (
                <motion.div
                  key={alert.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`glass-card rounded-xl p-6 border-l-4 ${
                    alert.type === "critical" ? "border-l-red-400" : "border-l-yellow-400"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        alert.type === "critical" ? "bg-red-500/20" : "bg-yellow-500/20"
                      }`}
                    >
                      <span className={alert.type === "critical" ? "text-red-400" : "text-yellow-400"}>!</span>
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`text-[10px] uppercase tracking-wider ${alert.type === "critical" ? "text-red-400" : "text-yellow-400"}`}>
                          {alert.type === "critical" ? "Alerta Crítico" : "Alerta"}
                        </span>
                        <span className="text-xs text-embraer-200/40">IA Preditiva</span>
                      </div>

                      <p className="text-sm text-white mb-3">{alert.message}</p>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                        {alert.impacts.map((impact) => (
                          <div
                            key={impact.label}
                            className="bg-embraer-800/50 rounded-lg p-3 text-center"
                          >
                            <div className="text-[10px] text-embraer-200/60 uppercase">{impact.label}</div>
                            <div className="text-lg font-bold text-red-400">+{impact.days}d</div>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center justify-between p-3 bg-red-500/5 rounded-lg border border-red-400/10">
                        <div>
                          <span className="text-xs text-embraer-200/60">Custo adicional estimado: </span>
                          <span className="text-sm font-bold text-red-400">US$ {(alert.costImpact / 1000000).toFixed(1)}M</span>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] text-embraer-200/60 block">Recomendação da IA:</span>
                          <span className="text-xs text-cyan-embraer">{alert.recommendation}</span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => setSelectedAlert(selectedAlert === alert.id ? null : alert.id)}
                      className="text-embraer-200/40 hover:text-white transition-colors"
                    >
                      {selectedAlert === alert.id ? "−" : "+"}
                    </button>
                  </div>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="glass-card rounded-xl p-6 mt-6"
              >
                <h3 className="text-sm font-medium text-white mb-4">Impacto nos Indicadores</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {impacts.map((impact) => (
                    <div key={impact.label}>
                      <div className="text-xs text-embraer-200/60 mb-2">{impact.label}<SimTooltip text={
                        impact.label === "Cumprimento de Prazo" ? "Percentual do cronograma original que será cumprido. O atraso do fornecedor reduz a capacidade de entrega no prazo."
                        : impact.label === "Qualidade" ? "Índice de qualidade esperado dos entregáveis. A pressão causada pelo replanejamento pode impactar os padrões de qualidade."
                        : "Eficiência de custos do projeto. Desvios no cronograma geram custos adicionais com horas extras, logística emergencial e multas."
                      } /></div>
                      <div className="flex items-center gap-3">
                        <div className="flex-1">
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-green-400">Antes: {impact.before}%</span>
                            <span className="text-red-400">Depois: {impact.after}%</span>
                          </div>
                          <div className="h-2 bg-embraer-800 rounded-full overflow-hidden flex">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${impact.before}%` }}
                              transition={{ duration: 0.8 }}
                              className="h-full bg-green-400/60 rounded-l-full"
                            />
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${impact.after - impact.before}%` }}
                              transition={{ duration: 0.8, delay: 0.2 }}
                              className="h-full bg-red-400/60 rounded-r-full"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
