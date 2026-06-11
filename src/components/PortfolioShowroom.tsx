import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, RotateCcw, ArrowUpRight, FileText } from 'lucide-react';

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

interface PortfolioItem {
  id: number;
  name: string;
  category: 'merch' | 'id-card' | 'poster' | 'graphics';
  img: string;
  desc: string;
}

const portfolioItems: PortfolioItem[] = [
  // Merchandise (15 items)
  { id: 1, name: 'Aavartan T-Shirt Mockup', category: 'merch', img: 'assets/portfolios/Aavartan Tshirt.webp', desc: 'Graphic merchandise concept design for Techfest Aavartan.' },
  { id: 2, name: 'Head Coordinator Hoodie', category: 'merch', img: 'assets/portfolios/HC merch-01.webp', desc: 'Custom hoodie design for head coordinators of the event.' },
  { id: 3, name: 'Core Team Hoodie Mockup', category: 'merch', img: 'assets/portfolios/MERCH Cores-01.webp', desc: 'Special edition black core team merchandise design.' },
  { id: 4, name: 'Core Team Black Hoodie', category: 'merch', img: 'assets/portfolios/MERCH Cores-BLK-01.webp', desc: 'Textured graphic design on apparel mockups.' },
  { id: 5, name: 'Techfest Event Apparel', category: 'merch', img: 'assets/portfolios/MERCH3-01.webp', desc: 'Bold lettering combined with typography elements.' },
  { id: 6, name: 'Organizing Committee Hoodie', category: 'merch', img: 'assets/portfolios/OC merch-01.webp', desc: 'Custom typography design for event managers.' },
  { id: 7, name: 'Executive Member Mockup', category: 'merch', img: 'assets/portfolios/Merch EXECUTIVEs-01.webp', desc: 'Staff merchandise concept with brand alignment.' },
  { id: 8, name: 'HC & OC Hoodie', category: 'merch', img: 'assets/portfolios/Merch HC OC-01.webp', desc: 'Coordinated apparel graphics for leadership teams.' },
  { id: 9, name: 'Executive Black Edition', category: 'merch', img: 'assets/portfolios/New Merch EXE-BLK-01.webp', desc: 'Sleek black series apparel designs.' },
  { id: 10, name: 'OC Apparel Print Mockup', category: 'merch', img: 'assets/portfolios/OCs Mockup-01.webp', desc: 'High-contrast branding layouts on clothing.' },
  { id: 11, name: 'Special Print Edition 04', category: 'merch', img: 'assets/portfolios/MERCH4-01.webp', desc: 'Custom graphic merch print edition.' },
  { id: 12, name: 'Special Print Edition 05', category: 'merch', img: 'assets/portfolios/MERCH5-01.webp', desc: 'Creative typography print and mock.' },
  { id: 13, name: 'Special Print Edition 06', category: 'merch', img: 'assets/portfolios/MERCH6-01.webp', desc: 'Minimalist brand print concepts.' },
  { id: 14, name: 'Special Print Edition 08', category: 'merch', img: 'assets/portfolios/MERCH 8-01.webp', desc: 'High contrast dynamic typography series.' },
  { id: 15, name: 'Exclusive Merchandise Design', category: 'merch', img: 'assets/portfolios/Merch Exclusive.webp', desc: 'Premium apparel design with glowing accent elements.' },

  // ID Cards (11 items)
  { id: 16, name: 'Funky Theme ID Concept', category: 'id-card', img: 'assets/portfolios/Funky Id Card_.webp', desc: 'Playful color combinations on badge identity design.' },
  { id: 17, name: 'Committee Lead ID Card', category: 'id-card', img: 'assets/portfolios/Heads ID CARD 02-01.webp', desc: 'Coordinating head identity credential layout.' },
  { id: 18, name: 'Executive Pass', category: 'id-card', img: 'assets/portfolios/Heads ID CARD-01.webp', desc: 'Formal hierarchy designation card visuals.' },
  { id: 19, name: 'Techfest Pass ID', category: 'id-card', img: 'assets/portfolios/ID Card 66-01.webp', desc: 'Standard staff entry pass mockups.' },
  { id: 20, name: 'Networking Pass', category: 'id-card', img: 'assets/portfolios/ID Card NW 01-01.webp', desc: 'Event identification design for networking zones.' },
  { id: 21, name: 'Orange Theme Staff ID', category: 'id-card', img: 'assets/portfolios/ID Card ORange-01.webp', desc: 'Bright accent corporate style badges.' },
  { id: 22, name: 'Volunteer Pass', category: 'id-card', img: 'assets/portfolios/ID Card Volunteers-01.webp', desc: 'Special security clearance volunteer badge.' },
  { id: 23, name: 'Vigyaan Organizer Pass', category: 'id-card', img: 'assets/portfolios/Vigyaan id_Mesa de trabajo 1.webp', desc: 'Departmental event team identity passes.' },
  { id: 24, name: 'Id Card Basic', category: 'id-card', img: 'assets/portfolios/Id Card Basic.webp', desc: 'Minimalist clean corporate credentials design.' },
  { id: 25, name: 'Volunteer Badge Variant', category: 'id-card', img: 'assets/portfolios/ID Card55-01.webp', desc: 'Alternative badge design layout with bold details.' },
  { id: 26, name: 'Head Coordinators ID Card', category: 'id-card', img: 'assets/portfolios/Head Coordinators Id.pdf', desc: 'Official coordinator badge archive (PDF Format).' },

  // Posters (24 items)
  { id: 27, name: 'Techfest Countdown', category: 'poster', img: 'assets/portfolios/3 Days Left.webp', desc: 'Count-down campaign poster graphic.' },
  { id: 28, name: 'Official Excellence Certificate', category: 'poster', img: 'assets/portfolios/Certificate of Achievement_2c Ecer Background-16.webp', desc: 'High-end certificate of achievement layout.' },
  { id: 29, name: 'Participant Certification', category: 'poster', img: 'assets/portfolios/Certificate of participation_2c Ecer Background-16.webp', desc: 'Coordinated certificate template designs.' },
  { id: 30, name: 'Cosmoscape Core Artwork', category: 'poster', img: 'assets/portfolios/Cosmoscape Design.webp', desc: 'High-contrast typography vector art print.' },
  { id: 31, name: 'Cosmoscape Visual Theme', category: 'poster', img: 'assets/portfolios/Cosmoscape Theme.webp', desc: 'Event theme backdrop and billboard visuals.' },
  { id: 32, name: 'E-Cell Speaker Session', category: 'poster', img: 'assets/portfolios/Ecell Speaker Session.webp', desc: 'Clean geometric layout for entrepreneurship talks.' },
  { id: 33, name: 'National Engineers Day', category: 'poster', img: 'assets/portfolios/Engineers day.webp', desc: 'Minimalist engineers day banner art.' },
  { id: 34, name: 'Valorant Tournament Campaign', category: 'poster', img: 'assets/portfolios/Event Valo 2-01.webp', desc: 'High-energy e-sports tournament promotional graphics.' },
  { id: 35, name: 'Friendship Cafe Poster', category: 'poster', img: 'assets/portfolios/Friendship Cafe.webp', desc: 'Branded coffee-shop flyer and media post.' },
  { id: 36, name: 'Gandhi Jayanti Memorial', category: 'poster', img: 'assets/portfolios/Gandhi Jayanti Poster.webp', desc: 'National holiday commemorative graphic design.' },
  { id: 37, name: 'Indian Heritage Portrait Art', category: 'poster', img: 'assets/portfolios/Gandhi bhoi-01.webp', desc: 'Coordinated cultural vector art layouts.' },
  { id: 38, name: '3D Independence Day', category: 'poster', img: 'assets/portfolios/Independence Day 3d.webp', desc: 'Depth layers rendering for Independence Day.' },
  { id: 39, name: 'Independence Day Campaign', category: 'poster', img: 'assets/portfolios/Independence Day.webp', desc: 'Digital social flyers celebrating national holiday.' },
  { id: 40, name: '78th Independence Day Creative', category: 'poster', img: 'assets/portfolios/Independence day_.webp', desc: 'National pride event collateral and print graphics.' },
  { id: 41, name: 'Reaction Racing Competition', category: 'poster', img: 'assets/portfolios/Reacction Racing 2222-01.webp', desc: 'Speed and race event promotional flyer.' },
  { id: 42, name: 'Real Cosmos Space Concept', category: 'poster', img: 'assets/portfolios/Real Cosmos_.webp', desc: 'Atmospheric depth space concept print.' },
  { id: 43, name: 'Annual Recruitment Campaign', category: 'poster', img: 'assets/portfolios/Reqruitment Poster_.webp', desc: 'Recruitment banner for committee selections.' },
  { id: 44, name: 'Stitchup Style Fashion Poster', category: 'poster', img: 'assets/portfolios/Stitchup Style.webp', desc: 'Modern high-contrast apparel brand print.' },
  { id: 45, name: 'Technotimes Weekly Edition', category: 'poster', img: 'assets/portfolios/Technotimes Tuesday-01.webp', desc: 'Weekly newsletter cover layout design.' },
  { id: 46, name: 'Technotimes Trojan Edition', category: 'poster', img: 'assets/portfolios/technotimes - Trojan-01.webp', desc: 'Abstract cover design for student publications.' },
  { id: 47, name: 'Orientation Session Flyer', category: 'poster', img: 'assets/portfolios/session poster-01.webp', desc: 'Dept leads orientation program announcement.' },
  { id: 48, name: 'Valorant Tournament Pass', category: 'poster', img: 'assets/portfolios/Valorant Tournament.webp', desc: 'High-contrast gaming flyer for e-sports.' },
  { id: 49, name: 'Genius Coaching Flyer', category: 'poster', img: 'assets/portfolios/Genius Coaching.webp', desc: 'Branded promotional poster for educational institution.' },
  { id: 50, name: 'Mahatma Gandhi Memorial Flyer', category: 'poster', img: 'assets/portfolios/gandhi1313-01.webp', desc: 'Commemorative visual layout for Gandhi Jayanti.' },

  // YouTube Thumbnails & Socials (14 items)
  { id: 51, name: 'Cyber Gaming Thumbnail', category: 'graphics', img: 'assets/portfolios/Gaming YouTube Thumbnail.webp', desc: 'YouTube thumbnail designed for gaming stream channels.' },
  { id: 52, name: 'Creative Process Thumbnail', category: 'graphics', img: 'assets/portfolios/Thumbnail 3.webp', desc: 'Visual arts software tutorial cover graphic.' },
  { id: 53, name: 'Editing Tutorial Thumbnail', category: 'graphics', img: 'assets/portfolios/Yt thumbnail 2.webp', desc: 'High-contrast YouTube cover for video editing guide.' },
  { id: 54, name: 'Branding Portfolio Thumbnail', category: 'graphics', img: 'assets/portfolios/Yt thumbnail_.webp', desc: 'Custom project cover for portfolio showcasing.' },
  { id: 55, name: 'Ankush Personal Branding Identity', category: 'graphics', img: 'assets/portfolios/ANKUSH.webp', desc: 'Visual personal identity and signature art.' },
  { id: 56, name: 'Abstract Vector Element', category: 'graphics', img: 'assets/portfolios/Untitled-1-02.webp', desc: 'Geometric vector vector illustration asset.' },
  { id: 57, name: 'Social Media Concept A', category: 'graphics', img: 'assets/portfolios/IMG-20230605-WA0002.webp', desc: 'Social campaign template layout.' },
  { id: 58, name: 'Social Media Concept B', category: 'graphics', img: 'assets/portfolios/IMG-20230605-WA0003.webp', desc: 'Corporate presentation slide element.' },
  { id: 59, name: 'Social Media Concept C', category: 'graphics', img: 'assets/portfolios/IMG-20230605-WA0006.webp', desc: 'Visual card design for department.' },
  { id: 60, name: 'Social Media Concept D', category: 'graphics', img: 'assets/portfolios/IMG-20230605-WA0007.webp', desc: 'Online webinar speaker announcement card.' },
  { id: 61, name: 'Social Media Concept E', category: 'graphics', img: 'assets/portfolios/IMG-20230605-WA0014.webp', desc: 'High-fidelity social post graphic design template.' },
  { id: 62, name: 'Social Media Concept F', category: 'graphics', img: 'assets/portfolios/IMG-20230606-WA0011.webp', desc: 'Custom graphic announcement asset.' },
  { id: 63, name: 'Social Media Concept G', category: 'graphics', img: 'assets/portfolios/IMG-20230606-WA0012.webp', desc: 'Visual poster layout for online engagement.' },
  { id: 64, name: 'Social Media Concept H', category: 'graphics', img: 'assets/portfolios/IMG-20230906-WA0001.webp', desc: 'Celebratory graphic poster for social channels.' }
];

