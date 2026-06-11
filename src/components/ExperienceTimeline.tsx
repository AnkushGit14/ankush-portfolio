import { useState, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Calendar, GraduationCap, Award, CheckCircle, FileText } from 'lucide-react';

const experiences = [
  {
    id: 'technocracy',
    company: 'Technocracy, NIT Raipur',
    role: 'Visual Design & Multimedia Lead',
    sub: 'AAVARTAN Techfest — Central India\'s Largest Techfest',
    period: 'Aug 2023 – Present',
    points: [
      'Led a 12-member visual design and multimedia team producing high-impact promotional posters, merchandise designs, speaker assets, and flex graphics.',
      'Managed visual campaign strategy for @nitrr.aavartan (2,900+ followers, 714+ posts), yielding consistent double-digit growth in organic reach and user engagement.',
      'Edited and produced high-end event teasers, promotional recaps, and motion graphics featuring custom special effects and audio tracks.',
      'Created original event merchandise (T-shirts & hoodies) from sketch concepts to final screen-print production layout.'
    ]
  },
  {
    id: 'architects',
    company: 'KJ Architects, Raipur',
    role: 'Freelance Graphic Designer',
    sub: 'Agency-Style Client Visuals',
    period: 'Nov 2023',
    points: [
      'Developed end-to-end social media brand identity, templates, and digital collateral for an established regional architecture firm.',
      'Boosted corporate online post-engagement metrics by 10% within the first month through cohesive layout grids.',
      'Collaborated closely with company stakeholders to iterate design mockups, incorporating structural feedback under a strict one-week deadline.'
    ]
  },
  {
    id: 'metso',
    company: 'Metallurgical Society, NIT Raipur',
    role: 'Creative Design & Event Lead',
    sub: 'METSO Committee branding',
    period: 'Jan 2023 – Present',
    points: [
      'Supervised an 8-member committee design board producing branding assets, banners, certificates, and event programs for departmental fests including UTKARSHAN.',
      'Maintained consistent typography and identity guidelines across digital presentation slides, physical flex flyers, and departmental print handouts.'
    ]
  },
  {
    id: 'iitk',
    company: 'IIT Kanpur (IIT-K)',
    role: 'Research Fellow',
    sub: 'Academic Research Fellowship',
    period: 'May 2025',
    points: [
      'Selected to represent NIT Raipur at IIT Kanpur for advanced engineering research.',
      'Conducted rigorous analysis across 15+ academic references, building key documentation, deadlines, and project management skills directly applicable to creative client briefs.'
    ]
  }
];

const achievements = [
  { title: 'Top 50 Nationwide', org: 'Tata Elxsi TELIPORT Challenge Season 2', desc: 'Out of 18,000+ applicants (Dec 2024)' },
  { title: 'Round 2 Selection', org: 'Eurogrip TORQ Challenge 3.0', desc: 'Out of 42,000+ competing teams (2025)' },
  { title: 'Round 2 Selection', org: 'Young Leaders Case Competition', desc: 'Organized by Master\'s Union (2,853 teams, 2025)' }
];

const certifications = [
  { name: 'Adobe Illustrator CC MasterClass', platform: 'Udemy Certification', link: 'https://udemy-certificate.s3.amazonaws.com/pdf/UC-1cdefada-c34a-4c89-a020-ea907803fbc5.pdf' },
  { name: 'Filmora Video Editing Masterclass', platform: 'Udemy Certification', link: 'https://udemy-certificate.s3.amazonaws.com/pdf/UC-7d105a14-570b-453f-9f03-77842d8879d1.pdf' }
];

