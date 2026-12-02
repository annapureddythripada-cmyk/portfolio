import { ProfileData } from '../data/portfolioData';

interface FooterProps {
  profile: ProfileData;
}

export function Footer({ profile }: FooterProps) {
  return (
    <footer className="border-t border-slate-800/80 bg-[#04060C] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 px-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-sm font-semibold text-white">
            {profile.name}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            {profile.role} · {profile.university}
          </p>
        </div>

        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400"
        >
          <a href="#home" className="hover:text-white transition-colors">
            Home
          </a>
          <a href="#about" className="hover:text-white transition-colors">
            About
          </a>
          <a href="#education" className="hover:text-white transition-colors">
            Education
          </a>
          <a href="#skills" className="hover:text-white transition-colors">
            Skills
          </a>
          <a href="#projects" className="hover:text-white transition-colors">
            Projects
          </a>
          <a href="#resume" className="hover:text-white transition-colors">
            Resume
          </a>
          <a href="#contact" className="hover:text-white transition-colors">
            Contact
          </a>
        </nav>

        <p className="text-xs text-slate-500">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </footer>
  );
}
