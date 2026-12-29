"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Check, Plus, ShieldAlert, MessageCircle, ArrowRight } from "lucide-react";
import { useQuote } from "@/context/QuoteContext";
import { buildWhatsAppUrl } from "@/config/site";
import { ServiceIcon } from "./ServiceIcon";

export function ServiceDrawer() {
  const { drawerService, closeDrawer, isSelected, toggleService } = useQuote();
  const scrollBodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    if (drawerService) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
      if (scrollBodyRef.current) {
        scrollBodyRef.current.scrollTop = 0;
      }
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [drawerService, closeDrawer]);

  const selected = drawerService ? isSelected(drawerService.id) : false;

  const waMessage = drawerService
    ? `Olá! Vim pelo site da Gestão que Resolve Facilities e quero um orçamento sob consulta para o serviço: ${drawerService.code} — ${drawerService.title}. Pode me explicar como funciona a primeira consultoria grátis?`
    : undefined;

  return (
    <AnimatePresence>
      {drawerService && (
        <>
          <motion.div
            key="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm"
          />

          <motion.aside
            key="drawer-panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 32 }}
            role="dialog"
            aria-modal="true"
            aria-label={drawerService.title}
            data-lenis-prevent
            data-lenis-prevent-wheel
            data-lenis-prevent-touch
            className="fixed inset-y-0 right-0 z-[85] flex h-[100dvh] w-full max-w-lg flex-col border-l border-white/12 bg-[#0E0E13] shadow-2xl"
          >
            {/* Header */}
            <div className="shrink-0 flex items-start justify-between gap-4 border-b border-white/10 p-6">
              <div className="flex items-center gap-3.5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFD600] text-[#09090B]">
                  <ServiceIcon name={drawerService.iconName} className="h-6 w-6" />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFD600]">
                    Serviço {drawerService.code} · {drawerService.categoryLabel}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-black leading-tight text-white">
                    {drawerService.title}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={closeDrawer}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-300 transition-colors hover:border-[#FFD600] hover:text-[#FFD600]"
                aria-label="Fechar detalhes"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Corpo rolável */}
            <div
              ref={scrollBodyRef}
              data-lenis-prevent
              data-lenis-prevent-wheel
              data-lenis-prevent-touch
              className="min-h-0 flex-1 overflow-y-auto overscroll-contain touch-pan-y p-6"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-[#FFD600]/40 bg-[#FFD600]/12 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#FFD600]">
                  Preço sob consulta
                </span>
                <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-300">
                  {drawerService.metricTag}
                </span>
                {drawerService.badge && (
                  <span className="rounded-full bg-[#FFD600] px-3 py-1 font-mono text-[10px] font-black uppercase tracking-wider text-[#09090B]">
                    {drawerService.badge}
                  </span>
                )}
              </div>

              <p className="mt-5 text-sm leading-relaxed text-zinc-200 sm:text-[15px]">
                {drawerService.description}
              </p>

              {/* Tabela de entrega de sites (Serviço 05) */}
              {drawerService.siteTiers && (
                <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-[#14141B]">
                  <div className="grid grid-cols-2 border-b border-white/10 bg-[#FFD600]/12 px-4 py-2.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#FFD600]">
                    <span>Modelo</span>
                    <span className="text-right">Entrega</span>
                  </div>
                  {drawerService.siteTiers.map((tier) => (
                    <div
                      key={tier.model}
                      className="flex items-center justify-between border-b border-white/6 px-4 py-3 last:border-b-0"
                    >
                      <div>
                        <p className="font-display text-sm font-bold text-white">{tier.model}</p>
                        <p className="text-[11px] text-zinc-400">{tier.highlight}</p>
                      </div>
                      <span className="font-mono text-sm font-bold text-[#FFD600]">
                        {tier.delivery}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Lista de entregas */}
              {drawerService.bullets && (
                <div className="mt-6">
                  <h4 className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">
                    O que está contemplado
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {drawerService.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 rounded-xl border border-white/8 bg-white/[0.025] p-3 text-xs leading-relaxed text-zinc-200 sm:text-[13px]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD600]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {drawerService.note && (
                <p className="mt-5 rounded-xl border border-[#FFD600]/25 bg-[#FFD600]/[0.07] p-3.5 text-xs text-zinc-200">
                  {drawerService.note}
                </p>
              )}

              {/* Ressalva legal / transparência */}
              {drawerService.disclaimer && (
                <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-amber-400/25 bg-amber-400/[0.06] p-4 text-xs leading-relaxed text-amber-100/90">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD600]" />
                  <p>
                    <strong className="text-[#FFD600]">Para ficar bem claro:</strong>{" "}
                    {drawerService.disclaimer}
                  </p>
                </div>
              )}

              <p className="mt-6 text-xs text-zinc-500">
                Serviço personalizado, de acordo com o seu perfil e as suas necessidades. Preço
                justo.
              </p>
            </div>

            {/* Footer fixo com ações */}
            <div className="shrink-0 flex flex-col gap-2.5 border-t border-white/10 bg-[#0B0B10] p-5">
              <button
                type="button"
                onClick={() => toggleService(drawerService.id)}
                className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-extrabold transition-all ${
                  selected
                    ? "bg-[#FFD600]/18 text-[#FFD600] border border-[#FFD600]"
                    : "border border-white/20 bg-white/[0.05] text-white hover:border-[#FFD600] hover:text-[#FFD600]"
                }`}
              >
                {selected ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Selecionado no meu orçamento (clique p/ remover)</span>
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4" />
                    <span>Adicionar ao meu orçamento personalizado</span>
                  </>
                )}
              </button>

              <a
                href={buildWhatsAppUrl(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FFD600] px-5 py-3.5 text-sm font-black text-[#09090B] transition-transform hover:scale-[1.01]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chamar no WhatsApp sobre este serviço</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
