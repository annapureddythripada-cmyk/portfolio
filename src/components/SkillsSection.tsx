import { motion } from 'motion/react';
import { useState } from 'react';
import { SKILLS, SkillCategory } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const SKILL_CATEGORIES: SkillCategory[] = [
  'All',
  'Languages & CS',
  'Web & Frontend',
  'Databases & Tools',
];

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All');

  const filteredSkills =
    selectedCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="border-b border-slate-800/70 bg-[#060913] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="03. TECHNICAL SKILLS"
            title="Core Engineering Stack"
            subtitle="Programming languages, web technologies, database foundations, and developer tooling."
            className="mb-0"
          />

          {/* Interactive Category Filter Control */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-800 bg-[#0A0F1F] p-1 self-start lg:self-auto"
          >
            {SKILL_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                    active
                      ? 'accent-gradient-bg text-white shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredSkills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              layout
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.28, delay: idx * 0.02, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col justify-between rounded-xl border border-slate-800/90 bg-[#090E1D] p-5 transition-colors duration-150 hover:border-blue-500/40 hover:bg-[#0D1428]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-white group-hover:text-blue-300 transition-colors">
                    {skill.name}
                  </h3>
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {skill.context}
                </p>
              </div>
              <p className="mt-4 border-t border-slate-800/70 pt-3 text-xs font-medium text-slate-500">
                {skill.category}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
