/**
 * CONFIGURAÇÃO CENTRAL DA LANDING PAGE
 * ---------------------------------------------------------------------------
 * Todos os links, contatos, textos principais e placeholders de métricas
 * ficam reunidos aqui para facilitar a personalização após a venda do site.
 */

export const SITE_CONFIG = {
  brand: {
    name: "Gestão que Resolve Facilities",
    shortName: "GESTÃO QUE RESOLVE",
    tagline: "FACILITIES",
    owner: "Henrique Silva",
    ownerRole: "Facility Management",
    slogan: "Preço sob consulta em todos os serviços. Preço justo, qualidade em primeiro lugar.",
  },

  hero: {
    eyebrow: "+20 ANOS DE GESTÃO REAL · UBERLÂNDIA & BRASIL",
    headlineLine1: "Você tem o comércio,",
    headlineLine2: "nós temos o negócio?",
    headlineAccent: "Te entregamos a solução perfeita pra você.",
    subheadline:
      "Consultoria, sites, financeiro, legalização, segurança do trabalho e mais 11 soluções em um único ecossistema — com atendimento humano de verdade, sem enrolação e preço justo sob consulta.",
    primaryCta: "Quero minha 1ª consultoria grátis",
    secondaryCta: "Explorar os 16 serviços",
  },

  offer: {
    badge: "Diagnóstico rápido sem compromisso",
    title: "Primeira consultoria grátis",
    description:
      "A gente escuta o seu momento, entende o tamanho do seu negócio e mostra o caminho mais prático — sem empurrar pacote pronto e sem letra miúda.",
  },

  contact: {
    whatsappNumber: "5534984310992",
    whatsappDisplay: "(34) 98431-0992",
    instagramHandle: "@gestaoqueresolve.facilities",
    instagramUrl: "https://instagram.com/gestaoqueresolve.facilities",
    email: "henriquedagestao@gmail.com",
    addressLine1: "Rua Péricles Vieira da Mota, 877, sala 2",
    addressLine2: "Santa Mônica · Uberlândia, MG · CEP 38408-220",
    coverage: "Atendimento presencial em Uberlândia e região · remoto para todo o Brasil",
  },

  links: {
    catalogPdf: "/docs/catalogo-gestao-que-resolve.pdf",
    // Placeholders prontos para preenchimento futuro (ex.: após a venda do site)
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Rua+P%C3%A9ricles+Vieira+da+Mota,+877,+Santa+M%C3%B4nica,+Uberl%C3%A2ndia,+MG",
    scheduleUrl: "#orcamento",
    privacyPolicyUrl: "#contato",
    termsUrl: "#contato",
  },

  /**
   * Placeholders de métricas e rastreamento (somente estrutura).
   * Preencher com IDs reais quando o projeto for publicado para o cliente.
   */
  metrics: {
    ga4MeasurementId: "", // ex.: "G-XXXXXXXXXX"
    metaPixelId: "", // ex.: "000000000000000"
    gtmContainerId: "", // ex.: "GTM-XXXXXXX"
    conversionWebhookUrl: "", // opcional no futuro
  },

  /**
   * Links de eventos (sem backend) para facilitar conexão futura de analytics.
   */
  trackingEvents: {
    heroDiagnosticClick: "click_hero_diagnostico_gratis",
    whatsappSubmit: "click_whatsapp_orcamento",
    catalogDownload: "click_download_catalogo_pdf",
    serviceDrawerOpen: "view_servico_detalhe",
    instagramClick: "click_instagram",
    emailClick: "click_email",
  },
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    "Olá! Vim pelo site da Gestão que Resolve Facilities e gostaria de saber mais sobre a primeira consultoria grátis (diagnóstico rápido sem compromisso).";
  const text = encodeURIComponent(message ?? defaultMsg);
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${text}`;
}
