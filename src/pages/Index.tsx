import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { Services } from '@/components/Services';
import { FeaturedProducts } from '@/components/FeaturedProducts';
import { Stats } from '@/components/Stats';
import { Industries } from '@/components/Industries';
import { GlobalPresence } from '@/components/GlobalPresence';
import { Footer } from '@/components/Footer';

import { BrandTicker } from '@/components/BrandTicker';

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation />
      <main>
        <Hero />
        <BrandTicker />
        <Services />
        <FeaturedProducts />
        <Stats />
        <Industries />
        <GlobalPresence />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
