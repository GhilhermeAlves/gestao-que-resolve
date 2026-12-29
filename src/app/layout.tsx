import type { Metadata } from "next";
import { Archivo, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SoundProvider } from "@/context/SoundContext";
import { QuoteProvider } from "@/context/QuoteContext";
import { SmoothScroll } from "@/components/SmoothScroll";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-archivo",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gestão que Resolve Facilities — 16 Soluções em um Só Lugar",
  description:
    "Consultoria de gestão, criação de sites, BPO financeiro, legalização de empresas, segurança do trabalho e muito mais em Uberlândia/MG e em todo o Brasil. Preço sob consulta e 1ª consultoria grátis.",
  keywords: [
    "Gestão que Resolve Facilities",
    "consultoria de gestão Uberlândia",
    "BPO financeiro",
    "criação de sites",
    "legalização de empresas",
    "empresa em dia para licitar",
    "técnico de segurança do trabalho",
  ],
  openGraph: {
    title: "Gestão que Resolve Facilities — 16 Soluções para o seu Negócio",
    description:
      "Ecossistema completo com atendimento humano de verdade. Uberlândia e região (presencial) e todo o Brasil (remoto).",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${archivo.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="bg-[#070709] text-[#FAFAFA] antialiased selection:bg-[#FFD600] selection:text-[#09090B]">
        <SoundProvider>
          <QuoteProvider>
            <SmoothScroll>
              <div className="film-grain" aria-hidden="true" />
              {children}
            </SmoothScroll>
          </QuoteProvider>
        </SoundProvider>
      </body>
    </html>
  );
}
