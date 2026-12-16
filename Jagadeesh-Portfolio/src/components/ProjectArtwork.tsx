import type { ProjectEntry } from '../data/portfolioData';

export default function ProjectArtwork({
  theme,
  accentColor,
  className = '',
}: {
  theme: ProjectEntry['artworkTheme'];
  accentColor: string;
  className?: string;
}) {
  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-stage ${className}`}
      style={{
        background: `radial-gradient(100% 85% at 85% 15%, ${accentColor}38 0%, rgba(11,11,15,0.92) 60%, #050507 100%)`,
      }}
    >
      <svg
        viewBox="0 0 480 280"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full opacity-90"
      >
        <defs>
          <radialGradient id={`spot-${theme}`} cx="72%" cy="38%" r="55%">
            <stop offset="0%" stopColor={accentColor} stopOpacity="0.45" />
            <stop offset="100%" stopColor={accentColor} stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="480" height="280" fill={`url(#spot-${theme})`} />

        {/* Subtle technical grid */}
        <g stroke="#ffffff" strokeOpacity="0.05" strokeWidth="1">
          {[60, 120, 180, 240].map((y) => (
            <line key={y} x1="0" y1={y} x2="480" y2={y} />
          ))}
          {[80, 160, 240, 320, 400].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="280" />
          ))}
        </g>

        {theme === 'rescuenet' && (
          <g transform="translate(275 40)" fill="none" stroke={accentColor}>
            {/* Radar / signal rings representing emergency response network */}
            <circle cx="95" cy="95" r="78" strokeOpacity="0.22" strokeDasharray="6 6" />
            <circle cx="95" cy="95" r="52" strokeOpacity="0.45" />
            <circle cx="95" cy="95" r="24" strokeOpacity="0.8" strokeWidth="2" />
            <path d="M95 55V135M55 95H135" strokeOpacity="0.55" strokeWidth="1.5" />
            {/* Connected rescue nodes */}
            <circle cx="32" cy="48" r="5" fill={accentColor} />
            <circle cx="160" cy="58" r="5" fill={accentColor} />
            <circle cx="145" cy="155" r="5" fill={accentColor} />
            <path d="M32 48L95 95L160 58M95 95L145 155" strokeOpacity="0.65" strokeWidth="1.5" />
          </g>
        )}

        {theme === 'fullstack' && (
          <g transform="translate(245 48)" fill="none" stroke={accentColor}>
            <rect x="0" y="0" width="185" height="118" rx="10" strokeOpacity="0.55" strokeWidth="1.8" />
            <line x1="0" y1="26" x2="185" y2="26" strokeOpacity="0.35" />
            <circle cx="16" cy="13" r="3" fill={accentColor} fillOpacity="0.8" />
            <circle cx="28" cy="13" r="3" fill={accentColor} fillOpacity="0.45" />
            <rect x="18" y="44" width="64" height="54" rx="6" strokeOpacity="0.45" />
            <line x1="96" y1="52" x2="164" y2="52" strokeOpacity="0.7" strokeWidth="2" />
            <line x1="96" y1="68" x2="148" y2="68" strokeOpacity="0.4" strokeWidth="2" />
            <line x1="96" y1="84" x2="156" y2="84" strokeOpacity="0.3" strokeWidth="2" />
          </g>
        )}

        {theme === 'ai-lab' && (
          <g transform="translate(260 44)" fill="none" stroke={accentColor}>
            {[0, 1, 2].map((col) =>
              [0, 1, 2].map((row) => (
                <circle
                  key={`${col}-${row}`}
                  cx={28 + col * 58}
                  cy={28 + row * 58}
                  r="9"
                  strokeOpacity={0.35 + ((col + row) % 2) * 0.45}
                  strokeWidth="1.8"
                />
              )),
            )}
            <path
              d="M37 28L77 86M37 86L77 28M95 28L135 86M95 86L135 144M37 144L77 86"
              strokeOpacity="0.45"
              strokeWidth="1.4"
            />
          </g>
        )}
      </svg>

      {/* Bottom dark fade for legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void via-void/30 to-transparent"
      />
    </div>
  );
}
