import { GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { ProfileData } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

interface EducationSectionProps {
  profile: ProfileData;
}

export function EducationSection({ profile }: EducationSectionProps) {
  return (
    <section id="education" className="border-b border-slate-800/70 bg-[#05070E] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="02. EDUCATION"
          title="Academic Foundation"
          subtitle="Undergraduate specialization in Artificial Intelligence, Machine Learning, and core computer science principles."
        />

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl border border-slate-800 bg-[#090E1D] p-6 sm:p-8 lg:p-10"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 text-blue-400">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-medium text-blue-400">
                  Undergraduate Degree · Ongoing
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-white">
                  {profile.university}
                </h3>
                <p className="mt-1 text-base text-slate-300">
                  {profile.degree}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-start md:items-end text-sm text-slate-300">
              <span className="font-mono text-xs text-slate-200 tabular-nums">
                Current: {profile.semester}
              </span>
              <span className="mt-1 text-xs text-slate-400">
                {profile.graduationPlaceholder}
              </span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-slate-800/80 pt-8 sm:grid-cols-3">
            <div>
              <p className="text-xs text-slate-400">Core Engineering Subjects</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                Data Structures · Object-Oriented Programming · Database Management Systems · C & Python Programming
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Domain Focus</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                Artificial Intelligence · Machine Learning Foundations · Computer Vision Concepts
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Academic Record</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {profile.cgpaPlaceholder}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
