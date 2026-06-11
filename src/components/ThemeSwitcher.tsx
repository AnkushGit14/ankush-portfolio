import { useEffect, useState } from 'react';
import { Palette, Check, Layers, Columns, Terminal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const themes = [
  { id: 'default', label: 'Liquid Silver', colors: ['#F1F5F9', '#94A3B8'], glowClass: 'bg-gradient-to-r from-[#F1F5F9] to-[#94A3B8]' },
  { id: 'cyberpunk', label: 'Volt Cyber', colors: ['#39FF14', '#00E5FF'], glowClass: 'bg-gradient-to-r from-[#39FF14] to-[#00E5FF]' },
  { id: 'purple', label: 'Nebula Purple', colors: ['#8B3DFF', '#F04DFF'], glowClass: 'bg-gradient-to-r from-[#8B3DFF] to-[#F04DFF]' }
];

const layouts = [
  { id: 'kinetic', label: 'KINETIC', icon: Layers, desc: 'Default — 3D wave dynamics & parallax stacks' },
  { id: 'minimal', label: 'CINEMATIC', icon: Columns, desc: 'MORAE inspired — dark, gold accent, horizontal scroll' },
  { id: 'cyber', label: 'EDITORIAL GRID', icon: Terminal, desc: 'Alex Folio inspired — DM Mono, lime accent, dot grid' }
];

interface ThemeSwitcherProps {
  activeLayout: string;
  onLayoutChange: (layout: string) => void;
}

export default function ThemeSwitcher({ activeLayout, onLayoutChange }: ThemeSwitcherProps) {
  const [activeTheme, setActiveTheme] = useState('cyberpunk');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Read theme from localStorage on load
    const savedTheme = localStorage.getItem('ankush-portfolio-theme') || 'cyberpunk';
    setActiveTheme(savedTheme);
    if (savedTheme !== 'default') {
      document.documentElement.setAttribute('data-theme', savedTheme);
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, []);

  const switchTheme = (themeId: string) => {
    setActiveTheme(themeId);
    localStorage.setItem('ankush-portfolio-theme', themeId);
    if (themeId !== 'default') {
      document.documentElement.setAttribute('data-theme', themeId);
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  };

  const handleLayoutSelect = (layoutId: string) => {
    onLayoutChange(layoutId);
    localStorage.setItem('ankush-portfolio-layout', layoutId);
    document.documentElement.setAttribute('data-layout', layoutId);
  };

  return (
    <div className="fixed bottom-6 left-6 z-[999] md:bottom-8 md:left-8 font-body">
      <div className="relative flex flex-col items-start gap-2">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--card-border)] bg-[var(--bg-secondary)] text-[var(--text-primary)] shadow-lg backdrop-blur-md transition hover:scale-105"
          style={{
            boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
          }}
        >
          <Palette size={20} className="transition-transform group-hover:rotate-12" />
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="w-[280px] rounded-3xl border border-[var(--card-border)] bg-[var(--bg-card)]/90 p-5 backdrop-blur-xl shadow-2xl flex flex-col gap-5 text-left text-[var(--text-primary)]"
              style={{
                boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
              }}
            >
              <div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--text-muted)] mb-3">Color Schemes</h4>
                <div className="flex items-center gap-2">
                  {themes.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => switchTheme(t.id)}
                      title={t.label}
                      className="group relative flex h-10 w-10 items-center justify-center rounded-full transition hover:scale-105 border border-white/5 hover:border-white/20"
                    >
                      <div className={`h-6 w-6 rounded-full ${t.glowClass} shadow-md`} />
                      {activeTheme === t.id && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Check size={12} strokeWidth={3} className="mix-blend-difference invert text-white" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-[var(--card-border)] pt-4">
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--text-muted)] mb-3">UI Layout Variations</h4>
                <div className="flex flex-col gap-2">
                  {layouts.map((l) => {
                    const Icon = l.icon;
                    const isSelected = activeLayout === l.id;
                    return (
                      <button
                        key={l.id}
                        onClick={() => handleLayoutSelect(l.id)}
                        className={`flex items-start gap-3 rounded-xl p-2.5 transition duration-200 text-left border ${
                          isSelected
                            ? 'border-[var(--accent-violet)] bg-[var(--accent-purple)]/10 text-[var(--text-primary)]'
                            : 'border-transparent hover:bg-white/5 text-[var(--text-muted)]'
                        }`}
                      >
                        <div className={`rounded-lg p-2 ${isSelected ? 'bg-[var(--accent-purple)]/25 text-[var(--accent-cyan)]' : 'bg-white/5 text-[var(--text-muted)]'}`}>
                          <Icon size={16} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-black uppercase tracking-wider">{l.label}</div>
                          <div className="text-[10px] opacity-75 mt-0.5 leading-relaxed truncate">{l.desc}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
