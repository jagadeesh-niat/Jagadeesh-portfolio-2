import { useState } from 'react';
import { Camera } from 'lucide-react';
import { profile } from '../data/portfolioData';

interface PortraitFrameProps {
  className?: string;
}

export default function PortraitFrame({ className = '' }: PortraitFrameProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-ember/25 bg-stage shadow-[0_30px_90px_rgba(0,0,0,0.9),0_0_55px_rgba(220,20,60,0.2)] transition duration-500 hover:border-ember/45 hover:shadow-[0_32px_95px_rgba(0,0,0,0.92),0_0_70px_rgba(220,20,60,0.3)] ${className}`}
    >
      {/* Subtle crimson ambient glow around the frame perimeter */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px z-[2] rounded-2xl ring-1 ring-inset ring-ember/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(95%_85%_at_50%_18%,transparent_58%,rgba(220,20,60,0.16)_100%)]"
      />

      {!imageError ? (
        <img
          src={profile.portrait.imageUrl}
          alt={profile.portrait.alt}
          loading="eager"
          decoding="async"
          onError={() => setImageError(true)}
          className="relative z-[1] h-full w-full object-cover object-[50%_24%] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        />
      ) : (
        <div className="relative z-[1] flex h-full w-full flex-col items-center justify-center gap-2 bg-void/90 p-6 text-center">
          <Camera className="h-8 w-8 text-ember" />
          <p className="text-xs font-semibold text-ivory">{profile.fullName}</p>
        </div>
      )}

      {/* Subtle bottom vignette fade for framing */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-1/3 bg-gradient-to-t from-void/95 via-void/45 to-transparent"
      />
    </div>
  );
}
