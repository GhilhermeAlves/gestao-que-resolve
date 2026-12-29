"use client";

import { useMemo, useState } from "react";
import { Check, Copy, MessageCircle, Trash2, Sparkles } from "lucide-react";
import { SERVICES } from "@/data/services";
import { useQuote } from "@/context/QuoteContext";
import { useSound } from "@/context/SoundContext";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";

const PROFILES = [
  "MEI / Autônomo",
  "Pequeno negócio",
  "Médio porte",
  "Atende Poder Público",
];

const FORMATS = [
  "Presencial (Uberlândia e região)",
  "Remoto (qualquer cidade do Brasil)",
];

export function QuoteConfigurator() {
  const { selectedIds, toggleService, clearAll } = useQuote();
  const { playTick, playLock } = useSound();

  const [profile, setProfile] = useState(PROFILES[1]);
  const [format, setFormat] = useState(FORMATS[0]);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [details, setDetails] = useState("");
  const [copied, setCopied] = useState(false);

  const selectedServices = useMemo(
    () => SERVICES.filter((s) => selectedIds.includes(s.id)),
    [selectedIds]
  );

  const message = useMemo(() => {
    const lines: string[] = [
      "Olá! Vim pelo site da Gestão que Resolve Facilities e gostaria de agendar minha *1ª consultoria grátis (diagnóstico rápido)*.",
      "",
    ];

    if (name.trim()) lines.push(`*Nome:* ${name.trim()}`);
    if (company.trim()) lines.push(`*Empresa:* ${company.trim()}`);
    lines.push(`*Perfil:* ${profile}`);
    lines.push(`*Atendimento preferido:* ${format}`);

    if (selectedServices.length > 0) {
      lines.push("");
      lines.push("*Serviços de interesse:*");
      selectedServices.forEach((s) => {
        lines.push(`- ${s.code} · ${s.title}`);
      });
    } else {
      lines.push("");
      lines.push("*Serviços de interesse:* ainda quero entender qual é o melhor caminho no diagnóstico.");
    }

    if (details.trim()) {
      lines.push("");
      lines.push(`*Resumo:* ${details.trim()}`);
    }

    return lines.join("\n");
  }, [name, company, profile, format, selectedServices, details]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      playLock();
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback silencioso
    }
  };

  return (
    <section
      id="orcamento"
      className="relative overflow-hidden bg-[#070709] py-24 sm:py-32"
    >
      <div className="bg-arch-grid pointer-events-none absolute inset-0 opacity-25" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FFD600]/40 bg-[#FFD600]/10 px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFD600]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{SITE_CONFIG.offer.title} · {SITE_CONFIG.offer.badge}</span>
          </span>
          <h2 className="mt-5 font-display text-[clamp(2rem,4.5vw,3.75rem)] font-black leading-[1.03] tracking-[-0.03em] text-white">
            Monte seu diagnóstico em <span className="text-[#FFD600]">30 segundos</span>.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Marque o que você precisa e gere a mensagem pronta para o WhatsApp — primeiro a gente
            entende o seu caso e depois monta o preço justo para o seu tamanho.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Configurador */}
          <div className="space-y-6 rounded-3xl border border-white/10 bg-[#101015] p-6 sm:p-8 lg:col-span-7">
            {/* Passo 1 */}
            <div>
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFD600]">
                  01 · Selecione os serviços ({selectedIds.length})
                </p>
                {selectedIds.length > 0 && (
                  <button
                    type="button"
                    onClick={clearAll}
                    className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-zinc-400 hover:text-rose-400"
                  >
                    <Trash2 className="h-3 w-3" />
                    <span>Limpar</span>
                  </button>
                )}
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {SERVICES.map((service) => {
                  const active = selectedIds.includes(service.id);
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => toggleService(service.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
                        active
                          ? "border-[#FFD600] bg-[#FFD600] text-[#09090B]"
                          : "border-white/12 bg-white/[0.03] text-zinc-300 hover:border-[#FFD600]/55"
                      }`}
                    >
                      {active && <Check className="h-3.5 w-3.5" />}
                      <span className="font-mono text-[10px] opacity-75">{service.code}</span>
                      <span>{service.shortTitle}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Passo 2 */}
            <div className="grid gap-5 border-t border-white/8 pt-6 sm:grid-cols-2">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFD600]">
                  02 · Perfil da empresa
                </p>
                <div className="mt-3 grid gap-2">
                  {PROFILES.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        playTick();
                        setProfile(item);
                      }}
                      className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all ${
                        profile === item
                          ? "border-[#FFD600] bg-[#FFD600]/12 text-[#FFD600]"
                          : "border-white/10 bg-white/[0.02] text-zinc-300 hover:border-white/25"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFD600]">
                  Formato preferido
                </p>
                <div className="mt-3 grid gap-2">
                  {FORMATS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        playTick();
                        setFormat(item);
                      }}
                      className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all ${
                        format === item
                          ? "border-[#FFD600] bg-[#FFD600]/12 text-[#FFD600]"
                          : "border-white/10 bg-white/[0.02] text-zinc-300 hover:border-white/25"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Passo 3 */}
            <div className="border-t border-white/8 pt-6">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFD600]">
                03 · Seus dados rápidos (opcional)
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Seu nome"
                  className="rounded-xl border border-white/12 bg-[#0A0A0E] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none focus:border-[#FFD600]"
                />
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Nome da empresa / comércio"
                  className="rounded-xl border border-white/12 bg-[#0A0A0E] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none focus:border-[#FFD600]"
                />
              </div>
              <textarea
                rows={3}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Conte rapidinho o que você quer resolver primeiro..."
                className="mt-3 w-full resize-none rounded-xl border border-white/12 bg-[#0A0A0E] px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none focus:border-[#FFD600]"
              />
            </div>
          </div>

          {/* Preview ao vivo da mensagem */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#FFD600]/35 bg-[#121218] p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFD600]">
                  Preview da mensagem
                </p>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-400">
                  Pronto p/ WhatsApp
                </span>
              </div>

              <pre
                data-lenis-prevent
                className="mt-4 max-h-80 overflow-y-auto overscroll-contain whitespace-pre-wrap rounded-2xl border border-white/10 bg-[#09090D] p-4 font-sans text-xs leading-relaxed text-zinc-200 sm:text-[13px]"
              >
                {message}
              </pre>
            </div>

            <div className="mt-6 space-y-2.5">
              <a
                href={buildWhatsAppUrl(message)}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="WHATSAPP"
                onClick={() => playLock()}
                className="btn-sheen inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#FFD600] px-6 py-4 text-center text-sm font-black text-[#09090B] shadow-[0_0_36px_rgba(255,214,0,0.3)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>Enviar no WhatsApp · {SITE_CONFIG.contact.whatsappDisplay}</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-xs font-semibold text-zinc-200 transition-colors hover:border-[#FFD600] hover:text-[#FFD600]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#FFD600]" />
                    <span>Mensagem copiada!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copiar mensagem</span>
                  </>
                )}
              </button>

              <p className="pt-1 text-center text-[11px] text-zinc-500">
                Sem compromisso. Você recebe sua proposta personalizada com clareza antes de
                começar.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
