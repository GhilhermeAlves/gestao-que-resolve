"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform, type MotionValue } from "framer-motion";
import { HeartHandshake, Building2, MapPin } from "lucide-react";
import { BrandEmblem } from "./BrandLogo";

const MANIFESTO_WORDS = [
  "Você",
  "não",
  "precisa",
  "de",
  "dez",
  "fornecedores",
  "diferentes.",
  "Precisa",
  "de",
  "quem",
  "entra,",
  "olha",
  "a",
  "rotina,",
  "organiza",
  "o",
  "entrou-saiu-sobrou",
  "e",
  "resolve.",
];

function ScrubWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  // Distribui o acendimento de 0% até 85% da faixa de leitura,
  // garantindo que todas as palavras cheguem a opacity 1 com folga na tela.
  const rangeStart = (index / total) * 0.72;
  const rangeEnd = rangeStart + 0.18;
  const opacity = useTransform(progress, [rangeStart, rangeEnd], [0.28, 1], {
    clamp: true,
  });
  const isAccent = word === "resolve." || word === "entrou-saiu-sobrou";

  return (
    <>
      <motion.span
        style={{ opacity }}
        className={`inline-block transition-colors ${
          isAccent ? "text-[#FFD600]" : "text-[#FAFAFA]"
        }`}
      >
        {word}
      </motion.span>
      {index < total - 1 ? " " : ""}
    </>
  );
}

function AnimatedStat({
  target,
  prefix = "",
  suffix = "",
  label,
  sub,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  label: string;
  sub: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const start = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <div
      ref={ref}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#111116]/90 p-6 transition-all hover:border-[#FFD600]/45"
    >
      <div className="pointer-events-none absolute right-0 top-0 h-20 w-20 rounded-full bg-[#FFD600]/0 blur-2xl transition-all group-hover:bg-[#FFD600]/15" />
      <p className="font-display text-4xl font-black tabular-nums tracking-tight text-[#FFD600] sm:text-5xl">
        {prefix}
        {value}
        {suffix}
      </p>
      <p className="mt-2 font-display text-sm font-bold text-[#FAFAFA]">{label}</p>
      <p className="mt-1 text-xs leading-relaxed text-zinc-400">{sub}</p>
    </div>
  );
}

export function Manifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Progresso dedicado ao título para que 100% do texto fique claro ainda na área nobre da tela
  const { scrollYProgress: textProgress } = useScroll({
    target: textRef,
    offset: ["start 90%", "end 45%"],
  });

  const [bgGearRot, setBgGearRot] = useState(0);
  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => setBgGearRot(v * 220));
    return () => unsub();
  }, [scrollYProgress]);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/8 bg-[#0A0A0E] py-24 sm:py-32"
    >
      <div className="bg-arch-grid pointer-events-none absolute inset-0 opacity-35" />

      {/* Engrenagens monumentais em contra-rotação sincronizadas ao scroll */}
      <div className="pointer-events-none absolute -right-28 top-10 opacity-[0.06]">
        <BrandEmblem className="h-[360px] w-[360px]" rotation={bgGearRot} />
      </div>
      <div className="pointer-events-none absolute -left-24 bottom-8 opacity-[0.045]">
        <BrandEmblem className="h-[260px] w-[260px]" rotation={-bgGearRot * 1.3} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-5xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#FFD600]">
            01 · Manifesto
          </p>
          <h2
            ref={textRef}
            className="mt-5 font-display text-[clamp(2rem,4.6vw,4.15rem)] font-black leading-[1.06] tracking-[-0.03em]"
          >
            {MANIFESTO_WORDS.map((word, idx) => (
              <ScrubWord
                key={`${word}-${idx}`}
                word={word}
                index={idx}
                total={MANIFESTO_WORDS.length}
                progress={textProgress}
              />
            ))}
          </h2>
        </div>

        {/* Números animados */}
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatedStat
            target={20}
            prefix="+"
            label="Anos de gestão real"
            sub="Vivência prática em operação, rotina e tomada de decisão empresarial."
          />
          <AnimatedStat
            target={16}
            label="Soluções em um só lugar"
            sub="Da consultoria e sites ao BPO, legalização, licitações e SST."
          />
          <AnimatedStat
            target={24}
            suffix="/7"
            label="Ana no WhatsApp"
            sub="Secretária digital ativa o tempo todo para agenda, lembretes e contas."
          />
          <AnimatedStat
            target={10}
            prefix="5–"
            suffix="d"
            label="Prazo de criação de sites"
            sub="Essencial em 5 dias, Profissional em 7 dias e Catálogo em 10 dias."
          />
        </div>

        {/* Lastro real sem expor foto pessoal */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 grid gap-4 rounded-3xl border border-white/10 bg-[#121218]/90 p-6 sm:p-8 lg:grid-cols-3"
        >
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFD600]/12 text-[#FFD600]">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-sm font-bold text-white">
                Quem resolve vive operação de verdade
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                Mais de duas décadas atuando na gestão de empresas e conduzindo uma distribuidora de
                medicamentos veterinários.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFD600]/12 text-[#FFD600]">
              <HeartHandshake className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-sm font-bold text-white">
                Propósito e atendimento humano
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                Liderança prática também na gestão de uma ONG de proteção animal — disciplina,
                transparência e cuidado real com pessoas.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFD600]/12 text-[#FFD600]">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-sm font-bold text-white">
                Base em Uberlândia, alcance Brasil
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                Atendimento presencial em Uberlândia e região e remoto para todo o Brasil — do
                jeito que ficar melhor para o seu negócio.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
