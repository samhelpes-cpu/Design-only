import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, Box, Layers, MousePointer2, Palette, Zap } from "lucide-react";
import Navbar from "./components/Navbar";
import TiltCard from "./components/TiltCard";
import MagneticButton from "./components/MagneticButton";

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      return (saved as 'light' | 'dark') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    }
    return 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  return (
    <div className="flex flex-col min-h-screen relative overflow-hidden">
      <div className="circle-glow" />
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main className="relative z-10 flex-1 pt-32 pb-24 px-6 sm:px-12">
        {/* Hero Section */}
        <section className="max-w-6xl mx-auto mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center text-center"
          >
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-vermillion/10 text-vermillion text-[14px] font-semibold uppercase tracking-[0.1em] mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-vermillion opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-vermillion"></span>
              </span>
              Design System v2.0
            </div>
            
            <h1 className="headline-confidence text-[clamp(3.5rem,10vw,104px)] mb-8 max-w-[12ch]">
              Velocity that feels like <span className="text-vermillion">magic.</span>
            </h1>
            
            <p className="text-[20px] font-normal opacity-50 max-w-[500px] mb-12 leading-relaxed">
              Ship design systems 10x faster with AI-native components and real-time synchronisation.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <MagneticButton className="px-9 py-[18px] bg-vermillion text-white rounded-full font-semibold text-base group">
                Get Started Now
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </MagneticButton>
              
              <MagneticButton className="px-9 py-[18px] border border-[var(--border)] rounded-full font-semibold text-base">
                Documentation
              </MagneticButton>
            </div>
          </motion.div>
        </section>

        {/* Gallery Section */}
        <section className="max-w-7xl mx-auto py-24 border-t border-[var(--border)]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <TiltCard className="flex flex-col">
              <div className="badge-design">Performance</div>
              <h3 className="text-[20px] font-semibold mb-4 text-[#F5F5F7]">0ms Latency</h3>
              <p className="opacity-40 text-sm leading-relaxed">
                Optimized for the modern edge. No flicker, no jumps, just speed.
              </p>
            </TiltCard>

            <TiltCard className="flex flex-col">
              <div className="badge-design">Physics</div>
              <h3 className="text-[20px] font-semibold mb-4 text-[#F5F5F7]">Magnetic UI</h3>
              <p className="opacity-40 text-sm leading-relaxed">
                Bezier-driven spring animations that follow your intent with 28% offset resistance.
              </p>
              <div className="mt-8">
                 <div className="w-10 h-10 rounded-full bg-[#F5F5F7] text-[#0A0A0A] flex items-center justify-center font-bold text-xl">+</div>
              </div>
            </TiltCard>

            <TiltCard className="flex flex-col">
              <div className="badge-design">Design</div>
              <h3 className="text-[20px] font-semibold mb-4 text-[#F5F5F7]">Aura System</h3>
              <p className="opacity-40 text-sm leading-relaxed">
                Warm vermillion #E8420F anchored by bold typography and obsidian backdrops.
              </p>
            </TiltCard>

            <TiltCard className="md:col-span-2 lg:col-span-3 min-h-[400px] overflow-hidden group">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight leading-[1.1]">
                    Zero flicker. <br />Infinite transitions.
                  </h2>
                  <p className="text-lg opacity-60 mb-8 max-w-md leading-relaxed">
                    Our dual-theme system uses CSS custom properties and persistent state to ensure a seamless experience regardless of background environment.
                  </p>
                  <MagneticButton className="px-8 py-3 bg-[var(--fg)] text-[var(--bg)] rounded-full font-bold">
                    Learn about theming
                  </MagneticButton>
                </div>
                <div className="relative aspect-video rounded-2xl overflow-hidden border border-[var(--border)] bg-gradient-to-br from-vermillion/20 to-transparent flex items-center justify-center">
                   <Layers className="w-24 h-24 text-vermillion/40" />
                   <div className="absolute inset-0 bg-neutral-900/10 backdrop-blur-3xl" />
                   <div className="relative z-10 w-32 h-32 bg-vermillion rounded-3xl shadow-2xl flex items-center justify-center rotate-12 group-hover:rotate-0 transition-transform duration-500">
                      <Zap size={48} className="text-white fill-current" />
                   </div>
                </div>
              </div>
            </TiltCard>
          </div>
        </section>

        {/* Branding Footer */}
        <footer className="max-w-7xl mx-auto mt-32 pt-12 border-t border-[var(--border)] flex flex-col md:flex-row justify-between items-center gap-8 opacity-40">
           <div className="text-sm font-medium">© 2026 VANGUARD EXPERIMENTAL</div>
           <div className="flex gap-12 text-sm font-medium tracking-widest uppercase">
              <a href="#" className="hover:text-vermillion transition-colors">Twitter</a>
              <a href="#" className="hover:text-vermillion transition-colors">Dribbble</a>
              <a href="#" className="hover:text-vermillion transition-colors">Behance</a>
           </div>
        </footer>
      </main>
    </div>
  );
}
