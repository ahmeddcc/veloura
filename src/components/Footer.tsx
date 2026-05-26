import { memo } from 'react';
import { Clock, MapPin } from 'lucide-react';
import { CONFIG } from '@/data/config';
import type { Theme } from '@/types';

interface FooterProps {
  theme: Theme;
}

const Footer = memo(function Footer({ theme }: FooterProps) {
  return (
    <footer id="about" className="border-t border-white/10 bg-black/40">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-10 px-6 py-10 md:flex-row">
        <div>
          <h3 className={`text-3xl font-black uppercase tracking-[0.35em] ${theme.primaryTextClass}`}>
            {CONFIG.name}
          </h3>
          <p className="mt-3 max-w-sm text-white/50">
            Luxury coffee atmosphere with futuristic digital interaction.
          </p>
        </div>

        <div className="grid gap-6 text-sm text-white/60 md:grid-cols-2 md:gap-10">
          <div>
            <div className={`mb-3 flex items-center gap-2 ${theme.primaryTextClass}`}>
              <Clock size={16} />
              Opening Hours
            </div>
            <p>{CONFIG.openingHours}</p>
          </div>
          <div>
            <div className={`mb-3 flex items-center gap-2 ${theme.primaryTextClass}`}>
              <MapPin size={16} />
              Location
            </div>
            <p>{CONFIG.location}</p>
          </div>
        </div>
      </div>
    </footer>
  );
});

export default Footer;
