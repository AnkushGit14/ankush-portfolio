import { useEffect, useRef, useState, type CSSProperties, type ReactNode, MouseEvent } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, type MotionValue } from 'framer-motion';
import { ArrowUpRight, Mail, Sparkles, MessageSquare, ChevronDown, Activity, Briefcase, Calendar, CheckCircle, Award, GraduationCap, FileText, Shapes, BadgePercent, ArrowLeft, ArrowRight, Send } from 'lucide-react';
import Lenis from 'lenis';

import CyberFieldBackground from './components/CyberFieldBackground';
import ProjectPlanner from './components/ProjectPlanner';
import ExperienceTimeline from './components/ExperienceTimeline';
import SkillsGrid from './components/SkillsGrid';
import ThemeSwitcher from './components/ThemeSwitcher';
import ImmersiveBackground3D from './components/ImmersiveBackground3D';
import PortfolioShowroom from './components/PortfolioShowroom';
import CursorClickEffect from './components/CursorClickEffect';
import AntigravityWrapper from './components/AntigravityWrapper';
import AntigravityParticles from './components/AntigravityParticles';


const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

const portfolioImages = [
  'assets/optimized/merch-1.webp',
  'assets/optimized/team-1.webp',
  'assets/optimized/music-1.webp',
  'assets/optimized/speaker.webp',
  'assets/optimized/doctors.webp',
  'assets/optimized/vasant.webp',
  'assets/optimized/certificate-1.webp',
  'assets/optimized/ambedkar.webp',
  'assets/optimized/sports-poster.webp',
  'assets/optimized/kite-1.webp',
  'assets/optimized/pongal.webp',
  'assets/optimized/sports-flex.webp',
  'assets/optimized/merch-2.webp',
  'assets/optimized/team-2.webp',
  'assets/optimized/team-3.webp',
  'assets/optimized/team-5.webp',
  'assets/optimized/kite-2.webp',
  'assets/optimized/music-2.webp',
  'assets/optimized/certificate-2.webp',
  'assets/optimized/team-7.webp',
  'assets/optimized/team-8.webp'
];

const projects = [
  {
    number: '01',
    category: 'Merchandise & Event Identity',
    name: 'AAVARTAN Merchandise',
    images: ['assets/optimized/merch-1.webp', 'assets/optimized/merch-3.webp', 'assets/optimized/merch-2.webp'],
    href: 'https://www.behance.net/gallery/206861625/Merchandise-Design-Techfest-NIT-Raipur-2024',
    desc: 'T-shirt and hoodie designs for NIT Raipur\'s techfest, integrating bold typography with digital vector mockups.'
  },
  {
    number: '02',
    category: 'Event Poster Campaign',
    name: 'Team Technocracy',
    images: ['assets/optimized/team-1.webp', 'assets/optimized/team-4.webp', 'assets/optimized/team-3.webp'],
    href: 'https://www.behance.net/gallery/204624737/Team-Technocracy-Team-Posters-Techfest-AAVARTAN',
    desc: 'Visual system and cohesive multi-piece poster campaign developed for departmental leads and speakers.'
  },
  {
    number: '03',
    category: 'Creative Storytelling',
    name: 'Music Album Posters',
    images: ['assets/optimized/music-1.webp', 'assets/optimized/music-2.webp', 'assets/optimized/speaker.webp'],
    href: 'https://www.behance.net/gallery/221420211/Music-Album-Posters',
    desc: 'Atmospheric typography art prints and album layouts exploring dark moods, layers, and high-contrast visuals.'
  }
];

const services = [
  {
    number: '01',
    title: 'Social Media Design',
    description: 'Scroll-stopping creatives, festival posts, carousels, awareness campaigns, and launch announcements crafted for visual impact.',
    previewImage: 'assets/optimized/doctors.webp'
  },
  {
    number: '02',
    title: 'Event Branding',
    description: 'Complete event visual systems including flex layouts, speaker session cards, promotional videos, and venue banners.',
    previewImage: 'assets/optimized/speaker.webp'
  },
  {
    number: '03',
    title: 'Merchandise Design',
    description: 'T-shirt and apparel graphics built with mockup presentations and print-conscious detailing.',
    previewImage: 'assets/optimized/merch-1.webp'
  },
  {
    number: '04',
    title: 'Print Collateral',
    description: 'Certificates, departmental brochures, event banners, and stationery prepared with high-fidelity formatting.',
    previewImage: 'assets/optimized/certificate-1.webp'
  },
  {
    number: '05',
    title: 'Video Editing',
    description: 'High-energy reels, promotional teasers, event video recaps, and motion graphics synched with custom audio.',
    previewImage: 'assets/optimized/sports-flex.webp'
  }
];

function ContactButton({ className = '' }: { className?: string }) {
  return (
    <a
      href="#planner"
      className={`inline-flex items-center justify-center rounded-full px-8 py-3 text-xs font-bold uppercase tracking-widest text-white outline outline-2 -outline-offset-[3px] outline-white transition duration-300 hover:scale-[1.05] sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base ${className}`}
      style={{
        background: 'linear-gradient(123deg, var(--bg-primary) 7%, var(--accent-purple) 37%, var(--accent-violet) 72%, var(--accent-orange) 100%)',
        boxShadow: '0px 4px 15px var(--accent-shadow-color), 4px 4px 12px var(--accent-purple) inset'
      }}
    >
      Contact Me
    </a>
  );
}

function LiveProjectButton({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[var(--text-primary)]/20 px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-[var(--text-primary)] transition duration-200 hover:bg-[var(--text-primary)]/10 hover:border-[var(--text-primary)] sm:px-8 sm:py-3 sm:text-sm z-10"
    >
      Live Project <ArrowUpRight size={16} />
    </a>
  );
}

