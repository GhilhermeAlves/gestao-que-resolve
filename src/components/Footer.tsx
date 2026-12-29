"use client";

import { ArrowUpRight, Instagram, Mail, MapPin, MessageCircle } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import { BrandEmblem } from "./BrandLogo";

export function Footer() {
  return (
    <footer
      id="contato"
      className="relative overflow-hidden border-t border-white/10 bg-[#050507] pt-20 pb-24 sm:pb-12"
    >
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[#FFD600]/[0.07] blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 pb-14 lg:grid-cols-12">
          {/* Coluna Marca */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <BrandEmblem className="h-12 w-12" variant="yellow-on-dark" />
              <div>
                <p className="font-display text-lg font-black tracking-tight text-white">
                  {SITE_CONFIG.brand.shortName}
                </p>
                <p className="font-mono text-[10px] tracking-[0.38em] text-[#FFD600]">
                  {SITE_CONFIG.brand.tagline}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-zinc-400">
              {SITE_CONFIG.brand.slogan}
            </p>
            <p className="mt-3 text-xs text-zinc-500">
              {SITE_CONFIG.brand.owner} — {SITE_CONFIG.brand.ownerRole}
            </p>
          </div>

          {/* Coluna Contato */}
          <div className="lg:col-span-4">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#FFD600]">
              Fale com a gente
            </p>
            <ul className="mt-4 space-y-3 text-sm text-zinc-300">
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#FFD600]"
                >
                  <MessageCircle className="h-4 w-4 text-[#FFD600]" />
                  <span>WhatsApp {SITE_CONFIG.contact.whatsappDisplay}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#FFD600]"
                >
                  <Instagram className="h-4 w-4 text-[#FFD600]" />
                  <span>{SITE_CONFIG.contact.instagramHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#FFD600]"
                >
                  <Mail className="h-4 w-4 text-[#FFD600]" />
                  <span>{SITE_CONFIG.contact.email}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Coluna Endereço */}
          <div className="lg:col-span-3">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#FFD600]">
              Endereço
            </p>
            <a
              href={SITE_CONFIG.links.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300 transition-colors hover:text-[#FFD600]"
            >
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD600]" />
              <span>
                {SITE_CONFIG.contact.addressLine1}
                <br />
                {SITE_CONFIG.contact.addressLine2}
              </span>
            </a>
            <p className="mt-3 text-xs text-zinc-500">{SITE_CONFIG.contact.coverage}</p>
          </div>
        </div>

        {/* Wordmark Monumental */}
        <div className="border-y border-white/10 py-8 text-center">
          <p className="font-display text-[clamp(2.2rem,8.4vw,7.4rem)] font-black uppercase leading-[0.88] tracking-[-0.045em] text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.16)] transition-colors hover:[-webkit-text-stroke:1.5px_rgba(255,214,0,0.65)]">
            GESTÃO QUE RESOLVE
          </p>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.55em] text-[#FFD600] sm:text-xs">
            FACILITIES
          </p>
        </div>

        {/* Base legal */}
        <div className="mt-7 flex flex-col items-start justify-between gap-4 text-[11px] leading-relaxed text-zinc-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.brand.name}. Todos os direitos reservados.
          </p>
          <p className="max-w-xl sm:text-right">
            Avisos de transparência: serviços de BPO, Licitação, Legalização e Segurança do
            Trabalho não substituem contador ou advogado, não garantem vitória em licitações nem
            prazos de órgãos públicos/INPI; taxas oficiais à parte.
          </p>
        </div>
      </div>
    </footer>
  );
}
