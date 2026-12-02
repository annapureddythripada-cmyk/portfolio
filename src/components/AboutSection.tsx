import { Cpu, Code2, Music } from 'lucide-react';
import { motion } from 'motion/react';
import { ProfileData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const INTEREST_PILLARS = [
  {
    icon: Cpu,
    title: 'Artificial Intelligence & ML',
    description:
      'Exploring machine learning fundamentals, computer vision pipelines, and applied AI models that solve practical real-world challenges.',
  },
  {
    icon: Code2,
    title: 'Software & Web Technology',
    description:
      'Building clean, responsive web interfaces with React and JavaScript backed by structured relational databases and sound data structures.',
  },
  {
    icon: Music,
    title: 'Dancing & Creative Discipline',
    description:
      'Passionate about dancing—cultivating rhythm, stage presence, expressive storytelling, and creative balance alongside engineering study.',
  },
];

interface AboutSectionProps {
  profile: ProfileData;
}

export function AboutSection({ profile }: AboutSectionProps) {
  return (
    <section id="about" className="border-b border-slate-800/70 bg-[#060913] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="01. ABOUT ME"
          title="Curiosity in intelligence, discipline in engineering, expression in movement."
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-5 text-base leading-relaxed text-slate-300 lg:col-span-6"
          >
            <p>
              I am <span className="font-medium text-white">{profile.name}</span>, an
              undergraduate student pursuing a {profile.degree} at{' '}
              <span className="font-medium text-white">{profile.university}</span>,
              currently in my {profile.semester.toLowerCase()}.
            </p>
            <p>
              My academic focus centers on understanding how machine learning systems
              interpret visual and structured data—from facial morphing forensics in
              Privashield to visibility analysis in MineSafe Vision—while strengthening
              my software engineering fundamentals through web development and database design.
            </p>
            <p>
              Beyond code and coursework, dancing is an essential part of who I am.
              Practicing choreography sharpens patience, timing, and creative flow,
              qualities I carry directly into collaborative engineering and iterative
              problem solving.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-4 lg:col-span-6">
            {INTEREST_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="rounded-xl border border-slate-800/90 bg-[#0A1021] p-6 transition-colors hover:border-slate-700"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600/20 to-purple-600/20 text-blue-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
