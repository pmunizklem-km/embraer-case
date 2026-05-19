"use client";

import { motion } from "framer-motion";

export default function InteractiveExplanation() {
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
            Como Funciona
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
            Explicação Interativa
          </h2>
          <p className="text-embraer-200 text-sm mt-2 max-w-xl">
            Passe o mouse sobre cada termo para entender como a IA transforma dados em decisões estratégicas.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              term: "Score de Risco",
              def: "Indicador calculado pela IA que varia de 0 a 100, prevendo a probabilidade de atrasos no projeto com base em dados históricos e variáveis em tempo real.",
              how: "A IA analisa prazos, fornecedores, certificações e dados históricos para gerar o score.",
              why: "Permite que gestores priorizem projetos críticos e aloquem recursos preventivamente.",
            },
            {
              term: "Gargalo Inteligente",
              def: "Ponto de estrangulamento identificado pela IA onde o fluxo de trabalho é mais lento, impactando o cronograma geral.",
              how: "Machine Learning mapeia 100% do fluxo e cruza dados de produtividade, recursos e dependências.",
              why: "Identificar gargalos permite realocar recursos e evitar efeito cascata nos projetos.",
            },
            {
              term: "Previsão de Atraso",
              def: "Estimativa gerada por redes neurais treinadas com milhares de projetos aeroespaciais para prever delays com precisão.",
              how: "Modelo preditivo considera fornecedor, certificação, complexidade e sazonalidade.",
              why: "Antecipar atrasos permite acionar planos de contingência antes que o impacto ocorra.",
            },
            {
              term: "Alertas Preditivos",
              def: "Notificações automáticas geradas pela IA quando um risco ultrapassa o limite de tolerância definido.",
              how: "Sistema monitora 100+ indicadores em tempo real e aciona alertas com análises de impacto.",
              why: "Decisões proativas reduzem custos e mantêm o cronograma sob controle.",
            },
            {
              term: "Análise de Fornecedores",
              def: "Avaliação contínua de desempenho de fornecedores baseada em entregas, qualidade e compliance.",
              how: "IA cruza dados de 47 fornecedores com histórico de atrasos, qualidade e certificações.",
              why: "Identificar fornecedores críticos permite diversificação e redução de dependência.",
            },
            {
              term: "Otimização de Cronograma",
              def: "Replanejamento automático do cronograma usando algoritmos de otimização combinatória.",
              how: "IA testa milhares de combinações de recursos e prazos para encontrar a rota crítica ideal.",
              why: "Cronogramas otimizados reduzem custos e aumentam a taxa de entrega no prazo.",
            },
          ].map((item, idx) => (
            <motion.div
              key={item.term}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              viewport={{ once: true }}
              className="glass-card rounded-xl p-6 group cursor-default"
            >
              <h4 className="text-sm font-bold text-cyan-embraer mb-3 group-hover:text-white transition-colors">
                {item.term}
              </h4>
              <p className="text-xs text-embraer-100 leading-relaxed mb-4">
                {item.def}
              </p>

              <div className="space-y-2.5">
                <div className="flex items-start gap-2">
                  <span className="text-[9px] uppercase tracking-wider text-embraer-400 flex-shrink-0 w-16 pt-0.5">
                    Como usa:
                  </span>
                  <p className="text-[11px] text-embraer-200/60">{item.how}</p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-[9px] uppercase tracking-wider text-cyan-embraer/60 flex-shrink-0 w-16 pt-0.5">
                    Por que:
                  </span>
                  <p className="text-[11px] text-embraer-200/60">{item.why}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-10 glass-card rounded-xl p-8 text-center"
        >
          <div className="max-w-2xl mx-auto">
            <div className="text-[10px] tracking-[0.3em] text-embraer-400 uppercase mb-4">
              Como a IA Transforma Projetos Aeroespaciais
            </div>
            <div className="flex items-center justify-center gap-4 flex-wrap text-xs">
              {[
                { label: "Problema", color: "text-red-400" },
                { label: "Dados", color: "text-yellow-400" },
                { label: "Análise", color: "text-cyan-embraer" },
                { label: "Insights", color: "text-embraer-200" },
                { label: "Ação", color: "text-green-400" },
                { label: "Resultado", color: "text-white" },
              ].map((step, idx) => (
                <div key={step.label} className="flex items-center gap-2">
                  <span className={step.color}>{step.label}</span>
                  {idx < 5 && <span className="text-embraer-200/20">→</span>}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