function FadeIn({
  children,
  delay = 0,
  duration = 0.45,
  x = 0,
  y = 18,
  className = ''
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-120px', amount: 0.05 }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// 3D Perspective Mouse Tilt Wrapper Component
function TiltCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = ref.current;
    if (!card) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      const angleX = -(y / (rect.height / 2)) * 12;
      const angleY = (x / (rect.width / 2)) * 12;

      card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) scale3d(1.02, 1.02, 1.02)`;
    };

    const handleMouseLeave = () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    };

    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div ref={ref} className={`transition-transform duration-200 ease-out preserve-3d ${className}`} style={{ willChange: 'transform' }}>
      {children}
    </div>
  );
}

function AnimatedCharacter({ char, index, total, progress }: { char: string; index: number; total: number; progress: MotionValue<number> }) {
  const start = index / total;
  const end = Math.min(1, start + 1 / total + 0.08);
  const opacity = useTransform(progress, [start, end], [0.35, 1]);

  return (
    <span className="relative inline-block">
      <span className="opacity-0">{char === ' ' ? '\u00A0' : char}</span>
      <motion.span className="absolute inset-0" style={{ opacity }}>
        {char === ' ' ? '\u00A0' : char}
      </motion.span>
    </span>
  );
}

function AnimatedText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 1', 'end 0.65'] });
  const chars = [...text];

  return (
    <p ref={ref} className="mx-auto max-w-[700px] text-center text-[clamp(1.1rem,2.2vw,1.6rem)] font-light leading-relaxed text-[var(--text-primary)] tracking-wide font-body">
      {chars.map((char, index) => (
        <AnimatedCharacter key={`${char}-${index}`} char={char} index={index} total={chars.length} progress={scrollYProgress} />
      ))}
    </p>
  );
}

// Helper to map cursor offset coordinates onto CSS custom properties
const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
  const card = e.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  card.style.setProperty('--mouse-x', `${x}px`);
card.style.setProperty('--mouse-y', `${y}px`);
};

// --- CINEMATIC VIEW — MORAE inspired (Option 2) ---
function CinematicView() {
  const [cursorPos, setCursorPos] = useState({ x: -200, y: -200 });
  const [isMobile, setIsMobile] = useState(false);
  const [hoveredService, setHoveredService] = useState<number | null>(null);

  useEffect(() => {
    const handleMove = (e: globalThis.MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  // Horizontal scroll for desktop
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: targetRef });
  const x = useTransform(scrollYProgress, [0, 1], ["0vw", "-120vw"]);

  const displayStyle: React.CSSProperties = { fontFamily: "'Instrument Serif', serif" };
  const monoStyle: React.CSSProperties = { fontFamily: "'Fragment Mono', monospace" };
  const accentGold = '#e8c547';
  const bgDark = '#080808';
  const textWhite = '#f0f0f0';
  const textDim = 'rgba(240,240,240,0.4)';

  return (
    <div style={{ background: bgDark, color: textWhite, minHeight: '100vh', position: 'relative' }} className="font-sans overflow-x-hidden">
      {/* Cinematic Grain Overlay */}
      <div className="grain-overlay" />

      {/* Ambient Mouse Spotlight */}
      {!isMobile && (
        <div
          className="fixed inset-0 pointer-events-none z-10"
          style={{
            background: `radial-gradient(600px circle at ${cursorPos.x}px ${cursorPos.y}px, rgba(232, 197, 71, 0.04), transparent 80%)`
          }}
        />
      )}

      {/* Atmospheric Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="depth-blob-a absolute top-[10%] left-[20%] w-[350px] h-[350px] rounded-full blur-[90px]" style={{ background: 'rgba(232, 197, 71, 0.03)' }} />
        <div className="depth-blob-b absolute top-[50%] right-[10%] w-[400px] h-[400px] rounded-full blur-[100px]" style={{ background: 'rgba(232, 197, 71, 0.02)' }} />
      </div>

      {/* ===== NAV ===== */}
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 px-6 py-6 md:px-12 flex justify-between items-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <a href="#" style={{ ...displayStyle }} className="text-2xl font-bold tracking-tight italic text-[#f0f0f0]">
          Ankush<span style={{ color: accentGold }}>.</span>
        </a>
        <div style={{ ...monoStyle }} className="hidden md:flex gap-10 text-xs uppercase tracking-widest text-[rgba(240,240,240,0.6)]">
          <a href="#cin-work" className="hover:text-white transition">Portfolio</a>
          <a href="#cin-about" className="hover:text-white transition">Vision</a>
          <a href="#cin-services" className="hover:text-white transition">Offerings</a>
          <a href="#cin-contact" className="hover:text-white transition">Briefing</a>
        </div>
        <a
          href="#cin-contact"
          style={{ ...monoStyle, borderColor: 'rgba(240,240,240,0.2)' }}
          className="text-xs uppercase tracking-widest border px-5 py-2.5 rounded-full hover:bg-white hover:text-black transition duration-300"
        >
          Let's Talk
        </a>
      </motion.nav>

      {/* ===== HERO ===== */}
      <header className="relative min-h-screen flex items-center px-6 md:px-12 pt-24 z-10">
        <AntigravityWrapper className="w-full">
          <div className="w-full grid md:grid-cols-[55%_45%] gap-12 items-center">
            
            {/* Left Column: Stacked Typographic Name */}
            <div className="text-left">
              <motion.div
                style={{ ...monoStyle, color: accentGold }}
                className="text-xs uppercase tracking-[0.3em] mb-6 font-bold"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                // Cinematic Visual Designer
              </motion.div>
              <h1 style={{ ...displayStyle }} className="text-[12vw] md:text-[8vw] font-black leading-[0.85] tracking-tighter uppercase text-[#f0f0f0]">
                <motion.span
                  className="block italic"
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  Ankush
                </motion.span>
                <motion.span
                  className="block text-transparent font-light"
                  style={{ WebkitTextStroke: '1px rgba(240,240,240,0.2)' }}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  Kumar
                </motion.span>
                <motion.span
                  className="block italic"
                  style={{ color: accentGold }}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                >
                  Jaiswal
                </motion.span>
              </h1>
              <motion.p
                style={{ ...monoStyle }}
                className="text-xs md:text-sm text-[rgba(240,240,240,0.5)] mt-8 max-w-md leading-relaxed uppercase tracking-wider"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                Merging high-contrast vectors with atmospheric motion dynamics. Shaping elite digital experiences.
              </motion.p>
            </div>

            {/* Right Column: Atmospheric Profile Image */}
            <motion.div
              className="relative flex justify-center items-center"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              <div className="relative w-[85%] md:w-[75%] aspect-[0.8] rounded-2xl overflow-hidden border border-white/10 group shadow-[0_30px_70px_rgba(0,0,0,0.8)]">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
                <img
                  src={asset('assets/optimized/profile_new.jpg')}
                  alt="Ankush Kumar Jaiswal"
                  className="w-full h-full object-cover filter grayscale contrast-[1.1] brightness-[0.9] group-hover:scale-102 transition duration-700"
                />
                <div className="absolute bottom-6 inset-x-0 text-center z-20">
                  <span style={{ ...monoStyle, color: accentGold }} className="text-[10px] uppercase tracking-widest bg-black/60 px-4 py-2 rounded-full border border-white/5">
                    Available for Commissions
                  </span>
                </div>
              </div>
              {/* Ambient Shadow glow */}
              <div className="absolute -inset-4 -z-10 rounded-[50px] bg-gradient-to-r from-amber-500/10 to-transparent blur-3xl opacity-50" />
            </motion.div>
          </div>
        </AntigravityWrapper>
      </header>

      {/* ===== PORTFOLIO / PROJECTS ===== */}
      <section id="cin-work">
        {isMobile ? (
          <div className="px-6 py-20">
            <div className="mb-12 text-left">
              <span style={{ ...monoStyle, color: accentGold }} className="text-xs uppercase tracking-widest font-bold">// WORK DIALOGUE</span>
              <h2 style={{ ...displayStyle }} className="text-5xl font-bold italic mt-2 text-[#f0f0f0]">Featured Works</h2>
            </div>
            <div className="flex flex-col gap-12">
              {projects.map((project, idx) => (
                <div key={idx} className="group">
                  <a href={project.href} target="_blank" rel="noreferrer" className="block relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10">
                    <img src={asset(project.images[0])} alt={project.name} className="w-full h-full object-cover filter grayscale-[15%]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                      <div>
                        <span style={{ ...monoStyle, color: accentGold }} className="text-[10px] uppercase tracking-widest block mb-1">{project.category}</span>
                        <h3 style={{ ...displayStyle }} className="text-2xl text-[#f0f0f0] font-bold italic">{project.name}</h3>
                      </div>
                      <div className="bg-[#e8c547] text-black p-2.5 rounded-full">
                        <ArrowUpRight size={16} />
                      </div>
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div ref={targetRef} className="relative h-[250vh]">
            <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
              <div className="px-12 md:px-24 mb-12 text-left">
                <span style={{ ...monoStyle, color: accentGold }} className="text-xs uppercase tracking-[0.25em] font-bold">// EXHIBITION</span>
                <h2 style={{ ...displayStyle }} className="text-6xl font-bold italic mt-2 text-[#f0f0f0]">Selected Works</h2>
              </div>
              <motion.div style={{ x }} className="flex gap-16 px-12 md:px-24 w-max">
                {projects.map((project, idx) => (
                  <div key={idx} className="w-[48vw] shrink-0">
                    <TiltCard>
                      <a href={project.href} target="_blank" rel="noreferrer" className="block group relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
                        <img
                          src={asset(project.images[0])}
                          alt={project.name}
                          className="w-full h-full object-cover filter grayscale-[25%] group-hover:grayscale-0 group-hover:scale-103 transition duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-85" />
                        <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                          <div>
                            <span style={{ ...monoStyle, color: accentGold }} className="text-[10px] uppercase tracking-widest block mb-2">{project.category}</span>
                            <h3 style={{ ...displayStyle }} className="text-3xl text-[#f0f0f0] font-bold italic leading-tight">{project.name}</h3>
                            <p style={{ ...monoStyle }} className="text-[10px] text-white/55 mt-2 max-w-sm hidden lg:block">{project.desc}</p>
                          </div>
                          <div className="bg-[#e8c547] text-black p-3.5 rounded-full transform translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition duration-300">
                            <ArrowUpRight size={20} />
                          </div>
                        </div>
                      </a>
                    </TiltCard>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        )}
      </section>

      {/* ===== VISION / ABOUT ===== */}
      <section id="cin-about" className="relative py-24 md:py-36 px-6 md:px-12 border-t border-white/5 bg-[#0a0a0a] z-10">
        <AntigravityWrapper className="max-w-6xl mx-auto grid md:grid-cols-[45%_55%] gap-12 items-center w-full">
          <div>
            <span style={{ ...monoStyle, color: accentGold }} className="text-xs uppercase tracking-widest font-bold block mb-4">// THE VISION</span>
            <h2 style={{ ...displayStyle }} className="text-5xl md:text-6xl font-bold italic leading-tight text-[#f0f0f0] uppercase">
              Visual<br />Expressionist
            </h2>
          </div>
          <div className="text-left flex flex-col gap-8">
            <p style={{ ...displayStyle }} className="text-2xl md:text-3xl font-light text-[rgba(240,240,240,0.85)] leading-relaxed italic">
              "Design is the silent narrator of space. I breathe high-contrast color theory, digital layouts, and motion flow into fests and events so they remain unforgettable."
            </p>
            <div className="grid grid-cols-3 gap-6 pt-4 border-t border-white/5">
              {[
                { title: '3.5+', desc: 'Years Experience' },
                { title: '12+', desc: 'Dept Leads' },
                { title: '50+', desc: 'Branded Graphics' }
              ].map((stat, i) => (
                <div key={i}>
                  <div style={{ ...displayStyle }} className="text-3xl font-bold text-[#e8c547] italic">{stat.title}</div>
                  <div style={{ ...monoStyle }} className="text-[9px] uppercase tracking-wider text-[rgba(240,240,240,0.4)] mt-1">{stat.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </AntigravityWrapper>
      </section>

      {/* ===== SERVICES / TABLE LIST ===== */}
      <section id="cin-services" className="py-24 md:py-36 px-6 md:px-12 border-t border-white/5 z-10 relative">
        <AntigravityWrapper className="max-w-6xl mx-auto w-full">
          <div className="mb-16 flex justify-between items-end border-b border-white/5 pb-6">
            <div>
              <span style={{ ...monoStyle, color: accentGold }} className="text-xs uppercase tracking-widest font-bold">// CAPABILITIES</span>
              <h2 style={{ ...displayStyle }} className="text-5xl font-bold italic mt-2 text-[#f0f0f0]">Creative Offerings</h2>
            </div>
            <span style={{ ...monoStyle }} className="text-xs text-[rgba(240,240,240,0.4)] hidden md:block">05_MODULES</span>
          </div>

          <div className="flex flex-col">
            {services.map((svc, i) => (
              <div
                key={i}
                className="relative border-b border-white/5 py-8 md:py-12 flex flex-col md:flex-row md:items-center justify-between gap-6 cursor-pointer group transition-colors duration-300"
                onMouseEnter={() => setHoveredService(i)}
                onMouseLeave={() => setHoveredService(null)}
              >
                <div className="flex gap-6 items-center flex-1">
                  <span style={{ ...monoStyle, color: accentGold }} className="text-xs font-bold">{svc.number}</span>
                  <div>
                    <h3 style={{ ...displayStyle }} className="text-2xl md:text-3xl font-bold text-[#f0f0f0] group-hover:text-[#e8c547] transition italic">{svc.title}</h3>
                    <p style={{ ...monoStyle }} className="text-[11px] text-[rgba(240,240,240,0.4)] mt-2 max-w-2xl">{svc.description}</p>
                  </div>
                </div>

                {/* Floating image preview on hover (inline row reveal) */}
                <AnimatePresence>
                  {hoveredService === i && !isMobile && (
                    <motion.div
                      className="absolute right-[10%] top-1/2 -translate-y-1/2 w-[220px] aspect-[1.5] rounded-lg overflow-hidden border border-white/20 shadow-2xl z-20 pointer-events-none"
                      initial={{ opacity: 0, scale: 0.9, x: 20 }}
                      animate={{ opacity: 1, scale: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.9, x: 20 }}
                      transition={{ duration: 0.25 }}
                    >
                      <img src={asset(svc.previewImage)} alt={svc.title} className="w-full h-full object-cover" />
                    </motion.div>
                  )}
                </AnimatePresence>
                
                <span className="text-2xl text-[rgba(240,240,240,0.35)] group-hover:text-[#e8c547] group-hover:translate-x-2 transition duration-300 self-start md:self-auto">↗</span>
              </div>
            ))}
          </div>
        </AntigravityWrapper>
      </section>

      {/* ===== BRIEFING / PROJECT PLANNER ===== */}
      <section id="cin-contact" className="py-24 md:py-36 px-6 md:px-12 border-t border-white/5 bg-[#0a0a0a] z-10 relative">
        <AntigravityWrapper className="max-w-4xl mx-auto text-center w-full">
          <span style={{ ...monoStyle, color: accentGold }} className="text-xs uppercase tracking-widest font-bold">// COLLABORATION</span>
          <h2 style={{ ...displayStyle }} className="text-5xl md:text-7xl font-bold italic text-[#f0f0f0] mt-4 leading-tight">
            Initiate Briefing
          </h2>
          <p style={{ ...monoStyle }} className="text-xs text-[rgba(240,240,240,0.5)] mt-4 max-w-md mx-auto uppercase tracking-wider leading-relaxed">
            Fill the interactive questionnaire to align expectations and kickstart design production.
          </p>

          <div className="mt-16 text-left">
            <ProjectPlanner />
          </div>
        </AntigravityWrapper>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }} className="py-8 px-6 md:px-12 flex justify-between items-center text-[10px] uppercase tracking-widest text-[rgba(240,240,240,0.4)] z-10 relative bg-[#080808]">
        <div style={{ ...monoStyle }}>Ankush Kumar Jaiswal © 2026</div>
        <div style={{ ...monoStyle }}>Raipur, India</div>
      </footer>
    </div>
  );
}


// --- EDITORIAL GRID VIEW — TD ALEX FOLIO inspired (Option 3) ---
function EditorialGridView() {
  const [dotOrigin, setDotOrigin] = useState({ x: 0.5, y: 0.5 });
  const [hoverProject, setHoverProject] = useState<number | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: -200, y: -200 });
  const [sysTime, setSysTime] = useState('');
  const [activeTab, setActiveTab] = useState('work'); // 'work' | 'about' | 'services' | 'contact'

  useEffect(() => {
    const handleMove = (e: globalThis.MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
      setDotOrigin({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight });
    };
    window.addEventListener('mousemove', handleMove);

    const updateTime = () => {
      const d = new Date();
      setSysTime(d.toLocaleTimeString());
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      clearInterval(timer);
    };
  }, []);

  const monoStyle: React.CSSProperties = { fontFamily: "'DM Mono', monospace" };
  const displayStyle: React.CSSProperties = { fontFamily: "'Inter', sans-serif" };
  const accentLime = '#c8ff00';
  const bgDark = '#0f0f0f';
  const textWhite = '#ffffff';
  const textDim = 'rgba(255,255,255,0.4)';

  return (
    <div style={{ background: bgDark, color: textWhite, minHeight: '100vh', position: 'relative' }} className="overflow-x-hidden font-sans select-none">
      
      {/* Dot Grid Background radiating from cursor */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `radial-gradient(circle at ${dotOrigin.x * 100}% ${dotOrigin.y * 100}%, rgba(200,255,0,0.05) 0%, transparent 60%), radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)`,
          backgroundSize: '100% 100%, 36px 36px',
        }}
      />

      {/* Floating cursor image follower on project hover */}
      <AnimatePresence>
        {hoverProject !== null && (
          <motion.div
            key="cursor-img"
            style={{
              position: 'fixed',
              left: cursorPos.x + 25,
              top: cursorPos.y - 120,
              width: '260px',
              height: '180px',
              pointerEvents: 'none',
              zIndex: 999,
              overflow: 'hidden',
              borderRadius: '4px',
              border: `2px solid ${accentLime}`,
              boxShadow: '0 20px 45px rgba(0,0,0,0.6)'
            }}
            initial={{ opacity: 0, scale: 0.85, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: 2 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
          >
            <img
              src={asset(projects[hoverProject]?.images?.[0] || '')}
              alt=""
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 w-full flex flex-col md:flex-row min-h-screen">
        
        {/* LEFT COLUMN: ASYMMETRIC STICKY SIDEBAR */}
        <aside className="w-full md:w-[320px] md:h-screen md:sticky md:top-0 border-b md:border-b-0 md:border-r border-white/5 p-8 flex flex-col justify-between shrink-0 bg-[#0f0f0f]/90 backdrop-blur-md">
          <AntigravityWrapper strength={6} rotationStrength={0.5} className="h-full flex flex-col justify-between w-full">
            <div className="flex flex-col gap-10">
              <div>
                <div style={{ ...displayStyle }} className="text-2xl font-black tracking-tighter uppercase flex items-center gap-2">
                  ANKUSH<span className="w-2.5 h-2.5 rounded-full inline-block animate-pulse" style={{ background: accentLime }} />
                </div>
                <div style={{ ...monoStyle }} className="text-[10px] text-white/40 uppercase mt-2 tracking-widest">// GRAPHIC & MOTION DESIGN</div>
              </div>

              {/* System logs widget */}
              <div style={{ ...monoStyle }} className="flex flex-col gap-3 text-[10px] border-t border-white/5 pt-6 text-white/50">
                <div className="flex justify-between">
                  <span>LOCAL_TIME:</span>
                  <span className="font-bold text-white">{sysTime}</span>
                </div>
                <div className="flex justify-between">
                  <span>SYS_X / SYS_Y:</span>
                  <span className="font-bold text-white">{cursorPos.x}px / {cursorPos.y}px</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>COMMISSIONS:</span>
                  <span className="font-bold px-2 py-0.5 rounded text-[8px] bg-lime-500/20 text-lime-400">ACTIVE</span>
                </div>
              </div>

              {/* Interactive Index Nav */}
              <nav style={{ ...monoStyle }} className="flex flex-col gap-3 pt-6 border-t border-white/5 text-xs">
                {[
                  { id: 'work', label: '01_SELECTED_WORKS' },
                  { id: 'about', label: '02_VISION_PROFILE' },
                  { id: 'services', label: '03_CAPABILITY_TAGS' },
                  { id: 'contact', label: '04_PROJECT_BRIEF' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      const el = document.getElementById(`ed-${tab.id}`);
                      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className="w-full text-left py-2 font-bold transition-all flex justify-between items-center group"
                    style={{ color: activeTab === tab.id ? accentLime : 'rgba(255,255,255,0.4)' }}
                  >
                    <span>{tab.label}</span>
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: accentLime }}>&lt;</span>
                  </button>
                ))}
              </nav>
            </div>

            <div style={{ ...monoStyle }} className="text-[9px] text-white/30 pt-8 border-t border-white/5 hidden md:block leading-relaxed uppercase">
              Raipur Sector // NIT Dept<br />
              Built: 2026.06.01_V2
            </div>
          </AntigravityWrapper>
        </aside>

        {/* RIGHT COLUMN: MAIN CONTENT FLOW */}
        <main className="flex-1 p-8 md:p-16 flex flex-col gap-24">
          <AntigravityWrapper className="flex flex-col gap-24 w-full">
            
            {/* HERO */}
            <section className="min-h-[50vh] flex flex-col justify-center items-start text-left">
              <div style={{ ...monoStyle, color: accentLime }} className="text-xs uppercase tracking-widest font-bold mb-4">// EDITORIAL PROFILE</div>
              <h1 style={{ ...displayStyle }} className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[0.95] uppercase max-w-4xl text-[#ffffff]">
                CREATING BOLD<br />
                VISUAL SYSTEMS FOR<br />
                <span className="text-transparent" style={{ WebkitTextStroke: '1.5px rgba(255,255,255,0.45)' }}>COMMUNITIES</span> & EVENTS.
              </h1>
              <p style={{ ...monoStyle }} className="text-xs md:text-sm text-white/60 mt-8 max-w-xl leading-relaxed">
                &gt; Graphic Designer and Video Editor with 3.5+ years building event structures, hoodies, print banners, and departmental posters. Merging strict geometric grids with extreme color contrast.
              </p>
            </section>

            {/* 01 SELECTED WORKS */}
            <section id="ed-work" className="border-t border-white/5 pt-12">
              <div style={{ ...monoStyle }} className="flex justify-between items-center text-[10px] text-white/40 uppercase mb-8 tracking-widest">
                <span>01 / SELECTED WORKS MONITOR</span>
                <span>({projects.length} ITEMS)</span>
              </div>

              <div className="flex flex-col">
                {projects.map((project, idx) => (
                  <a
                    key={idx}
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="block group border-b border-white/5 py-6 md:py-8 text-left transition-all relative overflow-hidden"
                    onMouseEnter={() => setHoverProject(idx)}
                    onMouseLeave={() => setHoverProject(null)}
                  >
                    <div className="flex items-center justify-between gap-6 relative z-10">
                      <div className="flex items-center gap-6">
                        <span style={{ ...monoStyle }} className="text-xs text-white/35 font-bold group-hover:text-lime-400">{project.number}/</span>
                        <div>
                          <h3 style={{ ...displayStyle }} className="text-2xl md:text-4xl font-extrabold uppercase tracking-tight text-white group-hover:text-lime-300 transition-colors">
                            {project.name}
                          </h3>
                          <p style={{ ...monoStyle }} className="text-[10px] text-white/40 uppercase mt-1 tracking-wider">{project.category}</p>
                        </div>
                      </div>
                      <div style={{ ...monoStyle }} className="text-2xl text-white/30 group-hover:text-lime-300 group-hover:translate-x-2 transition duration-300">
                        ↗
                      </div>
                    </div>
                    {/* Underline flash glow */}
                    <div className="absolute bottom-0 left-0 h-[1px] bg-gradient-to-r from-lime-400 via-emerald-500 to-transparent w-full transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                  </a>
                ))}
              </div>
            </section>

            {/* 02 VISION PROFILE */}
            <section id="ed-about" className="border-t border-white/5 pt-12">
              <div style={{ ...monoStyle }} className="text-[10px] text-white/40 uppercase mb-8 tracking-widest">
                <span>02 / VISION PROFILE</span>
              </div>

              <div className="grid md:grid-cols-2 gap-12 items-start">
                <div className="flex flex-col gap-6 text-left">
                  <h3 style={{ ...displayStyle }} className="text-2xl md:text-3xl font-black uppercase">
                    B.Tech Student & Lead Designer
                  </h3>
                  <p style={{ ...monoStyle }} className="text-xs text-white/60 leading-relaxed">
                    Based in Raipur, India. Working at the intersection of typography, high-impact vector artwork, and video motion flow. Actively managing departmental projects and techfest identities.
                  </p>
                  <div style={{ ...monoStyle }} className="grid grid-cols-2 gap-4 mt-4">
                    {[
                      { label: '50+ ASSETS', desc: 'Mockups & Apparel' },
                      { label: '12 TEAMS', desc: 'Direction & Leads' },
                      { label: '3.5 YEARS', desc: 'Production Exp.' },
                      { label: '2.9K AUDIENCE', desc: 'Digital Imprint' }
                    ].map((item, i) => (
                      <div key={i} className="p-3 bg-white/5 rounded border border-white/5">
                        <div className="font-bold text-white text-[11px]" style={{ color: accentLime }}>{item.label}</div>
                        <div className="text-[9px] text-white/40 mt-1 uppercase tracking-wider">{item.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3D Rotating available badge placeholder */}
                <div className="flex justify-center items-center py-10 relative w-48 h-48 mx-auto">
                  <motion.div
                    style={{
                      border: `1px dashed ${accentLime}`,
                      fontFamily: "'DM Mono', monospace"
                    }}
                    className="rounded-full w-full h-full flex items-center justify-center relative"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                  >
                    <svg viewBox="0 0 100 100" className="absolute w-full h-full">
                      <path
                        id="badgeCirclePath"
                        d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
                        fill="transparent"
                      />
                      <text className="text-[7.2px] font-bold tracking-[0.14em]" fill={accentLime}>
                        <textPath href="#badgeCirclePath" startOffset="0%">
                          ANKUSH KUMAR JAISWAL • OPEN TO WORK •
                        </textPath>
                      </text>
                    </svg>
                  </motion.div>
                  <div className="absolute text-xs uppercase tracking-[0.2em] font-bold text-white pointer-events-none">
                    STATUS_OK
                  </div>
                </div>
              </div>
            </section>

            {/* 03 CAPABILITY TAGS */}
            <section id="ed-services" className="border-t border-white/5 pt-12">
              <div style={{ ...monoStyle }} className="text-[10px] text-white/40 uppercase mb-8 tracking-widest">
                <span>03 / CAPABILITY TAGS</span>
              </div>

              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                {services.map((svc, i) => (
                  <div
                    key={i}
                    className="p-5 rounded border border-white/5 hover:border-lime-500/40 bg-white/[0.02] flex flex-col justify-between text-left group transition duration-300"
                  >
                    <div>
                      <span style={{ ...monoStyle }} className="text-[10px] text-white/35 block mb-4">CAP_SYS_{svc.number}</span>
                      <h4 style={{ ...displayStyle }} className="text-lg font-bold text-white group-hover:text-lime-300 uppercase tracking-tight mb-3">
                        {svc.title}
                      </h4>
                      <p style={{ ...monoStyle }} className="text-[11px] text-white/50 leading-relaxed">
                        {svc.description}
                      </p>
                    </div>
                    <div className="mt-6 flex justify-end">
                      <span style={{ ...monoStyle }} className="text-[10px] text-lime-400 opacity-0 group-hover:opacity-100 transition duration-300">&gt;_DEPLOYED</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 04 PROJECT BRIEF */}
            <section id="ed-contact" className="border-t border-white/5 pt-12">
              <div style={{ ...monoStyle }} className="text-[10px] text-white/40 uppercase mb-8 tracking-widest">
                <span>04 / INITIALIZE PROJECT BRIEF</span>
              </div>

              <div className="max-w-4xl text-left">
                <h3 style={{ ...displayStyle }} className="text-3xl font-black uppercase mb-6">
                  Start a Questionnaire
                </h3>
                <p style={{ ...monoStyle }} className="text-xs text-white/50 mb-10 max-w-xl leading-relaxed">
                  Provide essential brief files or parameters to analyze and allocate design bandwidth immediately.
                </p>
                <ProjectPlanner />
              </div>
            </section>

          </AntigravityWrapper>
        </main>
      </div>

      {/* Footer */}
      <footer style={{ ...monoStyle }} className="border-t border-white/5 py-6 px-8 flex justify-between items-center text-[9px] text-white/30 uppercase tracking-widest">
        <span>Ankush Kumar Jaiswal © 2026</span>
        <span>All Systems Configured</span>
      </footer>
    </div>
  );
}

function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const mouse3D = useRef({ rx: 0, ry: 0, x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      mouse3D.current.rx = ((e.clientY - cy) / cy) * -3;
      mouse3D.current.ry = ((e.clientX - cx) / cx) * 3;
      mouse3D.current.x = e.clientX;
      mouse3D.current.y = e.clientY;
    };

    let rafId: number;
    const smooth = () => {
      if (heroRef.current) {
        const el = heroRef.current;
        el.style.setProperty('--hero-rx', `${mouse3D.current.rx}deg`);
        el.style.setProperty('--hero-ry', `${mouse3D.current.ry}deg`);
      }
      rafId = requestAnimationFrame(smooth);
    };
    smooth();
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
    };
  }, []);

  return (
    <section ref={heroRef} className="relative flex min-h-screen flex-col overflow-x-clip bg-transparent pt-28 pb-12">

      {/* 3D Depth Blobs — move at different speeds creating parallax depth */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}>
        <div
          className="absolute"
          style={{
            top: '15%', left: '8%', width: '300px', height: '300px', borderRadius: '50%',
            background: 'radial-gradient(circle, var(--accent-purple) 0%, transparent 70%)',
            opacity: 0.12, filter: 'blur(50px)',
            transform: `translateZ(-80px) rotateX(var(--hero-rx, 0deg)) rotateY(var(--hero-ry, 0deg))`,
            transition: 'transform 0.5s cubic-bezier(0.25, 0.1, 0.25, 1)',
          }}
        />
        <div
          className="absolute"
          style={{
            top: '20%', right: '5%', width: '400px', height: '400px', borderRadius: '50%',
            background: 'radial-gradient(circle, var(--accent-magenta) 0%, transparent 70%)',
            opacity: 0.09, filter: 'blur(70px)',
            transform: `translateZ(-120px) rotateX(calc(var(--hero-rx, 0deg) * 1.5)) rotateY(calc(var(--hero-ry, 0deg) * 1.5))`,
            transition: 'transform 0.6s cubic-bezier(0.25, 0.1, 0.25, 1)',
          }}
        />
        <div
          className="absolute"
          style={{
            bottom: '25%', left: '20%', width: '350px', height: '350px', borderRadius: '50%',
            background: 'radial-gradient(circle, var(--accent-cyan) 0%, transparent 70%)',
            opacity: 0.07, filter: 'blur(60px)',
            transform: `translateZ(-40px) rotateX(calc(var(--hero-rx, 0deg) * 0.7)) rotateY(calc(var(--hero-ry, 0deg) * 0.7))`,
            transition: 'transform 0.4s cubic-bezier(0.25, 0.1, 0.25, 1)',
          }}
        />
      </div>

      {/* Main Hero Space */}
      <div className="my-auto flex flex-col items-center justify-center px-6 text-center md:px-12">
        <FadeIn delay={0.15} y={40} className="w-full max-w-5xl">
          <h1 className="hero-heading font-display leading-[0.9] font-black uppercase tracking-tight text-[8.2vw] sm:text-[8vw] md:text-[7.2vw] lg:text-[6.5vw] xl:text-[80px]">
            <span className="whitespace-nowrap">Transforming ideas</span>
            <br />
            into
            <br />
            <span className="cyan-magenta-gradient">Visual Reality.</span>
          </h1>
        </FadeIn>

        {/* 3D Profile Frame with New Photo */}
        <FadeIn delay={0.5} y={30} className="relative mt-8 mb-10 z-10 w-[240px] sm:w-[290px] md:w-[340px]">
          <TiltCard className="group">
            <div 
              className="relative overflow-hidden rounded-[40px] border-2 border-[var(--card-border)] bg-[var(--bg-card)] transition-all duration-300 group-hover:border-[var(--accent-violet)]/65"
              style={{ boxShadow: 'var(--profile-shadow)' }}
            >
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--bg-card)] via-transparent to-transparent z-10 opacity-85" />
              <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/35 pointer-events-none" />
              <img
                src={asset('assets/optimized/profile_new.jpg')}
                alt="Ankush Kumar Jaiswal"
                className="w-full aspect-[0.78] object-cover transition-transform duration-500 group-hover:scale-103"
              />
              <div className="absolute bottom-4 inset-x-0 text-center z-20">
                <span className="text-[10px] font-black tracking-widest text-[var(--accent-violet)] uppercase bg-black/60 px-3.5 py-1.5 rounded-full border border-white/5 font-body">
                  Available for Hire
                </span>
              </div>
            </div>
            {/* Glowing Backdrop Mesh */}
            <div className="absolute -inset-4 -z-10 rounded-[50px] bg-gradient-to-r from-[var(--accent-magenta)]/20 to-[var(--accent-cyan)]/10 blur-2xl opacity-60 transition duration-300 group-hover:opacity-100" />
          </TiltCard>
        </FadeIn>

        {/* Action and positioning banner */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 w-full max-w-5xl border-t border-[var(--card-border)] pt-8 mt-4 font-body">
          <FadeIn delay={0.3} y={20} className="text-left max-w-xs md:max-w-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] leading-relaxed">
              A Raipur-based Graphic Designer & Video Editor crafting high-contrast visual systems for communities, fests, and digital campaigns.
            </p>
          </FadeIn>

          <FadeIn delay={0.4} y={20} className="flex gap-8 text-left">
            <div>
              <div className="text-2xl font-black text-[var(--text-primary)]">3.5+</div>
              <div className="text-[10px] uppercase font-bold tracking-wider text-[var(--text-muted)] opacity-70">Years Exp.</div>
            </div>
            <div className="border-r border-[var(--card-border)] h-10" />
            <div>
              <div className="text-2xl font-black text-[var(--text-primary)]">12</div>
              <div className="text-[10px] uppercase font-bold tracking-wider text-[var(--text-muted)] opacity-70">Team Led</div>
            </div>
            <div className="border-r border-[var(--card-border)] h-10" />
            <div>
              <div className="text-2xl font-black text-[var(--text-primary)]">2.9K+</div>
              <div className="text-[10px] uppercase font-bold tracking-wider text-[var(--text-muted)] opacity-70">Audience</div>
            </div>
          </FadeIn>

          <FadeIn delay={0.45} y={20}>
            <ContactButton />
          </FadeIn>
        </div>
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-50 animated-bounce pointer-events-none text-body">
        <span className="text-[10px] font-bold tracking-widest uppercase">Scroll Down</span>
        <ChevronDown size={14} />
      </div>
    </section>
  );
}

function MarqueeRow({ images, direction }: { images: string[]; direction: 'right' | 'left' }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      if (!sectionRef.current || !rowRef.current) return;
      const sectionTop = sectionRef.current.getBoundingClientRect().top + window.scrollY;
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.25;
      const value = direction === 'right' ? offset - 300 : -(offset - 300);
      rowRef.current.style.transform = `translate3d(${value}px, 0, 0)`;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', update);
    };
  }, [direction]);

  return (
    <div ref={sectionRef} className="overflow-hidden">
      <div ref={rowRef} className="flex gap-4" style={{ willChange: 'transform' }}>
        {[...images, ...images, ...images].map((img, index) => (
          <div key={`${img}-${index}`} className="group relative overflow-hidden h-[240px] w-[360px] shrink-0 rounded-2xl border border-white/5 shadow-lg">
            <img src={asset(img)} alt="Portfolio design clip" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-103" />
            <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition duration-300 pointer-events-none" />
          </div>
        ))}
      </div>
    </div>
  );
}

function MarqueeSection() {
  return (
    <section className="bg-transparent pb-10 pt-16 sm:pt-24 md:pt-32 overflow-hidden z-20 relative">
      <div className="flex flex-col gap-4 -rotate-2 scale-103">
        <MarqueeRow images={portfolioImages.slice(0, 11)} direction="right" />
        <MarqueeRow images={portfolioImages.slice(11, 22)} direction="left" />
      </div>
    </section>
  );
}

// about section
function AboutSection() {
  return (
    <section id="about" className="relative flex min-h-screen items-center justify-center overflow-hidden bg-transparent px-5 py-24 sm:px-8 md:px-10">
      {/* Decorative corner images with high contrast frame */}
      <FadeIn delay={0.1} x={-60} y={0} duration={0.9} className="pointer-events-none absolute left-[2%] top-[6%] w-[110px] sm:w-[150px] md:left-[5%] md:w-[180px] z-10">
        <img src={asset('assets/optimized/music-1.webp')} alt="Album poster design" className="rounded-3xl border border-white/10 shadow-2xl opacity-60 hover:opacity-100 transition duration-300" />
      </FadeIn>
      <FadeIn delay={0.25} x={-60} y={0} duration={0.9} className="pointer-events-none absolute bottom-[10%] left-[3%] w-[90px] sm:w-[130px] md:left-[8%] md:w-[160px] z-10">
        <img src={asset('assets/optimized/kite-1.webp')} alt="Creative graphic illustration" className="rounded-3xl border border-white/10 shadow-2xl opacity-60" />
      </FadeIn>
      <FadeIn delay={0.15} x={60} y={0} duration={0.9} className="pointer-events-none absolute right-[2%] top-[6%] w-[110px] sm:w-[150px] md:right-[5%] md:w-[180px] z-10">
        <img src={asset('assets/optimized/merch-1.webp')} alt="AAVARTAN Hoodie mockup" className="rounded-3xl border border-white/10 shadow-2xl opacity-60" />
      </FadeIn>
      <FadeIn delay={0.3} x={60} y={0} duration={0.9} className="pointer-events-none absolute bottom-[10%] right-[3%] w-[110px] sm:w-[150px] md:right-[8%] md:w-[190px] z-10">
        <img src={asset('assets/optimized/speaker.webp')} alt="Event speaker poster visual" className="rounded-3xl border border-white/10 shadow-2xl opacity-60" />
      </FadeIn>

      <div className="relative z-20 flex max-w-4xl flex-col items-center gap-12 text-center">
        <FadeIn delay={0} y={40}>
          <h2 className="hero-heading font-display text-center text-[clamp(2.8rem,11vw,140px)] font-black uppercase leading-none tracking-tight">About me</h2>
        </FadeIn>
        <div className="flex flex-col items-center gap-12 sm:gap-16">
          <AnimatedText text="With more than three years of experience in design, i focus on visual identity, social media design, event branding, and user experience. I truly enjoy working with brands and communities that aim to stand out and present their best image. Let's build something incredible together!" />
          <FadeIn delay={0.2} y={15}>
            <ContactButton />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section
      id="services"
      className="rounded-t-[40px] bg-white px-5 py-24 sm:rounded-t-[50px] sm:px-8 sm:py-28 md:rounded-t-[60px] md:px-12 md:py-36 text-black relative z-20 font-body"
    >
      <FadeIn>
        <h2 className="mb-20 font-display text-center text-[clamp(2.8rem,11vw,140px)] font-black uppercase leading-none tracking-tight text-[#0C0C0C]">Services</h2>
      </FadeIn>
      <div className="mx-auto max-w-5xl">
        {services.map((service, index) => (
          <FadeIn key={service.title} delay={index * 0.08} y={30}>
            <article
              className="relative flex gap-6 border-t border-[rgba(12,12,12,0.12)] py-8 last:border-b sm:gap-10 sm:py-10 md:gap-16 md:py-12 group hover:bg-[#D7E2EA]/10 px-4 transition-all duration-300 rounded-2xl cursor-pointer overflow-hidden items-center"
            >
              <span className="w-[20%] sm:w-[15%] shrink-0 text-[clamp(2rem,8vw,90px)] font-black font-display leading-none text-[#0C0C0C]/35 group-hover:text-[#7621B0] transition duration-200">{service.number}</span>
              <div className="pt-1 sm:pt-3 text-left flex-1 transition-all duration-300 group-hover:translate-x-2">
                <h3 className="text-[clamp(1.1rem,2vw,1.8rem)] font-black font-display uppercase text-[#0C0C0C] tracking-wide">{service.title}</h3>
                <p className="mt-2.5 max-w-xl text-[clamp(0.85rem,1.4vw,1.1rem)] font-light leading-relaxed text-[#4A4A4A]">{service.description}</p>
              </div>

              {/* Modern inline sliding right preview image */}
              <div className="hidden md:block w-0 group-hover:w-[240px] h-[130px] rounded-2xl overflow-hidden shadow-2xl opacity-0 group-hover:opacity-100 transition-all duration-500 ease-out transform scale-95 group-hover:scale-100 shrink-0 border border-black/10 z-10 self-center">
                <img src={asset(service.previewImage)} alt={service.title} className="w-full h-full object-cover" />
              </div>
            </article>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, index, total }: { project: typeof projects[number]; index: number; total: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start start'] });
  
  const targetScale = 1 - (total - 1 - index) * 0.035;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [0, -10]);

  return (
    <div ref={ref} className="relative h-[85vh] perspective-3d font-body">
      <motion.article
        onMouseMove={handleCardMouseMove}
        className="glow-card glow-card-magenta sticky rounded-[40px] border border-[var(--card-border)] bg-[var(--bg-card)]/90 p-5 sm:rounded-[50px] sm:p-7 md:rounded-[60px] md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-md"
        style={{
          scale,
          rotateX,
          top: `calc(6.5rem + ${index * 26}px)`,
          transformStyle: 'preserve-3d'
        } as any}
      >
        <AntigravityWrapper strength={6} rotationStrength={0.5} className="w-full h-full flex flex-col justify-between">
          {/* Alignment Corrected Heading Container */}
          <div className="mb-6 flex flex-col gap-4 text-[var(--text-primary)] lg:flex-row lg:items-end lg:justify-between w-full min-w-0">
            <div className="flex flex-1 items-end gap-3 min-w-0">
              <span className="hero-heading font-display text-[clamp(2rem,6vw,90px)] font-black leading-none shrink-0">{project.number}</span>
              <div className="pb-1 text-left flex-1 min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent-violet)] font-body">{project.category}</p>
                <h3 className="text-[clamp(1.3rem,3.2vw,2.8rem)] font-black font-display uppercase leading-tight mt-1 break-words whitespace-normal">{project.name}</h3>
                <p className="text-xs font-light text-[var(--text-muted)] mt-1.5 max-w-lg hidden sm:block font-body">{project.desc}</p>
              </div>
            </div>
            <div className="shrink-0 flex justify-start lg:justify-end">
              <LiveProjectButton href={project.href} />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-[38%_62%]">
            <div className="grid gap-4">
              <img src={asset(project.images[0])} alt={`${project.name} grid component 1`} className="h-[clamp(110px,14vw,200px)] w-full rounded-[30px] object-cover border border-white/5 shadow-md sm:rounded-[40px]" />
              <img src={asset(project.images[1])} alt={`${project.name} grid component 2`} className="h-[clamp(140px,18vw,280px)] w-full rounded-[30px] object-cover border border-white/5 shadow-md sm:rounded-[40px]" />
            </div>
            <img src={asset(project.images[2])} alt={`${project.name} major visual mock`} className="h-full min-h-[290px] w-full rounded-[30px] object-cover border border-white/5 shadow-lg sm:rounded-[40px]" />
          </div>
        </AntigravityWrapper>
      </motion.article>
    </div>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className="relative z-20 -mt-10 rounded-t-[40px] bg-[var(--bg-card)] px-5 py-24 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:py-28 md:-mt-14 md:rounded-t-[60px] md:px-12 md:py-36 font-body">
      <FadeIn>
        <h2 className="hero-heading font-display mb-20 text-center text-[clamp(2.8rem,11vw,140px)] font-black uppercase leading-none tracking-tight">Projects</h2>
      </FadeIn>
      <div className="mx-auto max-w-6xl">
        {projects.map((project, index) => (
          <ProjectCard key={project.name} project={project} index={index} total={projects.length} />
        ))}
      </div>
    </section>
  );
}

function App() {
  const [layoutStyle, setLayoutStyle] = useState(() => localStorage.getItem('ankush-portfolio-layout') || 'kinetic');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-layout', layoutStyle);
  }, [layoutStyle]);

  useEffect(() => {
    if (layoutStyle === 'cyber') return;

    // Initialize Lenis Smooth Inertial scroll
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Bind navigation smooth anchor jumps via Lenis
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (href && href.startsWith('#') && href.length > 1) {
        e.preventDefault();
        const element = document.querySelector(href);
        if (element) {
          lenis.scrollTo(element, { offset: -30 });
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      lenis.destroy();
      document.removeEventListener('click', handleAnchorClick);
    };
  }, [layoutStyle]);

  if (layoutStyle === 'cyber') {
    return (
      <>
        <ThemeSwitcher activeLayout={layoutStyle} onLayoutChange={setLayoutStyle} />
        <CursorClickEffect />
        <EditorialGridView />
      </>
    );
  }

  if (layoutStyle === 'minimal') {
    return (
      <>
        <ThemeSwitcher activeLayout={layoutStyle} onLayoutChange={setLayoutStyle} />
        <CursorClickEffect />
        <CinematicView />
      </>
    );
  }

  return (
    <main className="relative min-h-screen overflow-x-clip bg-transparent transition-colors duration-300">
      <title>Ankush Kumar Jaiswal — Portfolio</title>
      
      {/* Dynamic 3D Grid Overlay behind content */}
      <div className="grid-overlay" />

      {/* 3D Dynamic Particle Wave Background */}
      <CyberFieldBackground />

      {/* Dynamic Cursor Click Effect Overlay */}
      <CursorClickEffect />

      {/* Antigravity Particle Field — full page, particles repel from cursor */}
      <div className="pointer-events-none fixed inset-0 z-[5] overflow-hidden">
        <AntigravityParticles
          count={160}
          repelRadius={130}
          repelStrength={7}
          returnSpeed={0.07}
          damping={0.80}
          particleSize={2}
          opacity={0.35}
        />
      </div>

      {/* Theme Switcher Widget */}
      <ThemeSwitcher activeLayout={layoutStyle} onLayoutChange={setLayoutStyle} />

      {/* Globally Fixed Sticky Header Navigation */}
      <nav className={`fixed top-0 inset-x-0 z-[100] flex items-center justify-between px-6 transition-all duration-300 ${
        isScrolled 
          ? 'py-3 md:py-4 bg-[var(--bg-primary)]/85 backdrop-blur-md border-b border-[var(--card-border)] shadow-[0_4px_30px_rgba(0,0,0,0.5)]' 
          : 'py-5 md:py-6 bg-transparent border-b border-transparent'
      }`}>
        <a href="#" className="flex items-center gap-2 font-black font-display uppercase tracking-wider text-[var(--text-primary)]">
          <span className="h-2 w-2 rounded-full bg-[var(--accent-cyan)]" />
          ANKUSH
        </a>
        <div className="hidden sm:flex items-center gap-8 text-xs font-bold uppercase tracking-widest md:gap-10 md:text-sm font-body">
          <a href="#about" className={`transition hover:text-[var(--text-primary)] ${isScrolled ? 'text-[var(--text-primary)]/80' : 'text-[var(--text-muted)]'}`}>About</a>
          <a href="#services" className={`transition hover:text-[var(--text-primary)] ${isScrolled ? 'text-[var(--text-primary)]/80' : 'text-[var(--text-muted)]'}`}>Services</a>
          <a href="#projects" className={`transition hover:text-[var(--text-primary)] ${isScrolled ? 'text-[var(--text-primary)]/80' : 'text-[var(--text-muted)]'}`}>Projects</a>
          <a href="#showroom" className={`transition hover:text-[var(--text-primary)] ${isScrolled ? 'text-[var(--text-primary)]/80' : 'text-[var(--text-muted)]'}`}>Showroom</a>
          <a href="#experience" className={`transition hover:text-[var(--text-primary)] ${isScrolled ? 'text-[var(--text-primary)]/80' : 'text-[var(--text-muted)]'}`}>Experience</a>
          <a href="#skills" className={`transition hover:text-[var(--text-primary)] ${isScrolled ? 'text-[var(--text-primary)]/80' : 'text-[var(--text-muted)]'}`}>Toolkit</a>
        </div>
        <a
          href="#planner"
          className="flex items-center gap-1.5 rounded-full border border-[var(--card-border)] bg-[var(--bg-secondary)] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] transition hover:border-[var(--accent-violet)] font-body"
        >
          Planner <MessageSquare size={14} className="text-[var(--accent-cyan)]" />
        </a>
      </nav>

      {/* Hero Page */}
      <AntigravityWrapper>
        <HeroSection />
        
        {/* Parquee Sliding Reels */}
        <MarqueeSection />
        
        {/* About Description */}
        <AboutSection />
        
        {/* Services Grid (White background section) */}
        <ServicesSection />
      </AntigravityWrapper>
      
      {/* Projects Sticky Stack */}
      <ProjectsSection />
      
      <AntigravityWrapper>
        {/* Design Showroom & Archive */}
        <PortfolioShowroom />
        
        {/* Interactive experience Timeline */}
        <ExperienceTimeline />
        
        {/* Glowing Skills Panel */}
        <SkillsGrid />
        
        {/* Form Project Planner */}
        <div id="planner">
          <ProjectPlanner />
        </div>

        {/* Footer Social Board */}
        <section id="contact" className="bg-[var(--bg-card)] border-t border-[var(--card-border)] px-5 py-24 text-center sm:px-8 md:px-12 relative z-20 font-body">
          <FadeIn>
            <div className="mx-auto flex max-w-4xl flex-col items-center gap-10">
              <Sparkles className="text-[var(--accent-cyan)]" size={42} />
              <h2 className="hero-heading font-display text-[clamp(2.5rem,10vw,100px)] font-black uppercase leading-none tracking-tight">Let&apos;s Build</h2>
              <p className="max-w-2xl text-base sm:text-lg font-light uppercase tracking-widest text-[var(--text-muted)] leading-relaxed">
                Refusing to look ordinary. Let&apos;s collaborate on your next campaign, merchandise line, or premium visual branding.
              </p>
              
              <div className="flex flex-wrap items-center justify-center gap-4 mt-4">
                <a
                  href="#planner"
                  className="inline-flex items-center justify-center rounded-full px-8 py-3.5 text-sm font-bold uppercase tracking-widest text-white transition hover:scale-[1.04]"
                  style={{
                    background: 'linear-gradient(123deg, var(--bg-primary) 7%, var(--accent-purple) 37%, var(--accent-violet) 72%, var(--accent-orange) 100%)',
                    boxShadow: '0px 4px 15px var(--accent-shadow-color), 4px 4px 12px var(--accent-purple) inset'
                  }}
                >
                  Plan Project Brief
                </a>
                <a href="https://www.behance.net/ankushjaiswal5" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[var(--card-border)] bg-[var(--bg-card)] px-8 py-3.5 text-sm font-bold uppercase tracking-widest text-[var(--text-primary)] transition hover:bg-[var(--text-primary)]/5 hover:border-[var(--text-primary)]">
                  Behance <ArrowUpRight size={18} />
                </a>
                <a href="mailto:thisisankushjaiswal@gmail.com" className="inline-flex items-center gap-2 rounded-full border border-[var(--card-border)] bg-[var(--bg-card)] px-8 py-3.5 text-sm font-bold uppercase tracking-widest text-[var(--text-primary)] transition hover:bg-[var(--text-primary)]/5 hover:border-[var(--text-primary)]">
                  <Mail size={18} /> Direct Email
                </a>
              </div>
              
              <div className="mt-12 text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)]/50 font-body">
                © {new Date().getFullYear()} Ankush Kumar Jaiswal. All rights reserved.
              </div>
            </div>
          </FadeIn>
        </section>
      </AntigravityWrapper>
    </main>
  );
}

export default App;
