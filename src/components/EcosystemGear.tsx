"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, Globe, Wallet, Landmark, Building2, HardHat, CheckCircle2 } from "lucide-react";
import { BrandEmblem } from "./BrandLogo";
import { useSound } from "@/context/SoundContext";

const NODES = [
  {
    id: "gestao",
    title: "Gestão & IA",
    codes: "01 · 02 · 03 · 04",
    description:
      "Consultoria prática, cursos para equipe e Ana, sua secretária digital no WhatsApp 24/7 com manutenção mensal.",
    icon: Compass,
    angle: -90,
  },
  {
    id: "digital",
    title: "Sites & Digital",
    codes: "05 · 06 · 07 · 08",
    description:
      "Sites em 5, 7 ou 10 dias, hospedagem/domínio no seu nome, catálogos em PDF e gestão de redes sociais e influenciadores.",
    icon: Globe,
    angle: -30,
  },
  {
    id: "rotina",
    title: "Rotina & Proteção",
    codes: "09 · 10 · 11 · 12",
    description:
      "Mentoria digital 50+, BPO financeiro direto ao ponto, registro de marca no INPI e certificado digital CPF/CNPJ.",
    icon: Wallet,
    angle: 30,
  },
  {
    id: "publico",
    title: "Marca & Poder Público",
    codes: "13 · 14",
    description:
      "Identidade visual pronta para gráfica e Empresa em Dia com alertas de 30, 15 e 7 dias para licitar e receber emendas.",
    icon: Landmark,
    angle: 90,
  },
  {
    id: "legal",
    title: "Legalização",
    codes: "15",
    description:
      "Abertura, alterações contratuais, alvarás, regularização e encerramento conduzidos com parceiro especializado.",
    icon: Building2,
    angle: 150,
  },
  {
    id: "sst",
    title: "Segurança do Trabalho",
    codes: "16",
    description:
      "Apoio preventivo, organização documental e encaminhamento técnico com profissional habilitado do ecossistema.",
    icon: HardHat,
    angle: 210,
  },
];

export function EcosystemGear() {
  const [activeId, setActiveId] = useState(NODES[0].id);
  const { playTick } = useSound();

  const activeNode = NODES.find((n) => n.id === activeId) ?? NODES[0];
  const gearRotation = activeNode.angle + 90;

  return (
    <section
      id="ecossistema"
      className="relative overflow-hidden border-y border-white/8 bg-[#0B0B10] py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFD600]/[0.06] blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Texto e detalhe da frente selecionada */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#FFD600]">
              05 · Ecossistema Integrado
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.3rem)] font-black leading-[1.04] tracking-[-0.03em] text-white">
              Sua empresa no centro. <span className="text-[#FFD600]">Tudo conectado.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              Você fala com quem entende o todo — e nosso ecossistema de especialistas entra em
              ação em cada área, com atendimento humano de verdade.
            </p>

            {/* Seletor em lista (excelente no mobile e complementar no desktop) */}
            <div className="mt-7 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2">
              {NODES.map((node) => {
                const isActive = node.id === activeId;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => {
                      playTick();
                      setActiveId(node.id);
                    }}
                    className={`rounded-xl border px-3 py-2.5 text-left transition-all ${
                      isActive
                        ? "border-[#FFD600] bg-[#FFD600]/12 text-[#FFD600]"
                        : "border-white/10 bg-white/[0.02] text-zinc-300 hover:border-white/25"
                    }`}
                  >
                    <p className="font-mono text-[9px] uppercase tracking-wider opacity-75">
                      {node.codes}
                    </p>
                    <p className="mt-0.5 font-display text-xs font-bold">{node.title}</p>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 rounded-2xl border border-[#FFD600]/30 bg-[#121218] p-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeNode.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                >
                  <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-widest text-[#FFD600]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Serviços {activeNode.codes}</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-black text-white">
                    {activeNode.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                    {activeNode.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Diagrama radial da engrenagem */}
          <div className="flex items-center justify-center lg:col-span-7">
            <div className="relative h-[340px] w-[340px] sm:h-[440px] sm:w-[440px]">
              {/* Órbitas pontilhadas */}
              <div className="absolute inset-6 rounded-full border border-dashed border-[#FFD600]/25" />
              <div className="absolute inset-16 rounded-full border border-white/10" />

              {/* Engrenagem central */}
              <div className="absolute left-1/2 top-1/2 flex h-36 w-36 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[#FFD600]/45 bg-[#09090D] shadow-[0_0_60px_rgba(255,214,0,0.22)] sm:h-44 sm:w-44">
                <BrandEmblem className="h-20 w-20 sm:h-24 sm:w-24" rotation={gearRotation} />
                <span className="mt-1 font-mono text-[8px] font-bold uppercase tracking-[0.22em] text-[#FFD600]">
                  Sua Empresa
                </span>
              </div>

              {/* Satélites clicáveis */}
              {NODES.map((node) => {
                const Icon = node.icon;
                const isActive = node.id === activeId;
                const rad = (node.angle * Math.PI) / 180;
                const radiusPct = 42;
                const left = 50 + radiusPct * Math.cos(rad);
                const top = 50 + radiusPct * Math.sin(rad);

                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => {
                      playTick();
                      setActiveId(node.id);
                    }}
                    data-cursor="EXPLORAR"
                    style={{ left: `${left}%`, top: `${top}%` }}
                    className={`absolute flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-2xl border transition-all duration-300 sm:h-[72px] sm:w-[72px] ${
                      isActive
                        ? "z-20 scale-115 border-[#FFD600] bg-[#FFD600] text-[#09090B] shadow-[0_0_32px_rgba(255,214,0,0.5)]"
                        : "z-10 border-white/15 bg-[#14141A] text-[#FFD600] hover:scale-105 hover:border-[#FFD600]/65"
                    }`}
                    aria-label={node.title}
                  >
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                    <span className="mt-1 hidden font-mono text-[8px] font-bold leading-none sm:block">
                      {node.codes.split(" ")[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
