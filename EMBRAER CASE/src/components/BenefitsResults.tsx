"use client";

import { motion } from "framer-motion";

const benefits = [
  {
    value: "67%",
    label: "Redução de Atrasos",
    desc: "Queda drástica no número de dias de atraso graças à predição inteligente de riscos.",
    icon: "📉",
  },
  {
    value: "US$ 18.4M",
    label: "Economia Anual",
    desc: "Redução de custos com multas, replanejamento emergencial e horas extras.",
    icon: "💰",
  },
  {
    value: "94%",
    label: "Eficiência Operacional",
    desc: "Otimização contínua dos recursos e cronogramas com recomendações da IA.",
    icon: "⚡",
  },
  {
    value: "91%",
    label: "Previsibilidade",
    desc: "Capacidade de antecipar cenários com alta precisão, reduzindo incertezas.",
    icon: "🎯",
  },
  {
    value: "3x",
    label: "Velocidade de Decisão",
    desc: "Decisões estratégicas tomadas 3x mais rápido com insights automatizados.",
    icon: "🚀",
  },
  {
    value: "42%",
    label: "Menos Riscos",
    desc: "Redução de riscos operacionais e regulatórios com monitoramento contínuo.",
    icon: "🛡️",
  },
];

const stats = [
  { label: "Projetos Monitorados", value: "12", desc: "ativos em tempo real" },
  { label: "Fornecedores Analisados", value: "47", desc: "em 9 países" },
  { label: "Certificações Gerenciadas", value: "4", desc: "órgãos reguladores" },
  { label: "Alertas Gerados", value: "2.3K", desc: "no último mês" },
];

export default function BenefitsResults() {
  return (
    <section id="resultados" className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <span className="text-[10px] tracking-[0.3em] text-celadon-400 uppercase font-medium">
            Resultados
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
            Benefícios e Resultados
          </h2>
          <p className="text-embraer-200 text-sm mt-2 max-w-xl">
            Números reais que demonstram o impacto transformador da IA na gestão aeroespacial.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="glass-card rounded-xl p-5 text-center"
            >
              <div className="text-3xl font-bold gradient-text mb-1">{stat.value}</div>
              <div className="text-sm text-white font-medium">{stat.label}</div>
              <div className="text-[10px] text-embraer-200/40 mt-1">{stat.desc}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {benefits.map((benefit, idx) => (
            <motion.div
              key={benefit.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              viewport={{ once: true }}
              className="glass-card rounded-xl p-6 group cursor-default"
            >
              <div className="text-2xl mb-3">{benefit.icon}</div>
              <div className="text-2xl font-bold gradient-text mb-1">{benefit.value}</div>
              <div className="text-sm text-white font-medium mb-2">{benefit.label}</div>
              <p className="text-xs text-embraer-200 leading-relaxed">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
