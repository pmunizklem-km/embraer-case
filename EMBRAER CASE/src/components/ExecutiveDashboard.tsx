"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  Line,
} from "recharts";
import { useData } from "@/lib/store";
import type { ProjectData } from "@/lib/store";

const kpiTooltips: Record<string, string> = {
  "Eficiência Operacional": "Percentual de eficiência calculado pela IA com base em entregas no prazo, qualidade e otimização de recursos.",
  "Redução de Atrasos": "Comparação entre a média histórica de atrasos antes e depois da implementação do AeroSync AI.",
  "Economia Prevista": "Valor economizado anualmente com a redução de atrasos, multas e otimização de cronogramas.",
  "Fornecedores Críticos": "Número de fornecedores classificados como críticos pela IA com base em histórico de atrasos e compliance.",
};

const chartTooltips: Record<string, string> = {
  "Cumprimento de Cronograma": "Mostra o percentual de conclusão dos projetos em relação ao cronograma planejado. A linha azul representa o desempenho real monitorado pela IA.",
  "Radar de Risco por Projeto": "Score de risco (0-100) calculado pela IA para cada projeto. Vermelho = crítico, Amarelo = alerta, Verde = estável.",
  "Status de Certificações": "Progresso das certificações junto aos órgãos reguladores (FAA, EASA, ANAC, IATA). A IA monitora prazos e requisitos de cada entidade.",
  "Fornecedores": "Lista de fornecedores analisados pela IA. O score de risco é calculado com base em histórico de entregas, qualidade e compliance regulatório.",
};

const supplierTooltips: Record<string, string> = {
  "crítico": "Fornecedor com alto risco de atraso. A IA recomenda ativar plano de contingência e buscar alternativas.",
  "alerta": "Fornecedor com risco moderado. A IA recomenda monitoramento reforçado e auditoria preventiva.",
  "estável": "Fornecedor com baixo risco. Desempenho dentro do esperado segundo análise da IA.",
};

const months = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];

function calcKpis(projects: ProjectData[]) {
  if (projects.length === 0) {
    return { eficiencia: "0%", reducao: "0%", economia: "US$ 0", criticos: "0", eficienciaChange: "", reducaoChange: "", economiaChange: "", criticosChange: "" };
  }
  const avgRisk = projects.reduce((s, p) => s + p.riskLevel, 0) / projects.length;
  const eficiencia = Math.round(100 - avgRisk * 0.45);
  const atRiskCount = projects.filter((p) => p.riskLevel >= 60).length;
  const totalDelay = projects.reduce((s, p) => s + p.predictedDelay, 0);
  const totalCost = projects.reduce((s, p) => s + p.estimatedCost, 0);
  const reducao = Math.min(100, Math.round(67 - totalDelay * 0.3));
  const economia = totalCost * 1.8;
  return {
    eficiencia: `${Math.max(0, Math.min(100, eficiencia))}%`,
    reducao: `${Math.max(0, reducao)}%`,
    economia: `US$ ${(economia / 1000000).toFixed(1)}M`,
    criticos: `${atRiskCount}`,
    eficienciaChange: avgRisk < 50 ? "+18%" : avgRisk < 70 ? "+12%" : "+5%",
    reducaoChange: totalDelay < 20 ? "+23%" : totalDelay < 50 ? "+15%" : "+8%",
    economiaChange: "anual",
    criticosChange: atRiskCount <= 1 ? "-78%" : atRiskCount <= 3 ? "-42%" : "-15%",
  };
}

function calcTimeline(projects: ProjectData[]) {
  const avgRisk = projects.length > 0 ? projects.reduce((s, p) => s + p.riskLevel, 0) / projects.length : 50;
  const base = Math.round(100 - avgRisk * 0.25);
  return months.slice(0, 7).map((mes, i) => ({ mes, previsto: 100, real: Math.max(60, base - Math.round(Math.random() * 8 + i * 2)) }));
}

function calcRiskData(projects: ProjectData[]) {
  return projects.slice(0, 10).map((p) => ({
    name: p.name.length > 10 ? p.name.slice(0, 10) + ".." : p.name,
    risco: p.riskLevel,
    cor: p.riskLevel >= 70 ? "#ef4444" : p.riskLevel >= 40 ? "#f59e0b" : "#22c55e",
  }));
}

function calcCertData(projects: ProjectData[]) {
  const certs: Record<string, { complete: number; pending: number }> = { FAA: { complete: 0, pending: 0 }, EASA: { complete: 0, pending: 0 }, ANAC: { complete: 0, pending: 0 }, IATA: { complete: 0, pending: 0 } };
  for (const p of projects) {
    for (const c of p.certifications) {
      if (certs[c]) { certs[c].complete += Math.round(100 - p.riskLevel * 0.4); certs[c].pending += Math.round(p.riskLevel * 0.4); }
    }
  }
  return ["FAA", "EASA", "ANAC", "IATA"].map((n) => {
    const c = certs[n];
    const total = c.complete + c.pending;
    return { name: n, complete: total > 0 ? Math.round((c.complete / total) * 100) : 0, pending: total > 0 ? 100 - Math.round((c.complete / total) * 100) : 100 };
  });
}

