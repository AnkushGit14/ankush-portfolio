import { useState, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Calendar, BadgePercent, ArrowRight, ArrowLeft, Send } from 'lucide-react';

const categories = [
  { id: 'social', label: 'Social Media Design', desc: 'Scroll-stopping creatives, banners, carousels' },
  { id: 'event', label: 'Event Branding', desc: 'Theme visual systems, posters, flex, banners' },
  { id: 'merch', label: 'Merchandise Design', desc: 'Mockups & print-ready graphics for apparel' },
  { id: 'print', label: 'Print Collateral', desc: 'Certificates, brochures, high-res layouts' },
  { id: 'video', label: 'Video Editing', desc: 'Promos, motion graphics, audio sync, reels' },
];

const timelines = [
  { id: 'express', label: 'Express Surge (24-48 Hours)', desc: 'For urgent, fast-turnaround launch assets' },
  { id: 'standard', label: 'Standard Delivery (3-5 Days)', desc: 'Balanced design iteration and detailing' },
  { id: 'longterm', label: 'Long-Term Collaboration', desc: 'Ongoing design support & retainer campaigns' },
];

const budgets = [
  { id: 'tier1', label: 'Standard Tier (Under ₹5K / $100)', desc: 'Individual posters, single flyers, or standard edits' },
  { id: 'tier2', label: 'Growth Tier (₹5K - ₹20K / $100 - $300)', desc: 'Multi-post campaign, full event pack, or promo video' },
  { id: 'tier3', label: 'Elite Tier (₹20K+ / $300+)', desc: 'Complete brand identity systems, high-end merchandise lines' },
];

