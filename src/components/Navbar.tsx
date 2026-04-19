import { motion } from "motion/react";
import { Sun, Moon, Zap } from "lucide-react";
import MagneticButton from "./MagneticButton";

interface NavbarProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export default function Navbar({ theme, toggleTheme }: NavbarProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-[72px] px-12 flex items-center justify-between frosted border-b border-[var(--border)]">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-vermillion rounded-lg flex items-center justify-center">
          <Zap className="text-white w-6 h-6 fill-current" />
        </div>
        <span className="text-xl font-bold tracking-tight">Vanguard</span>
      </div>

      <div className="hidden md:flex items-center gap-8">
        {["Project", "System", "Archive", "Contact"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-sm font-medium opacity-60 hover:opacity-100 transition-opacity"
          >
            {item}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <MagneticButton
          onClick={toggleTheme}
          className="w-10 h-10 rounded-full border border-[var(--border)] flex items-center justify-center hover:bg-vermillion hover:text-white hover:border-vermillion"
        >
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </MagneticButton>
        
        <MagneticButton className="hidden sm:flex px-6 py-2 bg-vermillion text-white rounded-full font-semibold text-sm">
          Join waitlist
        </MagneticButton>
      </div>
    </nav>
  );
}