export default function ExperienceTimeline() {
  const [activeTab, setActiveTab] = useState('technocracy');
  const activeExp = experiences.find((e) => e.id === activeTab) || experiences[0];

  // Helper to map cursor offset coordinates onto CSS properties for card glowing shadows
  const handleCardMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section id="experience" className="relative px-5 py-24 bg-[var(--bg-card)] z-20">
      <div className="mx-auto max-w-6xl font-body">
        
        {/* Section Heading */}
        <div className="mb-16 text-center">
          <h2 className="hero-heading font-display text-[clamp(2.5rem,8vw,90px)] font-black uppercase leading-none tracking-tight">
            Experience & Proof
          </h2>
          <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[var(--text-muted)] font-bold">
            Creative leadership, client execution & national challenges
          </p>
        </div>

        {/* Tabbed Experience Box */}
        <div className="grid gap-8 lg:grid-cols-[30%_70%] items-start mb-20">
          
          {/* Tabs */}
          <div className="flex flex-row overflow-x-auto gap-2 lg:flex-col lg:overflow-x-visible pb-4 lg:pb-0 border-b border-[var(--card-border)] lg:border-b-0 lg:border-r lg:border-[var(--card-border)] pr-0 lg:pr-6 scrollbar-none">
            {experiences.map((exp) => (
              <button
                key={exp.id}
                onClick={() => setActiveTab(exp.id)}
                className={`w-full min-w-[160px] text-left rounded-xl px-5 py-4 transition duration-200 shrink-0 ${
                  activeTab === exp.id
                    ? 'bg-[var(--accent-purple)]/20 text-[var(--text-primary)] border border-[var(--accent-violet)]/30 shadow-[0_0_15px_var(--accent-shadow-color)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--text-primary)]/5'
                }`}
              >
                <div className="text-sm font-black font-display uppercase tracking-wider truncate">{exp.company.split(',')[0]}</div>
                <div className="text-[11px] opacity-70 mt-1 truncate font-bold uppercase tracking-wider">{exp.role}</div>
              </button>
            ))}
          </div>

          {/* Tab Content Panels */}
          <div className="min-h-[340px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                onMouseMove={handleCardMouseMove}
                className="glow-card glow-card-magenta rounded-[30px] border border-[var(--card-border)] bg-[var(--bg-primary)]/85 p-6 sm:p-8 md:p-10 shadow-[0_15px_50px_rgba(0,0,0,0.4)]"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
              >
                <div className="flex flex-col gap-4 border-b border-[var(--card-border)] pb-6 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
                  <div>
                    <h3 className="text-2xl font-black font-display uppercase tracking-wide text-[var(--text-primary)]">{activeExp.company}</h3>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-[var(--accent-violet)] font-black uppercase tracking-wider">
                      <Briefcase size={14} /> {activeExp.role}
                    </div>
                    {activeExp.sub && (
                      <div className="mt-1 text-xs text-[var(--text-muted)] font-light italic">{activeExp.sub}</div>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 rounded-full border border-[var(--card-border)] bg-[var(--bg-card)] px-4 py-1.5 text-xs text-[var(--text-muted)] font-bold tracking-wider uppercase shrink-0 font-display">
                    <Calendar size={12} className="text-[var(--accent-cyan)]" /> {activeExp.period}
                  </div>
                </div>

                <ul className="mt-6 flex flex-col gap-4">
                  {activeExp.points.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm sm:text-base leading-relaxed text-[var(--text-muted)] font-light">
                      <CheckCircle size={16} className="text-[var(--accent-cyan)] shrink-0 mt-1" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Credentials Split Matrix */}
        <div className="grid gap-8 md:grid-cols-2">
          
          {/* Achievements */}
          <div className="rounded-[40px] border border-[var(--card-border)] bg-[var(--bg-primary)]/50 p-6 sm:p-8 md:p-10">
            <h3 className="mb-6 flex items-center gap-2.5 text-xl font-bold font-display uppercase tracking-wider text-[var(--text-primary)]">
              <Award className="text-[var(--accent-magenta)]" size={22} /> Awards & Contests
            </h3>
            <div className="flex flex-col gap-4">
              {achievements.map((a, idx) => (
                <div
                  key={idx}
                  onMouseMove={handleCardMouseMove}
                  className="glow-card glow-card-magenta group relative rounded-2xl border border-[var(--card-border)] bg-[var(--bg-card)] p-5 transition duration-300"
                >
                  <span className="absolute right-4 top-4 text-xs font-black uppercase text-[var(--accent-magenta)]/40 tracking-widest font-display">0{idx + 1}</span>
                  <h4 className="text-base font-black font-display uppercase tracking-wide text-[var(--text-primary)]">{a.title}</h4>
                  <p className="mt-1 text-xs text-[var(--accent-violet)] uppercase font-bold tracking-wider">{a.org}</p>
                  <p className="mt-2 text-xs text-[var(--text-muted)] font-light leading-relaxed">{a.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="rounded-[40px] border border-[var(--card-border)] bg-[var(--bg-primary)]/50 p-6 sm:p-8 md:p-10">
            <h3 className="mb-6 flex items-center gap-2.5 text-xl font-bold font-display uppercase tracking-wider text-[var(--text-primary)]">
              <GraduationCap className="text-[var(--accent-cyan)]" size={22} /> Certifications
            </h3>
            <div className="flex flex-col gap-4">
              {certifications.map((c, idx) => (
                <div
                  key={idx}
                  onMouseMove={handleCardMouseMove}
                  className="glow-card glow-card-cyan group flex items-center justify-between gap-4 rounded-2xl border border-[var(--card-border)] bg-[var(--bg-card)] p-5 transition duration-300"
                >
                  <div>
                    <h4 className="text-base font-black font-display uppercase tracking-wide text-[var(--text-primary)]">{c.name}</h4>
                    <p className="mt-1 text-xs text-[var(--accent-cyan)] uppercase font-bold tracking-wider">{c.platform}</p>
                  </div>
                  <a
                    href={c.link}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--text-primary)]/5 text-[var(--accent-cyan)] transition duration-200 group-hover:bg-[var(--accent-cyan)] group-hover:text-black z-10"
                  >
                    <FileText size={18} />
                  </a>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
