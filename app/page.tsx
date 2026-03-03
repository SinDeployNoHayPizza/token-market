import Header from '@/src/components/Header';
import Hero from '@/src/components/Hero';
import MarketTable from '@/src/components/MarketTable';
import DexSection from '@/src/components/DexSection';
import FeatureCards from '@/src/components/FeatureCards';
import Footer from '@/src/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#000000]">
      <Header />
      <main>
        <Hero />
        <MarketTable />
        <DexSection />
        <FeatureCards />
      </main>
      <Footer />
    </div>
  );
}
