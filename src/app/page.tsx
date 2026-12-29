import { Preloader } from "@/components/Preloader";
import { CustomCursor } from "@/components/CustomCursor";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Manifesto } from "@/components/Manifesto";
import { TickerBanner } from "@/components/TickerBanner";
import { ProtagonistsBento } from "@/components/ProtagonistsBento";
import { LegalizacaoBand } from "@/components/LegalizacaoBand";
import { ComparisonSection } from "@/components/ComparisonSection";
import { ServicesCatalog } from "@/components/ServicesCatalog";
import { EcosystemGear } from "@/components/EcosystemGear";
import { QuoteConfigurator } from "@/components/QuoteConfigurator";
import { CatalogDownload } from "@/components/CatalogDownload";
import { Footer } from "@/components/Footer";
import { ServiceDrawer } from "@/components/ServiceDrawer";
import { FloatingQuoteBar } from "@/components/FloatingQuoteBar";

export default function Home() {
  return (
    <>
      <Preloader />
      <CustomCursor />
      <Header />

      <main className="relative overflow-x-clip">
        <Hero />
        <Manifesto />
        <TickerBanner />
        <ProtagonistsBento />
        <LegalizacaoBand />
        <ComparisonSection />
        <ServicesCatalog />
        <EcosystemGear />
        <QuoteConfigurator />
        <CatalogDownload />
      </main>

      <Footer />
      <ServiceDrawer />
      <FloatingQuoteBar />
    </>
  );
}
