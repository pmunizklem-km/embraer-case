"use client";

import { motion } from "framer-motion";

const insights = [
  {
    icon: "🔍",
    title: "Gargalo Detectado",
    description: "A etapa de certificação EASA apresenta 78% de gargalo. A IA sugere realocar 2 engenheiros para reduzir 12 dias no cronograma.",
    time: "Há 2 minutos",
  },
  {
    icon: "📊",
    title: "Oportunidade de Economia",
    description: "Fornecedor alternativo na Ásia pode reduzir custos em 23% sem comprometer prazos. Análise de viabilidade recomendada.",
    time: "Há 15 minutos",
  },
  {
    icon: "⚠️",
    title: "Risco de Efeito Cascata",
    description: "Atraso no E-Jet E2 pode impactar 3 projetos dependentes. IA recomenda replanejamento imediato do cronograma mestre.",
    time: "Há 1 hora",
  },
  {
    icon: "✅",
    title: "Otimização Concluída",
    description: "Realocação de recursos sugerida pela IA resultou em 8% de ganho de eficiência na linha de montagem do C-390.",
    time: "Há 3 horas",
  },
];

const recommendations = [
  "Priorizar certificação ANAC do E-Jet E2 para evitar gargalo regulatório",
  "Realocar 3 engenheiros do projeto eVTOL para C-390 Millennium",
  "Iniciar auditoria preventiva na Delta Aerospace",
  "Ativar plano de contingência para fornecedor de asas compósitas",
];

export default function AIAssistant() {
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
            Assistente IA
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
            Inteligência Recomendando Soluções
          </h2>
          <p className="text-embraer-200 text-sm mt-2 max-w-xl">
            A IA analisa dados em tempo real e gera insights estratégicos para tomada de decisão.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3 space-y-4">
            {insights.map((insight, idx) => (
              <motion.div
                key={insight.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="glass-card rounded-xl p-5 flex items-start gap-4 group cursor-default"
              >
                <div className="w-10 h-10 rounded-lg bg-embraer-800/50 flex items-center justify-center text-lg flex-shrink-0">
                  {insight.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-medium text-white">{insight.title}</h4>
                    <span className="text-[10px] text-embraer-200/40 flex-shrink-0">{insight.time}</span>
                  </div>
                  <p className="text-xs text-embraer-200 leading-relaxed">{insight.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              viewport={{ once: true }}
              className="glass-card rounded-xl p-6 h-full"
            >
              <div className="flex items-center gap-2 mb-5">
                <div className="w-2 h-2 rounded-full bg-cyan-embraer animate-pulse" />
                <h3 className="text-sm font-medium text-white">Recomendações da IA</h3>
              </div>

              <div className="space-y-3">
                {recommendations.map((rec, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3 rounded-lg bg-embraer-800/30 group cursor-default"
                  >
                    <span className="w-5 h-5 rounded-full bg-cyan-embraer/10 flex items-center justify-center text-[10px] text-cyan-embraer flex-shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <p className="text-xs text-embraer-100 leading-relaxed">{rec}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 rounded-lg bg-gradient-to-r from-embraer-800/30 to-transparent border border-embraer-400/10">
                <div className="text-[10px] text-embraer-200/40 uppercase tracking-wider mb-1">Precisão da IA</div>
                <div className="flex items-center gap-2">
                  <div className="text-2xl font-bold text-cyan-embraer">96.4%</div>
                  <div className="text-xs text-embraer-200/60">nas últimas 100 predições</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