export default function ProjectPlanner() {
  const [step, setStep] = useState(1);
  const [selections, setSelections] = useState({
    category: '',
    timeline: '',
    budget: '',
    name: '',
    brand: '',
    details: '',
  });

  const updateField = (key: string, value: string) => {
    setSelections((prev) => ({ ...prev, [key]: value }));
  };

  const handleNext = () => {
    if (step === 1 && !selections.category) return;
    if (step === 2 && !selections.timeline) return;
    if (step === 3 && !selections.budget) return;
    setStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setStep((prev) => prev - 1);
  };

  const handleCardMouseMove = (e: MouseEvent<HTMLDivElement | HTMLButtonElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  const handleSubmit = () => {
    const { category, timeline, budget, name, brand, details } = selections;
    const catLabel = categories.find((c) => c.id === category)?.label || category;
    const timeLabel = timelines.find((t) => t.id === timeline)?.label || timeline;
    const budLabel = budgets.find((b) => b.id === budget)?.label || budget;

    const emailSubject = encodeURIComponent(`Creative Brief: ${catLabel} - ${brand || name}`);
    const emailBody = encodeURIComponent(
      `Hello Ankush,\n\nI visited your portfolio and would love to collaborate on a design project. Here is my project brief:\n\n` +
      `- Client Name: ${name || 'Not provided'}\n` +
      `- Brand/Company Name: ${brand || 'Not provided'}\n` +
      `- Project Type: ${catLabel}\n` +
      `- Timeline Needed: ${timeLabel}\n` +
      `- Estimated Budget Bracket: ${budLabel}\n\n` +
      `Project Scope & Details:\n${details || 'No additional details provided.'}\n\n` +
      `Looking forward to discussing further!\n\nBest regards,\n${name || 'Client'}`
    );

    window.location.href = `mailto:thisisankushjaiswal@gmail.com?subject=${emailSubject}&body=${emailBody}`;
  };

  return (
    <section className="relative px-5 py-24 text-[var(--text-primary)] z-20">
      <div
        onMouseMove={handleCardMouseMove}
        className="glow-card glow-card-magenta mx-auto max-w-4xl rounded-[40px] border border-[var(--card-border)] bg-[var(--bg-card)]/75 p-6 backdrop-blur-xl shadow-[0_30px_100px_var(--accent-shadow-color)] sm:rounded-[50px] sm:p-10 md:p-12 font-body"
      >
        <div className="mb-10 text-center">
          <Sparkles className="mx-auto text-[var(--accent-violet)] mb-4" size={32} />
          <h2 className="text-[clamp(1.8rem,4vw,3.5rem)] font-black font-display uppercase leading-none tracking-tight">Project Planner</h2>
          <p className="mt-3 text-xs text-[var(--text-muted)] tracking-widest font-bold uppercase">Select options below to compile a custom creative brief</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-10 flex items-center justify-between gap-2 px-2">
          {[1, 2, 4].map((s, index) => {
            const stepNum = index + 1;
            const isActive = step >= stepNum;
            const isCompleted = step > stepNum;
            return (
              <div key={s} className="flex-1">
                <div className="h-1.5 rounded-full bg-[var(--text-primary)]/10 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[var(--accent-magenta)] to-[var(--accent-purple)] transition-all duration-500"
                    style={{ width: isCompleted ? '100%' : isActive ? '50%' : '0%' }}
                  />
                </div>
                <div className="mt-2 text-left text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] opacity-60">
                  Step 0{stepNum}
                </div>
              </div>
            );
          })}
        </div>

        {/* Form Container */}
        <div className="min-h-[300px]">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="grid gap-3"
              >
                <h3 className="mb-3 text-sm font-bold uppercase tracking-widest text-[var(--text-primary)] font-display">What style of project do you need?</h3>
                {categories.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => updateField('category', c.id)}
                    onMouseMove={handleCardMouseMove}
                    className={`glow-card glow-card-magenta flex flex-col items-start gap-1 rounded-2xl border p-4 text-left transition duration-200 hover:bg-[var(--text-primary)]/5 ${
                      selections.category === c.id
                        ? 'border-[var(--accent-magenta)] bg-[var(--accent-purple)]/10 shadow-[0_0_15px_var(--accent-shadow-color)]'
                        : 'border-[var(--card-border)] bg-[var(--bg-primary)]/50'
                    }`}
                  >
                    <span className="text-base font-black font-display uppercase text-[var(--text-primary)]">{c.label}</span>
                    <span className="text-xs text-[var(--text-muted)] font-light leading-relaxed">{c.desc}</span>
                  </button>
                ))}
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="grid gap-3"
              >
                <h3 className="mb-3 text-sm font-bold uppercase tracking-widest text-[var(--text-primary)] font-display">What is your timeline?</h3>
                {timelines.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => updateField('timeline', t.id)}
                    onMouseMove={handleCardMouseMove}
                    className={`glow-card glow-card-cyan flex flex-col items-start gap-1 rounded-2xl border p-4 text-left transition duration-200 hover:bg-[var(--text-primary)]/5 ${
                      selections.timeline === t.id
                        ? 'border-[var(--accent-violet)] bg-[var(--accent-purple)]/20 shadow-[0_0_15px_var(--accent-shadow-color)]'
                        : 'border-[var(--card-border)] bg-[var(--bg-primary)]/50'
                    }`}
                  >
                    <span className="flex items-center gap-2 text-base font-black font-display uppercase text-[var(--text-primary)]">
                      <Calendar size={16} className="text-[var(--accent-cyan)]" /> {t.label}
                    </span>
                    <span className="text-xs text-[var(--text-muted)] font-light leading-relaxed">{t.desc}</span>
                  </button>
                ))}
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="grid gap-3"
              >
                <h3 className="mb-3 text-sm font-bold uppercase tracking-widest text-[var(--text-primary)] font-display">What is your budget?</h3>
                {budgets.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => updateField('budget', b.id)}
                    onMouseMove={handleCardMouseMove}
                    className={`glow-card glow-card-magenta flex flex-col items-start gap-1 rounded-2xl border p-4 text-left transition duration-200 hover:bg-[var(--text-primary)]/5 ${
                      selections.budget === b.id
                        ? 'border-[var(--accent-magenta)] bg-[var(--accent-magenta)]/10 shadow-[0_0_15px_var(--accent-shadow-color)]'
                        : 'border-[var(--card-border)] bg-[var(--bg-primary)]/50'
                    }`}
                  >
                    <span className="flex items-center gap-2 text-base font-black font-display uppercase text-[var(--text-primary)]">
                      <BadgePercent size={16} className="text-[var(--accent-magenta)]" /> {b.label}
                    </span>
                    <span className="text-xs text-[var(--text-muted)] font-light leading-relaxed">{b.desc}</span>
                  </button>
                ))}
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="grid gap-4"
              >
                <h3 className="mb-2 text-sm font-bold uppercase tracking-widest text-[var(--text-primary)] font-display">Brief description</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-[var(--text-muted)]">Your Name</label>
                    <input
                      type="text"
                      placeholder="e.g. John Doe"
                      value={selections.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      className="rounded-xl border border-[var(--card-border)] bg-[var(--bg-card)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--accent-violet)]"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-[var(--text-muted)]">Brand / Org Name</label>
                    <input
                      type="text"
                      placeholder="e.g. ACME Corp"
                      value={selections.brand}
                      onChange={(e) => updateField('brand', e.target.value)}
                      className="rounded-xl border border-[var(--card-border)] bg-[var(--bg-card)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition focus:border-[var(--accent-violet)]"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-[var(--text-muted)]">Describe the Project Brief</label>
                  <textarea
                    rows={4}
                    placeholder="Provide a quick outline of what you want to achieve, file sizes, or video durations needed..."
                    value={selections.details}
                    onChange={(e) => updateField('details', e.target.value)}
                    className="rounded-xl border border-[var(--card-border)] bg-[var(--bg-card)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none resize-none transition focus:border-[var(--accent-violet)]"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Buttons */}
        <div className="mt-8 flex items-center justify-between border-t border-[var(--card-border)] pt-6 z-10 relative">
          {step > 1 ? (
            <button
              onClick={handleBack}
              className="flex items-center gap-2 rounded-full border border-[var(--card-border)] bg-transparent px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[var(--text-primary)] transition hover:bg-[var(--text-primary)]/5 sm:px-6 sm:py-3"
            >
              <ArrowLeft size={16} /> Back
            </button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <button
              onClick={handleNext}
              className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition sm:px-6 sm:py-3 ${
                (step === 1 && !selections.category) ||
                (step === 2 && !selections.timeline) ||
                (step === 3 && !selections.budget)
                  ? 'opacity-40 cursor-not-allowed bg-[var(--accent-purple)]/30'
                  : 'bg-[var(--accent-purple)] hover:bg-[var(--accent-violet)] shadow-[0_4px_15px_var(--accent-shadow-color)]'
              }`}
            >
              Continue <ArrowRight size={16} />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition sm:px-6 sm:py-3 bg-gradient-to-r from-[var(--accent-magenta)] to-[var(--accent-purple)] hover:scale-[1.03] shadow-[0_4px_20px_var(--accent-shadow-color)]"
            >
              Send Creative Brief <Send size={16} />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
