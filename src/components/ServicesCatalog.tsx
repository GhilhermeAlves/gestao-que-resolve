"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Plus, Check, ArrowUpRight, X } from "lucide-react";
import {
  SERVICES,
  SERVICE_CATEGORIES,
  type ServiceCategoryId,
} from "@/data/services";
import { useQuote } from "@/context/QuoteContext";
import { useSound } from "@/context/SoundContext";
import { ServiceIcon } from "./ServiceIcon";

export function ServicesCatalog() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategoryId>("todos");
  const [query, setQuery] = useState("");
  const { isSelected, toggleService, openDrawer } = useQuote();
  const { playTick } = useSound();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICES.filter((s) => {
      const matchCat = activeCategory === "todos" || s.category === activeCategory;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.categoryLabel.toLowerCase().includes(q) ||
        s.code.includes(q)
      );
    });
  }, [activeCategory, query]);

  return (
    <section
      id="servicos"
      className="relative overflow-hidden bg-[#070709] py-24 sm:py-32"
    >
      <div className="bg-arch-grid pointer-events-none absolute inset-0 opacity-25" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#FFD600]">
              04 · Catálogo Completo
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4.5vw,3.75rem)] font-black leading-[1.02] tracking-[-0.03em] text-white">
              Os <span className="text-[#FFD600]">16 serviços</span> em um só lugar.
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-zinc-400 sm:text-base">
              Preço sob consulta em todos os serviços. Clique em qualquer cartão para ler o escopo
              completo ou marque os que você precisa para montar seu orçamento no WhatsApp.
            </p>
          </div>

          {/* Busca instantânea */}
          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar serviço (ex: site, INPI, SST)..."
              className="w-full rounded-full border border-white/12 bg-[#111116] py-2.5 pl-10 pr-9 text-xs text-white placeholder-zinc-500 outline-none transition-colors focus:border-[#FFD600]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
                aria-label="Limpar busca"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Abas com indicador deslizante layoutId */}
        <div className="mt-10 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]">
          {SERVICE_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  playTick();
                  setActiveCategory(cat.id);
                }}
                className={`relative shrink-0 rounded-full px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] transition-colors ${
                  active ? "text-[#09090B]" : "text-zinc-400 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="catalog-active-tab"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#FFD600]"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Grade de cards */}
        <motion.div layout className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((service) => {
              const selected = isSelected(service.id);
              return (
                <motion.article
                  key={service.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.28 }}
                  className={`group relative flex flex-col overflow-hidden rounded-2xl border p-5 transition-all duration-300 ${
                    selected
                      ? "border-[#FFD600] bg-[#16161D] shadow-[0_0_28px_rgba(255,214,0,0.16)]"
                      : "border-white/10 bg-[#101015] hover:border-[#FFD600]/50 hover:bg-[#14141B]"
                  }`}
                >
                  {/* Número de fundo */}
                  <span className="pointer-events-none absolute -bottom-3 -right-1 font-display text-6xl font-black text-white/[0.03] transition-colors group-hover:text-[#FFD600]/[0.08]">
                    {service.code}
                  </span>

                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                        selected
                          ? "bg-[#FFD600] text-[#09090B]"
                          : "border border-white/10 bg-white/[0.04] text-[#FFD600] group-hover:bg-[#FFD600] group-hover:text-[#09090B]"
                      }`}
                    >
                      <ServiceIcon name={service.iconName} className="h-4.5 w-4.5" />
                    </span>

                    <div className="flex items-center gap-1.5">
                      {service.badge && (
                        <span
                          className={`rounded-full px-2 py-0.5 font-mono text-[9px] font-black uppercase tracking-wider ${
                            service.badge === "NOVO"
                              ? "bg-[#FFD600] text-[#09090B]"
                              : "border border-[#FFD600]/35 bg-[#FFD600]/10 text-[#FFD600]"
                          }`}
                        >
                          {service.badge}
                        </span>
                      )}
                      <span className="font-mono text-[10px] font-bold text-zinc-500">
                        {service.code}
                      </span>
                    </div>
                  </div>

                  <div className="relative z-10 mt-4">
                    <h3 className="font-display text-base font-extrabold leading-snug text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-zinc-400">
                      {service.summary}
                    </p>
                  </div>

                  <div className="relative z-10 mt-auto flex items-center justify-between gap-2 border-t border-white/8 pt-4">
                    <button
                      type="button"
                      onClick={() => openDrawer(service)}
                      data-cursor="DETALHES"
                      className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-300 transition-colors hover:text-[#FFD600]"
                    >
                      <span>Ver escopo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleService(service.id)}
                      data-cursor={selected ? "REMOVER" : "INCLUIR"}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold transition-all ${
                        selected
                          ? "bg-[#FFD600] text-[#09090B]"
                          : "border border-white/15 bg-white/[0.04] text-zinc-200 hover:border-[#FFD600]/60 hover:text-[#FFD600]"
                      }`}
                    >
                      {selected ? (
                        <>
                          <Check className="h-3 w-3" />
                          <span>Incluído</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-3 w-3" />
                          <span>Incluir</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="mt-10 rounded-2xl border border-dashed border-white/15 bg-[#111116] p-10 text-center">
            <p className="text-sm text-zinc-400">
              Nenhum serviço encontrado para <strong className="text-white">“{query}”</strong>.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveCategory("todos");
              }}
              className="mt-3 font-mono text-xs font-bold uppercase tracking-wider text-[#FFD600] hover:underline"
            >
              Mostrar todos os 16 serviços
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
