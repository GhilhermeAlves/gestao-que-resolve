"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Plus,
  TrendingUp,
  TrendingDown,
  Wallet,
  Info,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/services";
import { useQuote } from "@/context/QuoteContext";
import { useSound } from "@/context/SoundContext";
import { ServiceIcon } from "./ServiceIcon";

function SpotlightCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [spot, setSpot] = useState({ x: -200, y: -200, active: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => setSpot((prev) => ({ ...prev, active: false }))}
      className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-[#111116] p-6 transition-colors duration-300 hover:border-[#FFD600]/45 sm:p-7 ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spot.x}px ${spot.y}px, rgba(255,214,0,0.12), transparent 65%)`,
        }}
      />
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </div>
  );
}

export function ProtagonistsBento() {
  const { isSelected, toggleService, openDrawer } = useQuote();
  const { playTick } = useSound();

  const consultoria = SERVICES.find((s) => s.id === 1)!;
  const sites = SERVICES.find((s) => s.id === 5)!;
  const bpo = SERVICES.find((s) => s.id === 10)!;
  const legalizacao = SERVICES.find((s) => s.id === 15)!;

  const [siteTierIdx, setSiteTierIdx] = useState(1); // Profissional 7 dias default
  const [checkedSteps, setCheckedSteps] = useState<number[]>([0, 1]);

  const toggleStep = (idx: number) => {
    playTick();
    setCheckedSteps((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const siteTiers = sites.siteTiers ?? [];
  const activeTier = siteTiers[siteTierIdx];
  const progressPct = siteTierIdx === 0 ? 50 : siteTierIdx === 1 ? 75 : 100;

  const renderCardFooter = (service: ServiceItem) => {
    const selected = isSelected(service.id);
    return (
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-white/8 pt-4">
        <button
          type="button"
          onClick={() => openDrawer(service)}
          data-cursor="VER ESCOPO"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-200 transition-colors hover:text-[#FFD600]"
        >
          <span>Ver escopo completo</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={() => toggleService(service.id)}
          data-cursor={selected ? "REMOVIDO" : "INCLUIR"}
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-bold transition-all ${
            selected
              ? "bg-[#FFD600] text-[#09090B]"
              : "border border-white/15 bg-white/[0.04] text-zinc-200 hover:border-[#FFD600]/60 hover:text-[#FFD600]"
          }`}
        >
          {selected ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
          <span>{selected ? "No orçamento" : "Incluir"}</span>
        </button>
      </div>
    );
  };

  return (
    <section
      id="destaques"
      className="relative overflow-hidden bg-[#070709] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#FFD600]">
              02 · Os 4 Protagonistas
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4.2vw,3.5rem)] font-black leading-[1.03] tracking-[-0.03em] text-white">
              Por onde a maioria das empresas <span className="text-[#FFD600]">começa</span>.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Quatro soluções de maior impacto imediato para organizar a casa, vender mais online,
            dominar o caixa e manter tudo regularizado.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {/* 1. Consultoria de Gestão */}
          <SpotlightCard>
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFD600] text-[#09090B]">
                  <ServiceIcon name={consultoria.iconName} className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FFD600]">
                    Serviço 01 · Destaque
                  </p>
                  <h3 className="font-display text-xl font-black text-white">
                    {consultoria.title}
                  </h3>
                </div>
              </div>
              <span className="rounded-full border border-[#FFD600]/30 bg-[#FFD600]/10 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-[#FFD600]">
                Sob consulta
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-zinc-300">
              {consultoria.description}
            </p>

            {/* Micro-simulação interativa: Checklist da Rotina */}
            <div className="my-6 space-y-2 rounded-2xl border border-white/8 bg-[#0A0A0E] p-4">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                Clique para testar · Checklist de ordem
              </p>
              {[
                "Rotina diária mapeada e delegada",
                "Contas e vencimentos sob controle",
                "Decisões com olhar de gestor",
              ].map((step, idx) => {
                const done = checkedSteps.includes(idx);
                return (
                  <button
                    key={step}
                    type="button"
                    onClick={() => toggleStep(idx)}
                    className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left text-xs transition-all ${
                      done
                        ? "border-[#FFD600]/45 bg-[#FFD600]/10 text-white"
                        : "border-white/8 bg-white/[0.02] text-zinc-400 hover:border-white/20"
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                        done
                          ? "border-[#FFD600] bg-[#FFD600] text-[#09090B]"
                          : "border-zinc-600"
                      }`}
                    >
                      {done && <Check className="h-3.5 w-3.5" />}
                    </span>
                    <span className="font-medium">{step}</span>
                  </button>
                );
              })}
            </div>

            {renderCardFooter(consultoria)}
          </SpotlightCard>

          {/* 2. Criação de Sites */}
          <SpotlightCard>
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFD600] text-[#09090B]">
                  <ServiceIcon name={sites.iconName} className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FFD600]">
                    Serviço 05 · Destaque
                  </p>
                  <h3 className="font-display text-xl font-black text-white">{sites.title}</h3>
                </div>
              </div>
              <span className="rounded-full border border-[#FFD600]/30 bg-[#FFD600]/10 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-[#FFD600]">
                5 · 7 · 10 dias
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-zinc-300">{sites.description}</p>

            {/* Micro-simulação interativa: Seletor de modelo */}
            <div className="my-6 rounded-2xl border border-white/8 bg-[#0A0A0E] p-4">
              <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-white/[0.04] p-1">
                {siteTiers.map((tier, idx) => (
                  <button
                    key={tier.model}
                    type="button"
                    onClick={() => {
                      playTick();
                      setSiteTierIdx(idx);
                    }}
                    className={`rounded-lg py-2 font-mono text-[11px] font-bold transition-all ${
                      siteTierIdx === idx
                        ? "bg-[#FFD600] text-[#09090B]"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {tier.model}
                  </button>
                ))}
              </div>

              {activeTier && (
                <div className="mt-4">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-xs font-semibold text-white">{activeTier.highlight}</p>
                      <p className="mt-0.5 text-[11px] text-zinc-400">
                        Pagamento facilitado — a gente negocia com você.
                      </p>
                    </div>
                    <span className="font-display text-2xl font-black tabular-nums text-[#FFD600]">
                      {activeTier.delivery}
                    </span>
                  </div>
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      animate={{ width: `${progressPct}%` }}
                      transition={{ type: "spring", stiffness: 200, damping: 24 }}
                      className="h-full rounded-full bg-[#FFD600]"
                    />
                  </div>
                </div>
              )}
            </div>

            {renderCardFooter(sites)}
          </SpotlightCard>

          {/* 3. BPO Financeiro */}
          <SpotlightCard>
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFD600] text-[#09090B]">
                  <ServiceIcon name={bpo.iconName} className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FFD600]">
                    Serviço 10 · Destaque
                  </p>
                  <h3 className="font-display text-xl font-black text-white">{bpo.title}</h3>
                </div>
              </div>
              <span className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-wider text-zinc-300">
                Fluxo Real
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-zinc-300">{bpo.description}</p>

            {/* Micro-simulação: Entrou · Saiu · Sobrou */}
            <div className="my-6 rounded-2xl border border-white/8 bg-[#0A0A0E] p-4">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                Relatório ilustrativo mensal · linguagem direta
              </p>
              <div className="grid grid-cols-3 gap-2.5">
                <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.06] p-3">
                  <div className="flex items-center gap-1 text-[10px] font-bold uppercase text-emerald-400">
                    <TrendingUp className="h-3 w-3" />
                    <span>Entrou</span>
                  </div>
                  <div className="mt-2 h-2 w-full rounded-full bg-emerald-500/20">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "86%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="h-full rounded-full bg-emerald-400"
                    />
                  </div>
                </div>

                <div className="rounded-xl border border-rose-500/20 bg-rose-500/[0.06] p-3">
                  <div className="flex items-center gap-1 text-[10px] font-bold uppercase text-rose-400">
                    <TrendingDown className="h-3 w-3" />
                    <span>Saiu</span>
                  </div>
                  <div className="mt-2 h-2 w-full rounded-full bg-rose-500/20">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "54%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.12, ease: "easeOut" }}
                      className="h-full rounded-full bg-rose-400"
                    />
                  </div>
                </div>

                <div className="rounded-xl border border-[#FFD600]/35 bg-[#FFD600]/[0.08] p-3">
                  <div className="flex items-center gap-1 text-[10px] font-bold uppercase text-[#FFD600]">
                    <Wallet className="h-3 w-3" />
                    <span>Sobrou</span>
                  </div>
                  <div className="mt-2 h-2 w-full rounded-full bg-[#FFD600]/20">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "68%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.24, ease: "easeOut" }}
                      className="h-full rounded-full bg-[#FFD600]"
                    />
                  </div>
                </div>
              </div>
              <p className="mt-3 flex items-center gap-1.5 text-[11px] text-zinc-500">
                <Info className="h-3.5 w-3.5 shrink-0 text-[#FFD600]" />
                <span>Não substitui o contador. Cuida da sua rotina financeira.</span>
              </p>
            </div>

            {renderCardFooter(bpo)}
          </SpotlightCard>

          {/* 4. Legalização de Empresas */}
          <SpotlightCard className="border-[#FFD600]/30">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFD600] text-[#09090B]">
                  <ServiceIcon name={legalizacao.iconName} className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FFD600]">
                    Serviço 15 · Novo
                  </p>
                  <h3 className="font-display text-xl font-black text-white">
                    {legalizacao.title}
                  </h3>
                </div>
              </div>
              <span className="rounded-full bg-[#FFD600] px-2.5 py-1 font-mono text-[9px] font-black uppercase tracking-wider text-[#09090B]">
                Novo
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-zinc-300">
              {legalizacao.description}
            </p>

            {/* Trilha visual do ciclo */}
            <div className="my-6 rounded-2xl border border-white/8 bg-[#0A0A0E] p-4">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                Ciclo cadastral completo
              </p>
              <div className="flex flex-wrap gap-2">
                {["Abertura", "Alterações", "Alvarás", "Regularização", "Encerramento"].map(
                  (stage, i) => (
                    <span
                      key={stage}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#FFD600]/30 bg-[#FFD600]/[0.07] px-3 py-1.5 text-[11px] font-semibold text-white"
                    >
                      <span className="font-mono text-[10px] text-[#FFD600]">0{i + 1}</span>
                      <span>{stage}</span>
                    </span>
                  )
                )}
              </div>
              <a
                href="#legalizacao"
                className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#FFD600] hover:underline"
              >
                <span>Ver faixa completa de legalização ↓</span>
              </a>
            </div>

            {renderCardFooter(legalizacao)}
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
