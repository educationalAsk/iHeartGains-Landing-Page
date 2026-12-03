import React from 'react';
import { Heart, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#000000] border-t border-[#333333] pt-14 pb-10 text-[#CCCCCC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#333333]">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#050505] border border-[#FF0619] flex items-center justify-center">
                <Heart className="w-4 h-4 text-[#FF0619] fill-[#FF0619]" />
              </div>
              <span className="font-extrabold text-xl tracking-tight text-[#FFFFFF] font-['Space_Grotesk']">
                iHeart<span className="text-[#FF0619]">Gains</span>
                <span className="text-[#A0FF00]">.com</span>
              </span>
            </div>
            <p className="text-sm text-[#CCCCCC] max-w-sm leading-relaxed">
              Goal-driven endurance, biomechanics, and metabolic nutrition consulting—built around your physiology, never a generic template.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#FFFFFF]">
              Navigate
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#endurance" className="hover:text-[#00FFFF] transition-colors">
                  Endurance &amp; Biomechanics
                </a>
              </li>
              <li>
                <a href="#fertility" className="hover:text-[#A0FF00] transition-colors">
                  IVF, Fertility &amp; Metabolism
                </a>
              </li>
              <li>
                <a href="#offer" className="hover:text-[#FF0619] transition-colors">
                  Apex Performance Partnership
                </a>
              </li>
              <li>
                <a href="#schedule" className="hover:text-[#00FFFF] transition-colors">
                  Book Strategy Call
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#FFFFFF] transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#FFFFFF] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#00FFFF]" />
              Workspace Scheduling &amp; Privacy
            </h4>
            <p className="text-xs text-[#CCCCCC] leading-relaxed">
              Bookings run directly through the iHeartGains Google Workspace Appointment Schedule. No third-party app login or calendar permissions required.
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#CCCCCC]/70">
          <p>© {new Date().getFullYear()} iHeartGains.com. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Built with <Heart className="w-3.5 h-3.5 text-[#FF0619] fill-[#FF0619]" /> for dedicated athletes.
          </p>
        </div>
      </div>
    </footer>
  );
};
