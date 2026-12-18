import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { About } from './components/About';
import { Pricing } from './components/Pricing';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  const [serviceSelection, setServiceSelection] = useState({
    service: '4–5 page business website',
    nonce: 0,
  });

  const handleSelectService = (service) => {
    setServiceSelection((prev) => ({ service, nonce: prev.nonce + 1 }));
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-midnight-950 bg-studio-grid text-white">
      {/* Fixed colorful ambient aurora mesh behind frosted-glass surfaces */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute -left-32 -top-24 h-[34rem] w-[34rem] rounded-full bg-blue-600/25 blur-[130px]" />
        <div className="absolute right-[-8rem] top-[12%] h-[32rem] w-[32rem] rounded-full bg-cyan-500/20 blur-[130px]" />
        <div className="absolute left-[18%] top-[44%] h-[30rem] w-[30rem] rounded-full bg-violet-600/20 blur-[140px]" />
        <div className="absolute right-[10%] top-[68%] h-[28rem] w-[28rem] rounded-full bg-emerald-500/15 blur-[140px]" />
        <div className="absolute bottom-[-8rem] left-[-6rem] h-[28rem] w-[28rem] rounded-full bg-amber-500/15 blur-[140px]" />
      </div>

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-xl focus:bg-cyan-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-midnight-950 focus:outline-none"
      >
        Skip to main content
      </a>

      <div className="relative z-10">
        <Navbar />

        <main id="main-content">
          <Hero />
          <Services />
          <Portfolio onSelectService={handleSelectService} />
          <About />
          <Pricing onSelectService={handleSelectService} />
          <Contact preselectedService={serviceSelection} />
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default App;
