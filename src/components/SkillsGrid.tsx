import { useState, MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { Palette, Video, Cpu, Shapes } from 'lucide-react';

const skillCategories = [
  {
    title: 'Graphic Design & Creative',
    icon: Palette,
    iconColor: '#36F1FF',
    glowClass: 'glow-card-cyan',
    skills: [{'name': 'Adobe Illustrator', 'level': 'Advanced', 'value': 95, 'color': 'rgba(255, 154, 60, 0.25)', 'border': '#FF9A3C', 'desc': 'Used for AAVARTAN merchandise vector designs and Technocracy event poster layouts.'}, {'name': 'CorelDRAW', 'level': 'Intermediate', 'value': 75, 'color': 'rgba(43, 160, 43, 0.25)', 'border': '#2BA02B', 'desc': 'Used for corporate large-format event flexes and print banners.'}, {'name': 'Canva', 'level': 'Advanced', 'value': 95, 'color': 'rgba(0, 194, 203, 0.25)', 'border': '#00C2CB', 'desc': 'Used for fast social media templates and marketing presentation slides.'}, {'name': 'Flex Banners', 'level': 'Advanced', 'value': 90, 'color': 'rgba(54, 241, 255, 0.25)', 'border': '#36F1FF', 'desc': 'Designed high-resolution wide-format stage backdrops and fests entrance panels.'}, {'name': 'Standees', 'level': 'Advanced', 'value': 85, 'color': 'rgba(0, 194, 203, 0.25)', 'border': '#00C2CB', 'desc': 'Created vertical roll-up standees and directional event signages.'}, {'name': 'Posters', 'level': 'Advanced', 'value': 95, 'color': 'rgba(255, 154, 60, 0.25)', 'border': '#FF9A3C', 'desc': 'Created stylized campaign posters featuring high-contrast themes.'}, {'name': 'Business Cards', 'level': 'Advanced', 'value': 80, 'color': 'rgba(43, 160, 43, 0.25)', 'border': '#2BA02B', 'desc': 'Designed premium double-sided cards with clean typography hierarchy.'}, {'name': 'Event Hoodies', 'level': 'Advanced', 'value': 90, 'color': 'rgba(234, 122, 255, 0.25)', 'border': '#EA7AFF', 'desc': 'Designed custom vector artworks and typography prints for campus apparel.'}, {'name': 'T-Shirt Designs', 'level': 'Advanced', 'value': 90, 'color': 'rgba(234, 122, 255, 0.25)', 'border': '#EA7AFF', 'desc': 'Created custom vector illustrations and graphic prints for event merch.'}, {'name': 'Certificates', 'level': 'Advanced', 'value': 85, 'color': 'rgba(242, 78, 30, 0.25)', 'border': '#F24E1E', 'desc': 'Created official event appreciation and participation certificates.'}, {'name': 'Brochures & Flyers', 'level': 'Intermediate', 'value': 80, 'color': 'rgba(49, 168, 255, 0.25)', 'border': '#31A8FF', 'desc': 'Designed informational multi-fold brochures and promotional flyers.'}, {'name': 'Instagram Carousels', 'level': 'Advanced', 'value': 90, 'color': 'rgba(0, 194, 203, 0.25)', 'border': '#00C2CB', 'desc': 'Designed seamless multi-slide swipe decks with swipe-action cues.'}, {'name': 'Social Media Posts', 'level': 'Advanced', 'value': 95, 'color': 'rgba(0, 194, 203, 0.25)', 'border': '#00C2CB', 'desc': 'Created high-impact promotional posts and event count-down series.'}, {'name': 'YouTube Thumbnails', 'level': 'Advanced', 'value': 85, 'color': 'rgba(0, 194, 203, 0.25)', 'border': '#00C2CB', 'desc': 'Designed eye-catching thumbnails with high-contrast text and overlays.'}, {'name': 'LinkedIn Banners', 'level': 'Intermediate', 'value': 80, 'color': 'rgba(0, 194, 203, 0.25)', 'border': '#00C2CB', 'desc': 'Created clean professional cover art and branding headers.'}, {'name': 'Digital Invitations', 'level': 'Advanced', 'value': 85, 'color': 'rgba(0, 194, 203, 0.25)', 'border': '#00C2CB', 'desc': 'Designed formal digital cards and WhatsApp invitation graphics.'}]
  },
  {
    title: 'Video & Motion Production',
    icon: Video,
    iconColor: '#B600A8',
    glowClass: 'glow-card-magenta',
    skills: [{'name': 'DaVinci Resolve', 'level': 'Familiar', 'value': 60, 'color': 'rgba(255, 120, 40, 0.25)', 'border': '#FF7828', 'desc': 'Explored for cinematic grade coloring and multi-track timelines.'}, {'name': 'Event Promo Teasers', 'level': 'Advanced', 'value': 90, 'color': 'rgba(255, 120, 40, 0.25)', 'border': '#FF7828', 'desc': 'Edited fast-paced promotional teasers and countdown clips.'}, {'name': 'Event Aftermovies', 'level': 'Advanced', 'value': 85, 'color': 'rgba(255, 120, 40, 0.25)', 'border': '#FF7828', 'desc': 'Created cinematic recap videos with dynamic transition cuts.'}, {'name': 'Sound-Synced Cuts', 'level': 'Advanced', 'value': 85, 'color': 'rgba(255, 120, 40, 0.25)', 'border': '#FF7828', 'desc': 'Aligned video clips precisely with music beats and audio cues.'}, {'name': 'Logo Animation', 'level': 'Intermediate', 'value': 75, 'color': 'rgba(255, 120, 40, 0.25)', 'border': '#FF7828', 'desc': 'Animated logo intros and outros for videos.'}]
  },
  {
    title: 'Generative AI Toolkit',
    icon: Cpu,
    iconColor: '#B574FF',
    glowClass: 'glow-card-cyan',
    skills: [{'name': 'Midjourney', 'level': 'Advanced', 'value': 90, 'color': 'rgba(181, 116, 255, 0.25)', 'border': '#B574FF', 'desc': 'Used for moodboard creation and concept ideation for music album artwork.'}, {'name': 'Ideogram', 'level': 'Advanced', 'value': 88, 'color': 'rgba(54, 241, 255, 0.25)', 'border': '#36F1FF', 'desc': 'Used for typography-locked AI generation and text alignment drafts.'}]
  }
];

const competencies = ['Brand Identity Design', 'Typography Systematics', 'Color Theory & Contrast', 'Visual Storytelling', 'Print & Digital Publishing', 'Motion Graphics Sequence', 'Creative Team Leadership'];

export default function SkillsGrid() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const handleCardMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `$${x}px`);
    card.style.setProperty('--mouse-y', `$${y}px`);
  };

  return (
    <section id="skills" className="relative px-5 py-24 bg-[var(--bg-card)] z-20">
      <div className="mx-auto max-w-6xl font-body">
        
        <div className="mb-16 text-center">
          <h2 className="hero-heading font-display text-[clamp(2.5rem,8vw,90px)] font-black uppercase leading-none tracking-tight">
            Design Toolkit
          </h2>
          <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[var(--text-muted)] font-bold">
            Software, generative pipelines & key competencies
          </p>
        </div>

        <div className="flex flex-col gap-14 mb-16">
          {skillCategories.map((category) => {
            const Icon = category.icon;
            if (category.skills.length === 0) return null;
            return (
              <div key={category.title} className="flex flex-col gap-6">
                <div className="flex items-center gap-3 border-b border-[var(--card-border)] pb-4">
                  <Icon style={{ color: category.iconColor }} size={22} className="shrink-0" />
                  <h3 className="text-xl font-black font-display uppercase tracking-wider text-[var(--text-primary)]">{category.title}</h3>
                </div>

                <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      onMouseMove={handleCardMouseMove}
                      onMouseEnter={() => setHoveredSkill(skill.name)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      className={`glow-card $${category.glowClass} group relative rounded-2xl border border-[var(--card-border)] bg-[var(--bg-card)] p-5 transition-all duration-300 hover:border-transparent`}
                      style={{
                        boxShadow: hoveredSkill === skill.name
                          ? `0 10px 30px -5px $${skill.color}, 0 0 0 1px $${skill.border} inset`
                          : 'none'
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-black font-display uppercase tracking-wider text-[var(--text-primary)]">{skill.name}</span>
                        <span className="text-[10px] font-black uppercase tracking-widest text-[var(--text-muted)]" style={{ color: hoveredSkill === skill.name ? skill.border : undefined }} >
                          {skill.level}
                        </span>
                      </div>

                      <div className="mt-2.5 h-1 w-full rounded-full bg-[var(--text-primary)]/5 overflow-hidden">
                        <div
                          className="h-full transition-all duration-500"
                          style={{
                            width: `${skill.value}%`,
                            backgroundColor: skill.border,
                            boxShadow: `0 0 10px ${skill.border}`
                          }}
                        />
                      </div>

                      <div className="mt-3 overflow-hidden transition-all duration-300 max-h-0 opacity-0 group-hover:max-h-[80px] group-hover:opacity-100">
                        <p className="text-[11px] font-light leading-relaxed text-[var(--text-muted)] border-t border-[var(--card-border)] pt-2">
                          {skill.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="rounded-[40px] border border-[var(--card-border)] bg-[var(--bg-primary)]/30 p-6 sm:p-8 md:p-10 text-center">
          <h3 className="mb-6 flex items-center justify-center gap-2 text-lg font-black font-display uppercase tracking-widest text-[var(--text-primary)]">
            <Shapes className="text-[var(--accent-cyan)]" size={20} /> Core Competencies
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {competencies.map((comp) => (
              <div
                key={comp}
                className="group cursor-default rounded-full border border-[var(--card-border)] bg-[var(--bg-card)] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] transition duration-200 hover:border-[var(--accent-cyan)] hover:text-[var(--text-primary)]"
              >
                <span className="inline-block transition duration-200 group-hover:translate-x-1">
                  {comp}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
