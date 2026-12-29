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
  metadataBase: new URL("https://ghilhermealves.github.io/gestao-que-resolve/"),
  title: "Gestão que Resolve Facilities",
  description:
    "Soluções em gestão empresarial, presença digital, rotina financeira e regularização em Uberlândia e região.",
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
    type: "website",
    locale: "pt_BR",
    url: "https://ghilhermealves.github.io/gestao-que-resolve/",
    siteName: "Gestão que Resolve Facilities",
    title: "Gestão que Resolve Facilities",
    description:
      "Conheça os 15 serviços para organizar, proteger e fazer o seu negócio crescer.",
    images: [
      {
        url: "https://ghilhermealves.github.io/gestao-que-resolve/og-logo.png",
        width: 1200,
        height: 630,
        alt: "Logo Gestão que Resolve Facilities",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gestão que Resolve Facilities",
    description:
      "Conheça os 15 serviços para organizar, proteger e fazer o seu negócio crescer.",
    images: ["https://ghilhermealves.github.io/gestao-que-resolve/og-logo.png"],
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