function calcSuppliers(projects: ProjectData[]) {
  const map: Record<string, { risco: number; count: number }> = {};
  for (const p of projects) {
    if (!map[p.supplier]) map[p.supplier] = { risco: 0, count: 0 };
    map[p.supplier].risco += p.riskLevel;
    map[p.supplier].count += 1;
  }
  return Object.entries(map).map(([name, v]) => ({ name, risco: Math.round(v.risco / v.count), projetos: v.count, status: (v.risco / v.count) >= 70 ? "crítico" : (v.risco / v.count) >= 40 ? "alerta" : "estável" })).sort((a, b) => b.risco - a.risco);
}

function ChartTooltip({ label, text }: { label: string; text: string }) {
  const [hover, setHover] = useState(false);
  return (
    <div className="relative" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div className="flex items-center gap-2 cursor-default">
        <h3 className="text-sm font-medium text-white">{label}</h3>
        <span className="w-3.5 h-3.5 rounded-full border border-embraer-400/30 flex items-center justify-center text-[8px] text-embraer-400 flex-shrink-0">?</span>
      </div>
      <AnimatePresence>
        {hover && (
          <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }} className="absolute top-full left-0 mt-2 z-20 w-72">
            <div className="bg-embraer-800/95 backdrop-blur-xl border border-embraer-400/20 rounded-lg p-3 text-xs text-embraer-100 shadow-xl leading-relaxed">
              {text}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function InfoBadge({ text }: { text: string }) {
  const [hover, setHover] = useState(false);
  return (
    <span className="relative inline-flex items-center" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <span className="w-3.5 h-3.5 rounded-full border border-embraer-400/30 flex items-center justify-center text-[8px] text-embraer-400 cursor-default ml-1">?</span>
      <AnimatePresence>
        {hover && (
          <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }} className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-20 w-64">
            <div className="bg-embraer-800/95 backdrop-blur-xl border border-embraer-400/20 rounded-lg p-2.5 text-[11px] text-embraer-100 shadow-xl leading-relaxed">
              {text}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
}

export default function ExecutiveDashboard() {
  const { projects } = useData();
  const [hoveredKpi, setHoveredKpi] = useState<string | null>(null);
  const [hoveredSupplier, setHoveredSupplier] = useState<string | null>(null);

  const kpis = calcKpis(projects);
  const kpiItems = [
    { label: "Eficiência Operacional", value: kpis.eficiencia, change: kpis.eficienciaChange, positive: true },
    { label: "Redução de Atrasos", value: kpis.reducao, change: kpis.reducaoChange, positive: true },
    { label: "Economia Prevista", value: kpis.economia, change: kpis.economiaChange, positive: true },
    { label: "Fornecedores Críticos", value: kpis.criticos, change: kpis.criticosChange, positive: Number(kpis.criticos) <= 2 },
  ];

  const timeline = calcTimeline(projects);
  const riskData = calcRiskData(projects);
  const certData = calcCertData(projects);
  const supplierList = calcSuppliers(projects);

  return (
    <section id="dashboard" className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="mb-12">
          <span className="text-[10px] tracking-[0.3em] text-embraer-400 uppercase font-medium">Dashboard Executivo</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">Monitoramento Inteligente</h2>
          <p className="text-embraer-200 text-sm mt-2 max-w-xl">Acompanhe em tempo real o status dos projetos, riscos e indicadores estratégicos.</p>
          {projects.length > 4 && <span className="inline-block mt-2 text-[10px] text-cyan-embraer/60 tracking-wider">+{projects.length - 4} projetos adicionados por você</span>}
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {kpiItems.map((kpi, idx) => (
            <motion.div key={kpi.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: idx * 0.1 }} viewport={{ once: true }}
              onMouseEnter={() => setHoveredKpi(kpi.label)} onMouseLeave={() => setHoveredKpi(null)}
              className="glass-card rounded-xl p-5 cursor-default relative group"
            >
              <div className="text-[10px] tracking-wider text-embraer-200/60 uppercase mb-2">{kpi.label}</div>
              <div className="text-2xl font-bold text-white">{kpi.value}</div>
              <div className={`text-xs mt-1 ${kpi.positive ? "text-green-400" : "text-red-400"}`}>{kpi.change}</div>
              <AnimatePresence>
                {hoveredKpi === kpi.label && kpiTooltips[kpi.label] && (
                  <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }} className="absolute -bottom-2 left-0 right-0 translate-y-full z-10 px-4">
                    <div className="bg-embraer-800/95 backdrop-blur-xl border border-embraer-400/20 rounded-lg p-3 text-xs text-embraer-100 shadow-xl">{kpiTooltips[kpi.label]}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <motion.div key={`timeline-${projects.length}`} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.2 }} viewport={{ once: true }} className="glass-card rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <ChartTooltip label="Cumprimento de Cronograma" text={chartTooltips["Cumprimento de Cronograma"]} />
              <span className="text-[10px] text-embraer-200/40">% do previsto</span>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={timeline}>
                <defs><linearGradient id="colorReal" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#5a9eea" stopOpacity={0.3} /><stop offset="95%" stopColor="#5a9eea" stopOpacity={0} /></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#0a2550" />
                <XAxis dataKey="mes" stroke="#3b5998" fontSize={11} />
                <YAxis domain={[60, 105]} stroke="#3b5998" fontSize={11} />
                <RechartsTooltip contentStyle={{ background: "#041026", border: "1px solid rgba(90,158,234,0.2)", borderRadius: "8px", fontSize: "12px" }} />
                <Area type="monotone" dataKey="real" stroke="#5a9eea" fill="url(#colorReal)" strokeWidth={2} />
                <Line type="monotone" dataKey="previsto" stroke="#3b5998" strokeWidth={1.5} strokeDasharray="4 4" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div key={`risk-${projects.length}`} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.3 }} viewport={{ once: true }} className="glass-card rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <ChartTooltip label="Radar de Risco por Projeto" text={chartTooltips["Radar de Risco por Projeto"]} />
              <span className="text-[10px] text-embraer-200/40">score 0-100</span>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={riskData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#0a2550" />
                <XAxis dataKey="name" stroke="#3b5998" fontSize={11} />
                <YAxis domain={[0, 100]} stroke="#3b5998" fontSize={11} />
                <RechartsTooltip contentStyle={{ background: "#041026", border: "1px solid rgba(90,158,234,0.2)", borderRadius: "8px", fontSize: "12px" }} />
                <Bar dataKey="risco" radius={[4, 4, 0, 0]}>
                  {riskData.map((entry, idx) => (<rect key={idx} fill={entry.cor} />))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div key={`cert-${projects.length}`} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.4 }} viewport={{ once: true }} className="glass-card rounded-xl p-6">
            <div className="mb-4">
              <ChartTooltip label="Status de Certificações" text={chartTooltips["Status de Certificações"]} />
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={certData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#0a2550" />
                <XAxis type="number" domain={[0, 100]} stroke="#3b5998" fontSize={11} />
                <YAxis dataKey="name" type="category" stroke="#3b5998" fontSize={11} />
                <RechartsTooltip contentStyle={{ background: "#041026", border: "1px solid rgba(90,158,234,0.2)", borderRadius: "8px", fontSize: "12px" }} />
                <Bar dataKey="complete" stackId="a" fill="#22c55e" radius={[0, 4, 4, 0]} />
                <Bar dataKey="pending" stackId="a" fill="#3b5998" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div key={`suppliers-${projects.length}`} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.5 }} viewport={{ once: true }} className="glass-card rounded-xl p-6">
            <div className="mb-4">
              <ChartTooltip label="Fornecedores" text={chartTooltips["Fornecedores"]} />
            </div>
            <div className="space-y-3">
              {supplierList.length === 0 && <p className="text-xs text-embraer-200/40">Nenhum fornecedor cadastrado.</p>}
              {supplierList.map((s) => (
                <div key={s.name} onMouseEnter={() => setHoveredSupplier(s.name)} onMouseLeave={() => setHoveredSupplier(null)}
                  className="flex items-center justify-between py-2 border-b border-white/5 last:border-0 relative cursor-default"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${s.status === "crítico" ? "bg-red-400" : s.status === "alerta" ? "bg-yellow-400" : "bg-green-400"}`} />
                    <span className="text-sm text-embraer-100 truncate">{s.name}</span>
                    <InfoBadge text={supplierTooltips[s.status]} />
                  </div>
                  <div className="flex items-center gap-4 flex-shrink-0">
                    <span className="text-xs text-embraer-200/60">{s.projetos} proj.</span>
                    <span className={`text-xs font-medium ${s.risco > 70 ? "text-red-400" : s.risco > 40 ? "text-yellow-400" : "text-green-400"}`}>{s.risco}%</span>
                  </div>
                  <AnimatePresence>
                    {hoveredSupplier === s.name && (
                      <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }} className="absolute -bottom-2 left-0 translate-y-full z-20">
                        <div className="bg-embraer-800/95 backdrop-blur-xl border border-embraer-400/20 rounded-lg p-2.5 text-[11px] text-embraer-100 shadow-xl whitespace-nowrap">
                          Score de risco: {s.risco}% — {s.status === "crítico" ? "Crítico" : s.status === "alerta" ? "Alerta" : "Estável"}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
