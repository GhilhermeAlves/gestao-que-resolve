"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Download, ArrowUpRight, FileText, Sparkles } from "lucide-react";
import { BrandEmblem } from "./BrandLogo";
import { SITE_CONFIG } from "@/config/site";
import { useSound } from "@/context/SoundContext";

export function CatalogDownload() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const { playLock } = useSound();

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 16,
      ry: (px - 0.5) * 18,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });

  return (
    <section
      id="catalogo"
      className="relative overflow-hidden border-t border-white/8 bg-[#0A0A0E] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 rounded-3xl border border-white/10 bg-[#111116] p-7 sm:p-12 lg:grid-cols-12">
          {/* Mockup 3D do Catálogo PDF Oficial */}
          <div className="flex justify-center lg:col-span-5">
            <div
              ref={cardRef}
              onMouseMove={handleMove}
              onMouseLeave={resetTilt}
              data-cursor="3D PDF"
              style={{ perspective: "1200px" }}
              className="w-full max-w-[310px]"
            >
              <motion.div
                animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="relative overflow-hidden rounded-2xl border border-black/15 bg-white p-6 text-[#09090B] shadow-[0_35px_80px_rgba(0,0,0,0.65)]"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Brilho especular acompanhando o mouse */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-45 transition-opacity"
                  style={{
                    background: `radial-gradient(240px circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,214,0,0.45), transparent 70%)`,
                  }}
                />

                <div className="relative z-10 flex flex-col items-center">
                  <BrandEmblem variant="official-box" className="w-40" />

                  <div className="mt-5 text-center">
                    <p className="font-display text-lg font-black tracking-tight text-[#09090B]">
                      Catálogo de serviços
                    </p>
                    <p className="mt-0.5 text-xs font-bold text-zinc-700">
                      15 serviços oficiais · PDF completo
                    </p>
                    <div className="mx-auto my-3 h-1 w-12 rounded-full bg-[#FFD600]" />
                    <p className="text-[11px] leading-snug text-zinc-600">
                      Preço sob consulta em todos os serviços. Preço justo e qualidade em primeiro
                      lugar.
                    </p>
                  </div>

                  <div className="mt-5 w-full rounded-lg border-l-4 border-[#FFD600] bg-[#FFF8CC] p-2.5 text-left text-[10px] leading-snug text-zinc-800">
                    <strong>Edição 8 páginas</strong> · inclui Legalização de Empresas e Empresa em
                    Dia para Licitar.
                  </div>

                  <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-500">
                    Uberlândia · MG
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Copy e botões */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FFD600]/35 bg-[#FFD600]/10 px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFD600]">
              <FileText className="h-3.5 w-3.5" />
              <span>Material Oficial</span>
            </span>

            <h2 className="mt-5 font-display text-[clamp(1.9rem,4vw,3.15rem)] font-black leading-[1.06] tracking-[-0.03em] text-white">
              Prefere compartilhar no WhatsApp ou imprimir? <span className="text-[#FFD600]">Baixe o catálogo.</span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              Tenha o catálogo oficial em PDF sempre à mão para consultar todos os serviços,
              prazos de sites, diferenciais de licitação e legalização — e mostrar para sócios ou
              equipe.
            </p>

            <div className="mt-7 flex flex-wrap gap-3.5">
              <a
                href={SITE_CONFIG.links.catalogPdf}
                download="Catalogo-Gestao-que-Resolve-Facilities.pdf"
                onClick={() => playLock()}
                data-cursor="BAIXAR PDF"
                className="btn-sheen inline-flex items-center gap-2.5 rounded-full bg-[#FFD600] px-7 py-4 text-sm font-black text-[#09090B] shadow-[0_0_32px_rgba(255,214,0,0.28)] transition-transform hover:scale-[1.03]"
              >
                <Download className="h-4 w-4" />
                <span>Baixar catálogo oficial (PDF)</span>
              </a>

              <a
                href="#orcamento"
                className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.04] px-6 py-4 text-sm font-semibold text-white transition-colors hover:border-[#FFD600] hover:text-[#FFD600]"
              >
                <Sparkles className="h-4 w-4 text-[#FFD600]" />
                <span>Agendar 1ª consultoria grátis</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
              Nota: o serviço #16 (Técnico de Segurança do Trabalho) já está incluso nesta página
              e será adicionado à próxima edição do PDF.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