const sections = [
  { 
    id: 'merch', 
    number: '01', 
    title: 'Merchandise & Apparel Archive', 
    desc: 'High-impact hoodie, t-shirt, and print design mockups developed for teams and events.', 
    gridClass: 'grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4', 
    aspect: 'aspect-square' 
  },
  { 
    id: 'id-card', 
    number: '02', 
    title: 'Identity Passes & Badges', 
    desc: 'Professional custom credentials, passes, and security badge layouts.', 
    gridClass: 'grid gap-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5', 
    aspect: 'aspect-[2/3]' 
  },
  { 
    id: 'poster', 
    number: '03', 
    title: 'Event Posters & Visual Campaigns', 
    desc: 'Complete high-fidelity marketing creatives, festival banners, and e-sports announcements.', 
    gridClass: 'grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4', 
    aspect: 'aspect-[1/1.414]' 
  },
  { 
    id: 'graphics', 
    number: '04', 
    title: 'Thumbnails & Social Media Creatives', 
    desc: 'High-contrast YouTube tutorial thumbnails and online promotional cards.', 
    gridClass: 'grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4', 
    aspect: 'custom-graphics' 
  }
];

export default function PortfolioShowroom() {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [zoomScale, setZoomScale] = useState<number>(1);

  // We maintain a flattened order of items for active filter / lightbox cycling
  const openLightbox = (id: number) => {
    const index = portfolioItems.findIndex((item) => item.id === id);
    setLightboxIndex(index);
    setZoomScale(1);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const navigateLightbox = (dir: 'next' | 'prev') => {
    if (lightboxIndex === null) return;
    let nextIndex = dir === 'next' ? lightboxIndex + 1 : lightboxIndex - 1;
    if (nextIndex >= portfolioItems.length) nextIndex = 0;
    if (nextIndex < 0) nextIndex = portfolioItems.length - 1;
    setLightboxIndex(nextIndex);
    setZoomScale(1);
  };

  const toggleSection = (sectionId: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  // Helper to check aspect ratio for graphics items dynamically
  const getGraphicsAspect = (imgName: string) => {
    const lower = imgName.toLowerCase();
    if (lower.includes('thumbnail') || lower.includes('yt')) {
      return 'aspect-[16/9]';
    }
    return 'aspect-square';
  };

  return (
    <section id="showroom" className="relative z-20 px-5 py-24 bg-[var(--bg-primary)] border-t border-[var(--card-border)] text-[var(--text-primary)] font-body">
      <div className="mx-auto max-w-6xl">
        
        {/* Main Header */}
        <div className="mb-16 text-center">
          <h2 className="hero-heading font-display text-[clamp(2.5rem,8vw,90px)] font-black uppercase leading-none tracking-tight">
            Design Showroom
          </h2>
          <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[var(--text-muted)] font-bold max-w-xl mx-auto leading-relaxed">
            A comprehensive, categorized visual archive of merchandise, event credentials, print materials, and digital social media creatives.
          </p>
        </div>

        {/* Sticky Sub-Navigation */}
        <div className="sticky top-4 z-40 mb-20 flex flex-wrap items-center justify-center gap-2 p-1.5 mx-auto w-fit rounded-full bg-[var(--bg-secondary)] border border-[var(--card-border)] backdrop-blur-md">
          {sections.map((sec) => (
            <a
              key={sec.id}
              href={`#showroom-${sec.id}`}
              className="rounded-full px-4 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-all duration-300 hover:bg-white/5"
            >
              {sec.title.split(' & ')[0].split(' ')[0]}
            </a>
          ))}
        </div>

        {/* Grid Sections */}
        <div className="space-y-28">
          {sections.map((section) => {
            const allSectionItems = portfolioItems.filter(item => item.category === section.id);
            const isExpanded = expandedSections[section.id] || false;
            const visibleItems = isExpanded ? allSectionItems : allSectionItems.slice(0, 8);
            const hasMore = allSectionItems.length > 8;

            return (
              <div key={section.id} id={`showroom-${section.id}`} className="scroll-mt-24 text-left">
                {/* Section Header */}
                <div className="mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-[var(--card-border)] pb-6">
                  <div className="flex gap-4 items-start md:items-end">
                    <span className="font-display text-5xl md:text-6xl font-black leading-none outline-text tracking-tighter opacity-20 shrink-0">
                      {section.number}
                    </span>
                    <div>
                      <h3 className="text-xl md:text-2xl font-black font-display uppercase tracking-wide text-white">
                        {section.title}
                      </h3>
                      <p className="text-xs text-[var(--text-muted)] mt-1 font-body">
                        {section.desc}
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[var(--accent-cyan)] shrink-0 px-3 py-1.5 rounded-md bg-[var(--bg-card)] border border-[var(--card-border)]">
                    {allSectionItems.length} Projects
                  </span>
                </div>

                {/* Grid */}
                <div className={section.gridClass}>
                  <AnimatePresence mode="popLayout">
                    {visibleItems.map((item) => {
                      const isPdf = item.img.toLowerCase().endsWith('.pdf');
                      const aspectClass = section.aspect === 'custom-graphics' 
                        ? getGraphicsAspect(item.img) 
                        : section.aspect;

                      return (
                        <motion.article
                          key={item.id}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                          className={`glow-card glow-card-magenta group relative overflow-hidden rounded-[20px] border border-[var(--card-border)] bg-[var(--bg-card)] cursor-pointer will-change-transform ${aspectClass}`}
                          onClick={() => openLightbox(item.id)}
                        >
                          {isPdf ? (
                            /* PDF Preview Container */
                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#1b1429] to-[#0c0817] p-4 text-center">
                              <div className="mb-3 rounded-2xl bg-red-500/10 border border-red-500/20 p-4 text-red-400 group-hover:scale-110 transition duration-300">
                                <FileText size={32} />
                              </div>
                              <span className="text-[9px] uppercase font-black tracking-widest text-[var(--accent-cyan)] mb-1 block">PDF File</span>
                              <h4 className="text-[11px] font-black uppercase text-white/90 line-clamp-2 leading-snug px-3 font-display">
                                {item.name}
                              </h4>
                            </div>
                          ) : (
                            /* Image Render */
                            <img
                              src={asset(item.img)}
                              alt={item.name}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          )}

                          {/* Hover overlay metadata */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-left text-white">
                            <span className="text-[9px] font-black uppercase tracking-widest text-[var(--accent-cyan)] mb-1 block">
                              {item.category === 'merch' && 'Apparel / Merchandise'}
                              {item.category === 'id-card' && 'ID Card / Pass'}
                              {item.category === 'poster' && 'Campaign Poster'}
                              {item.category === 'graphics' && 'Tutorial & Socials'}
                            </span>
                            <h4 className="text-xs font-black font-display uppercase tracking-tight line-clamp-1">
                              {item.name}
                            </h4>
                            <p className="text-[10px] text-white/60 font-light mt-1 line-clamp-2">
                              {item.desc}
                            </p>
                            <div className="absolute top-4 right-4 h-8 w-8 rounded-full bg-white/10 flex items-center justify-center text-white shrink-0 group-hover:scale-110 transition duration-300">
                              <Maximize2 size={12} />
                            </div>
                          </div>
                        </motion.article>
                      );
                    })}
                  </AnimatePresence>
                </div>

                {/* Section Toggle Buttons */}
                {hasMore && (
                  <div className="mt-8 flex justify-center border-t border-[var(--card-border)]/40 pt-6">
                    <button
                      onClick={() => toggleSection(section.id)}
                      className="inline-flex items-center justify-center rounded-full border border-[var(--card-border)] bg-[var(--bg-card)] px-6 py-2.5 text-[10px] font-bold uppercase tracking-widest text-[var(--text-primary)] transition hover:bg-[var(--text-primary)]/5 hover:border-[var(--text-primary)] hover:scale-103 active:scale-97"
                    >
                      {isExpanded ? 'Show Less Projects' : `Show All ${allSectionItems.length} Projects`}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox / Detail Viewer Modal Overlay */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 p-4 md:p-8 backdrop-blur-md"
          >
            {/* Close handler on background click */}
            <div className="absolute inset-0" onClick={closeLightbox} />

            {/* Lightbox Panel Box */}
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="relative w-full max-w-5xl h-[85vh] rounded-[32px] border border-white/10 bg-[#0C0C0C]/90 p-4 md:p-6 shadow-2xl flex flex-col md:flex-row gap-6 items-center overflow-hidden z-10"
            >
              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 h-10 w-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition z-55"
              >
                <X size={20} />
              </button>

              {/* Lightbox Action Controls Bar */}
              {!portfolioItems[lightboxIndex].img.toLowerCase().endsWith('.pdf') && (
                <div className="absolute top-4 left-4 flex gap-2 z-55">
                  <button
                    onClick={() => setZoomScale((prev) => Math.min(3, prev + 0.25))}
                    title="Zoom In"
                    className="h-10 w-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition"
                  >
                    <ZoomIn size={18} />
                  </button>
                  <button
                    onClick={() => setZoomScale((prev) => Math.max(1, prev - 0.25))}
                    title="Zoom Out"
                    className="h-10 w-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition"
                  >
                    <ZoomOut size={18} />
                  </button>
                  <button
                    onClick={() => setZoomScale(1)}
                    title="Reset Zoom"
                    className="h-10 w-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition"
                  >
                    <RotateCcw size={18} />
                  </button>
                </div>
              )}

              {/* Left/Right Navigation Arrows */}
              <button
                onClick={() => navigateLightbox('prev')}
                className="absolute left-4 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition z-55"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={() => navigateLightbox('next')}
                className="absolute right-4 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition z-55"
              >
                <ChevronRight size={24} />
              </button>

              {/* Large Content Frame */}
              <div className="flex-1 w-full h-[60%] md:h-full flex items-center justify-center overflow-hidden rounded-2xl bg-black/40 border border-white/5 relative">
                {portfolioItems[lightboxIndex].img.toLowerCase().endsWith('.pdf') ? (
                  /* Custom Beautiful PDF Display inside Lightbox */
                  <div className="w-full max-w-md p-8 text-center flex flex-col items-center justify-center">
                    <FileText size={64} className="text-red-500 mb-6 animate-pulse" />
                    <h3 className="text-lg font-black uppercase text-white tracking-wide font-display">
                      {portfolioItems[lightboxIndex].name}
                    </h3>
                    <p className="text-xs text-white/50 mt-2 mb-8 max-w-xs leading-relaxed font-body">
                      This credential design is archived in high-fidelity PDF vector format.
                    </p>
                    <div className="flex flex-wrap gap-3 justify-center">
                      <a
                        href={asset(portfolioItems[lightboxIndex].img)}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full bg-[var(--accent-purple)] hover:bg-[var(--accent-violet)] text-white px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-2 border border-[var(--accent-violet)]"
                      >
                        View PDF <ArrowUpRight size={14} />
                      </a>
                      <a
                        href={asset(portfolioItems[lightboxIndex].img)}
                        download
                        className="rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition duration-300"
                      >
                        Download PDF
                      </a>
                    </div>
                  </div>
                ) : (
                  /* Large Image Zoom Frame */
                  <motion.img
                    key={portfolioItems[lightboxIndex].id}
                    src={asset(portfolioItems[lightboxIndex].img)}
                    alt={portfolioItems[lightboxIndex].name}
                    style={{ scale: zoomScale }}
                    className="max-w-full max-h-full object-contain transition-transform duration-200 cursor-grab active:cursor-grabbing"
                    drag
                    dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
                    dragElastic={0.1}
                  />
                )}
              </div>

              {/* Text Sidebar Panel */}
              <div className="w-full md:w-[320px] shrink-0 text-left flex flex-col justify-between h-[30%] md:h-full py-4 md:py-6">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[var(--accent-cyan)] font-body">
                    {portfolioItems[lightboxIndex].category === 'merch' && 'Apparel & Merchandise'}
                    {portfolioItems[lightboxIndex].category === 'id-card' && 'Identity Pass Pass'}
                    {portfolioItems[lightboxIndex].category === 'poster' && 'Creative Event Poster'}
                    {portfolioItems[lightboxIndex].category === 'graphics' && 'Social Graphics & Media'}
                  </span>
                  
                  <h3 className="text-xl md:text-2xl font-black font-display uppercase tracking-wide text-white mt-2 leading-tight">
                    {portfolioItems[lightboxIndex].name}
                  </h3>
                  
                  <p className="text-xs text-white/60 font-light mt-4 leading-relaxed font-body">
                    {portfolioItems[lightboxIndex].desc}
                  </p>
                </div>

                <div className="pt-6 border-t border-white/10">
                  <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest font-body">Project Archives</div>
                  <div className="text-xs text-white/80 font-bold uppercase tracking-wider mt-1 flex items-center gap-1.5 font-display">
                    High-Resolution Asset <ArrowUpRight size={14} className="text-[var(--accent-cyan)]" />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
