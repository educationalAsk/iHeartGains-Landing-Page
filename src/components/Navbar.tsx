import React from 'react';
import { Heart } from 'lucide-react';

export const Navbar: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#000000]/90 border-b border-[#333333]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Brand */}
        <a
          href="#top"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
        >
          <span className="w-8 h-8 rounded-lg bg-[#050505] border border-[#FF0619] flex items-center justify-center transition-colors group-hover:border-[#00FFFF]">
            <Heart className="w-4 h-4 text-[#FF0619] fill-[#FF0619]" />
          </span>
          <span className="font-extrabold text-lg tracking-tight text-[#FFFFFF] font-['Space_Grotesk']">
            iHeart<span className="text-[#FF0619]">Gains</span>
            <span className="text-[#A0FF00]">.com</span>
          </span>
        </a>

        {/* Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#CCCCCC]">
          <a
            href="#endurance"
            className="hover:text-[#00FFFF] transition-colors whitespace-nowrap shrink-0"
          >
            Race Results
          </a>
          <a
            href="#fertility"
            className="hover:text-[#A0FF00] transition-colors whitespace-nowrap shrink-0"
          >
            IVF &amp; Fertility
          </a>
          <a
            href="#offer"
            className="hover:text-[#FF0619] transition-colors whitespace-nowrap shrink-0"
          >
            The Partnership
          </a>
          <a
            href="#faq"
            className="hover:text-[#FFFFFF] transition-colors whitespace-nowrap shrink-0"
          >
            FAQ
          </a>
        </nav>

        {/* Primary CTA */}
        <a
          href="#schedule"
          className="text-xs sm:text-sm font-bold bg-[#FF0619] hover:bg-[#e00516] text-[#FFFFFF] px-4 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          Book Strategy Call
        </a>
      </div>
    </header>
  );
};
