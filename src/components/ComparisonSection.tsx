"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Bell, CheckCircle2, ArrowRight, Building2, Landmark } from "lucide-react";
import { COMPARISON_DATA, SERVICES } from "@/data/services";
import { useQuote } from "@/context/QuoteContext";

const ALERTS = [
  { days: "30 dias", label: "Aviso antecipado", color: "bg-emerald-400 text-[#09090B]" },
  { days: "15 dias", label: "Preparo documental", color: "bg-[#FFD600] text-[#09090B]" },
  { days: "7 dias", label: "Prioridade máxima", color: "bg-rose-400 text-[#09090B]" },
];

const REGISTRIES = ["CAGEF", "CAGEC", "SIGCON-MG", "SICAF"];

export function ComparisonSection() {
  const { openDrawer } = useQuote();
  const [focus, setFocus] = useState<"legalizacao" | "empresaEmDia">("empresaEmDia");

  const legalizacaoService = SERVICES.find((s) => s.id === 15)!;
  const licitarService = SERVICES.find((s) => s.id === 14)!;

  return (
    <section className="relative overflow-hidden border-b border-white/8 bg-[#0A0A0E] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#FFD600]">
            03 · Sem Confusão
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.9rem,4vw,3.2rem)] font-black leading-[1.06] tracking-[-0.03em] text-white">
            Legalização <span className="text-[#FFD600]">×</span> Empresa em Dia
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            A diferença é simples: a <strong className="text-white">Legalização</strong> cuida de
            abrir, mudar, regularizar e fechar a empresa. O{" "}
            <strong className="text-white">Empresa em Dia</strong> mantém a empresa apta a licitar
            e a receber recursos.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* Card Legalização */}
          <motion.div
            onMouseEnter={() => setFocus("legalizacao")}
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className={`flex flex-col rounded-3xl border p-7 transition-all sm:p-8 ${
              focus === "legalizacao"
                ? "border-[#FFD600] bg-[#14141A] shadow-[0_0_45px_rgba(255,214,0,0.14)]"
                : "border-white/10 bg-[#101015]"
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#FFD600]/35 bg-[#FFD600]/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#FFD600]">
                <Building2 className="h-3.5 w-3.5" />
                <span>Serviço {COMPARISON_DATA.legalizacao.code}</span>
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                {COMPARISON_DATA.legalizacao.badge}
              </span>
            </div>

            <h3 className="mt-5 font-display text-2xl font-black text-white">
              {COMPARISON_DATA.legalizacao.title}
            </h3>
            <p className="mt-2 text-sm text-zinc-400">{COMPARISON_DATA.legalizacao.subtitle}</p>

            <ul className="mt-6 space-y-3">
              {COMPARISON_DATA.legalizacao.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-zinc-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD600]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-8">
              <p className="rounded-xl border border-white/8 bg-black/40 p-3.5 text-xs text-zinc-300">
                {COMPARISON_DATA.legalizacao.footerNote}
              </p>
              <button
                type="button"
                onClick={() => openDrawer(legalizacaoService)}
                className="mt-4 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#FFD600] hover:underline"
              >
                <span>Abrir detalhes do serviço 15</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>

          {/* Card Empresa em Dia */}
          <motion.div
            onMouseEnter={() => setFocus("empresaEmDia")}
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className={`flex flex-col rounded-3xl border p-7 transition-all sm:p-8 ${
              focus === "empresaEmDia"
                ? "border-[#FFD600] bg-[#14141A] shadow-[0_0_45px_rgba(255,214,0,0.14)]"
                : "border-white/10 bg-[#101015]"
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#FFD600]/35 bg-[#FFD600]/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#FFD600]">
                <Landmark className="h-3.5 w-3.5" />
                <span>Serviço {COMPARISON_DATA.empresaEmDia.code}</span>
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                {COMPARISON_DATA.empresaEmDia.badge}
              </span>
            </div>

            <h3 className="mt-5 font-display text-2xl font-black text-white">
              {COMPARISON_DATA.empresaEmDia.title}
            </h3>
            <p className="mt-2 text-sm text-zinc-400">{COMPARISON_DATA.empresaEmDia.subtitle}</p>

            {/* Radar de alertas 30 / 15 / 7 dias */}
            <div className="mt-6 rounded-2xl border border-white/10 bg-[#0A0A0E] p-4">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                <Bell className="h-3.5 w-3.5 text-[#FFD600] animate-alert-pulse" />
                <span>Controle preventivo de vencimentos</span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {ALERTS.map((a) => (
                  <div
                    key={a.days}
                    className="rounded-xl border border-white/8 bg-white/[0.03] p-2.5 text-center"
                  >
                    <span
                      className={`inline-block rounded-md px-2 py-0.5 font-mono text-[11px] font-black ${a.color}`}
                    >
                      {a.days}
                    </span>
                    <p className="mt-1.5 text-[10px] text-zinc-400">{a.label}</p>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                {REGISTRIES.map((reg) => (
                  <span
                    key={reg}
                    className="rounded-full border border-[#FFD600]/25 bg-[#FFD600]/[0.07] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#FFD600]"
                  >
                    {reg}
                  </span>
                ))}
              </div>
            </div>

            <ul className="mt-5 space-y-2.5">
              {COMPARISON_DATA.empresaEmDia.points.slice(3).map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-zinc-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD600]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-7">
              <p className="rounded-xl border border-white/8 bg-black/40 p-3.5 text-xs text-zinc-300">
                Não promete vitória em licitação nem recebimento de emenda; não substitui contador
                nem advogado.
              </p>
              <button
                type="button"
                onClick={() => openDrawer(licitarService)}
                className="mt-4 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#FFD600] hover:underline"
              >
                <span>Abrir detalhes do serviço 14</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
