"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ShoppingBag, X } from "lucide-react";
import { useQuote } from "@/context/QuoteContext";

export function FloatingQuoteBar() {
  const { selectedIds, clearAll } = useQuote();

  return (
    <AnimatePresence>
      {selectedIds.length > 0 && (
        <motion.div
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ type: "spring", stiffness: 280, damping: 28 }}
          className="fixed bottom-5 left-1/2 z-40 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center justify-between gap-3 rounded-full border border-[#FFD600]/60 bg-[#0D0D12]/94 px-4 py-2.5 shadow-[0_18px_50px_rgba(0,0,0,0.65)] backdrop-blur-xl"
        >
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFD600] text-[#09090B]">
              <ShoppingBag className="h-4 w-4" />
            </span>
            <div className="leading-tight">
              <p className="text-xs font-extrabold text-white">
                {selectedIds.length}{" "}
                {selectedIds.length === 1 ? "serviço selecionado" : "serviços selecionados"}
              </p>
              <p className="font-mono text-[9px] uppercase tracking-wider text-[#FFD600]">
                Pronto p/ enviar no WhatsApp
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={clearAll}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 text-zinc-400 transition-colors hover:text-white"
              aria-label="Limpar seleção"
            >
              <X className="h-3.5 w-3.5" />
            </button>
            <a
              href="#orcamento"
              className="inline-flex items-center gap-1 rounded-full bg-[#FFD600] px-4 py-2 text-xs font-black text-[#09090B] transition-transform hover:scale-[1.03]"
            >
              <span>Finalizar</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
