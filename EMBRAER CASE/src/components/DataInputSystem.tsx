"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useData, type ProjectData } from "@/lib/store";

function FieldInfo({ text }: { text: string }) {
  const [hover, setHover] = useState(false);
  return (
    <span className="relative inline-flex items-center ml-1.5" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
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

export default function DataInputSystem() {
  const { projects, addProject, updateProject, removeProject } = useData();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", deadline: "", supplier: "", riskLevel: "", predictedDelay: "", estimatedCost: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field: string, value: string) => setForm((prev) => ({ ...prev, [field]: value }));

  const resetForm = () => { setForm({ name: "", deadline: "", supplier: "", riskLevel: "", predictedDelay: "", estimatedCost: "" }); setEditingId(null); };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.supplier) return;
    const risk = Math.min(100, Math.max(0, Number(form.riskLevel) || 50));
    const delay = Math.max(0, Number(form.predictedDelay) || 0);
    const cost = Math.max(0, Number(form.estimatedCost) || 1000000);

    if (editingId) {
      updateProject(editingId, {
        name: form.name, deadline: form.deadline || "2027-12-31", supplier: form.supplier,
        riskLevel: risk, predictedDelay: delay, estimatedCost: cost,
        status: risk >= 70 ? "delayed" as const : risk >= 40 ? "at-risk" as const : "on-track" as const,
      });
    } else {
      addProject({
        id: `user-${Date.now()}`, name: form.name, deadline: form.deadline || "2027-12-31",
        supplier: form.supplier, riskLevel: risk, predictedDelay: delay, estimatedCost: cost,
        status: risk >= 70 ? "delayed" as const : risk >= 40 ? "at-risk" as const : "on-track" as const,
        certifications: ["FAA", "EASA"],
      });
    }

    resetForm();
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); document.getElementById("dashboard")?.scrollIntoView({ behavior: "smooth" }); }, 800);
  };

  const startEdit = (p: ProjectData) => {
    setForm({ name: p.name, deadline: p.deadline, supplier: p.supplier, riskLevel: String(p.riskLevel), predictedDelay: String(p.predictedDelay), estimatedCost: String(p.estimatedCost) });
    setEditingId(p.id);
    document.getElementById("form-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="mb-12">
          <span className="text-[10px] tracking-[0.3em] text-cyan-embraer uppercase font-medium">Gestão de Dados</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">Alimente o Sistema com Dados</h2>
          <p className="text-embraer-200 text-sm mt-2 max-w-xl">Insira, edite ou remova projetos. A IA processa instantaneamente e atualiza todos os indicadores do dashboard.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div id="form-section" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="glass-card rounded-xl p-6">
            <h3 className="text-sm font-medium text-white mb-5">{editingId ? "Editar Projeto" : "Novo Projeto"}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs text-embraer-200/60 block mb-1.5">Nome do Projeto<FieldInfo text="Identificação do projeto aeroespacial. Esse nome aparecerá nos gráficos, relatórios e alertas gerados pela IA." /></label>
                <input type="text" value={form.name} onChange={(e) => handleChange("name", e.target.value)} placeholder="Ex: E-Jet E4" required
                  className="w-full bg-embraer-800/50 border border-white/5 rounded-lg px-4 py-2.5 text-sm text-white placeholder-embraer-200/20 focus:outline-none focus:border-embraer-400/30 transition-colors" />
              </div>
              <div>
                <label className="text-xs text-embraer-200/60 block mb-1.5">Prazo<FieldInfo text="Data limite para conclusão do projeto. A IA calcula a folga do cronograma e alerta se houver risco de estouro de prazo." /></label>
                <input type="text" value={form.deadline} onChange={(e) => handleChange("deadline", e.target.value)} placeholder="Ex: 2027-06-30"
                  className="w-full bg-embraer-800/50 border border-white/5 rounded-lg px-4 py-2.5 text-sm text-white placeholder-embraer-200/20 focus:outline-none focus:border-embraer-400/30 transition-colors" />
              </div>
              <div>
                <label className="text-xs text-embraer-200/60 block mb-1.5">Fornecedor<FieldInfo text="Empresa parceira responsável por entregar componentes ou serviços. A IA monitora o histórico de cada fornecedor para prever atrasos." /></label>
                <input type="text" value={form.supplier} onChange={(e) => handleChange("supplier", e.target.value)} placeholder="Ex: Delta Aerospace" required
                  className="w-full bg-embraer-800/50 border border-white/5 rounded-lg px-4 py-2.5 text-sm text-white placeholder-embraer-200/20 focus:outline-none focus:border-embraer-400/30 transition-colors" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-embraer-200/60 block mb-1.5">Nível de Risco (0-100)<FieldInfo text="Score que indica a probabilidade de atraso. Quanto maior o número, maior o risco. A IA usa esse dado para calcular alertas e recomendações." /></label>
                  <input type="number" value={form.riskLevel} onChange={(e) => handleChange("riskLevel", e.target.value)} placeholder="72" min="0" max="100"
                    className="w-full bg-embraer-800/50 border border-white/5 rounded-lg px-4 py-2.5 text-sm text-white placeholder-embraer-200/20 focus:outline-none focus:border-embraer-400/30 transition-colors" />
                </div>
                <div>
                  <label className="text-xs text-embraer-200/60 block mb-1.5">Atraso Previsto (dias)<FieldInfo text="Quantidade de dias de atraso estimados para o projeto. A IA usa esse valor para calcular o impacto financeiro e recomendar ações corretivas." /></label>
                  <input type="number" value={form.predictedDelay} onChange={(e) => handleChange("predictedDelay", e.target.value)} placeholder="14" min="0"
                    className="w-full bg-embraer-800/50 border border-white/5 rounded-lg px-4 py-2.5 text-sm text-white placeholder-embraer-200/20 focus:outline-none focus:border-embraer-400/30 transition-colors" />
                </div>
              </div>
              <div>
                <label className="text-xs text-embraer-200/60 block mb-1.5">Custo Estimado (US$)<FieldInfo text="Orçamento total previsto para o projeto em dólares. A IA calcula a economia potencial com base na redução de atrasos e otimização de recursos." /></label>
                <input type="number" value={form.estimatedCost} onChange={(e) => handleChange("estimatedCost", e.target.value)} placeholder="4800000" min="0"
                  className="w-full bg-embraer-800/50 border border-white/5 rounded-lg px-4 py-2.5 text-sm text-white placeholder-embraer-200/20 focus:outline-none focus:border-embraer-400/30 transition-colors" />
              </div>
              <div className="flex gap-3">
                <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-embraer-500 to-embraer-400 text-white text-sm font-medium hover:shadow-lg hover:shadow-embraer-500/25 transition-shadow">
                  {editingId ? "Atualizar Projeto" : "Adicionar ao Dashboard"}
                </motion.button>
                {editingId && (
                  <motion.button type="button" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={resetForm}
                    className="px-4 py-3 rounded-xl border border-white/10 text-embraer-200 text-sm hover:bg-white/5 transition-colors">
                    Cancelar
                  </motion.button>
                )}
              </div>
            </form>
            {submitted && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 p-3 rounded-lg bg-green-500/10 border border-green-400/20 text-green-400 text-xs text-center">
                {editingId ? "Projeto atualizado!" : "Projeto adicionado!"} Redirecionando para o dashboard...
              </motion.div>
            )}
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.1 }} viewport={{ once: true }} className="glass-card rounded-xl p-6">
            <h3 className="text-sm font-medium text-white mb-4">Projetos Ativos ({projects.length})</h3>
            <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
              {projects.map((p) => (
                <div key={p.id} className="flex items-center justify-between p-3 rounded-lg bg-embraer-800/30 border border-white/5 group">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${p.status === "delayed" ? "bg-red-400" : p.status === "at-risk" ? "bg-yellow-400" : "bg-green-400"}`} />
                      <span className="text-sm text-white truncate">{p.name}</span>
                    </div>
                    <div className="flex items-center gap-3 mt-1 text-[10px] text-embraer-200/40">
                      <span>{p.supplier}</span>
                      <span>Risco: {p.riskLevel}%</span>
                      <span>{p.predictedDelay}d atraso</span>
                    </div>
                  </div>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                    <button onClick={() => startEdit(p)} className="w-7 h-7 rounded-md bg-embraer-700/50 hover:bg-embraer-600/50 flex items-center justify-center text-[10px] text-embraer-200 transition-colors" title="Editar">✎</button>
                    <button onClick={() => removeProject(p.id)} className="w-7 h-7 rounded-md bg-red-500/10 hover:bg-red-500/20 flex items-center justify-center text-[10px] text-red-400 transition-colors" title="Remover">✕</button>
                  </div>
                </div>
              ))}
              {projects.length === 0 && <p className="text-xs text-embraer-200/40 text-center py-8">Nenhum projeto cadastrado.</p>}
            </div>
            <div className="mt-4 pt-3 border-t border-white/5">
              <div className="flex items-center gap-4 text-[10px] text-embraer-200/30">
                <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-green-400" /> On Track</span>
                <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-yellow-400" /> Em Risco</span>
                <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-red-400" /> Atrasado</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
