export function CopperTumblerBiscuit() {
  return (
    <div className="copper-hero-card" aria-label="Copper tumbler with filter coffee and biscuits">
      <svg
        viewBox="0 0 360 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="copper-svg"
      >
        <defs>
          <linearGradient id="copperBody" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8C4222" />
            <stop offset="28%" stopColor="#D98354" />
            <stop offset="52%" stopColor="#F4B284" />
            <stop offset="78%" stopColor="#B85C33" />
            <stop offset="100%" stopColor="#6D2F15" />
          </linearGradient>
          <linearGradient id="copperRim" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6B2D14" />
            <stop offset="45%" stopColor="#F9C9A2" />
            <stop offset="100%" stopColor="#7C371B" />
          </linearGradient>
          <radialGradient id="kaapiFoam" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#F5DEC2" />
            <stop offset="55%" stopColor="#C98A54" />
            <stop offset="100%" stopColor="#5C2E14" />
          </radialGradient>
          <linearGradient id="biscuitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EBB86B" />
            <stop offset="60%" stopColor="#CE8B3E" />
            <stop offset="100%" stopColor="#9A5D20" />
          </linearGradient>
          <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="18" stdDeviation="14" floodColor="#1E120C" floodOpacity="0.28" />
          </filter>
        </defs>

        {/* Warm stone pedestal shadow */}
        <ellipse cx="180" cy="308" rx="126" ry="18" fill="#1E120C" opacity="0.16" />

        {/* Steam wisps */}
        <path
          d="M135 88 C128 70, 146 56, 138 36"
          stroke="#1E120C"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.24"
          className="steam-wisp steam-wisp--1"
        />
        <path
          d="M164 82 C156 62, 174 48, 166 28"
          stroke="#1E120C"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.3"
          className="steam-wisp steam-wisp--2"
        />
        <path
          d="M192 88 C185 70, 202 56, 194 38"
          stroke="#1E120C"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.22"
          className="steam-wisp steam-wisp--3"
        />

        {/* Copper Davara Base (Saucer bowl) */}
        <g filter="url(#softShadow)">
          <path
            d="M84 252 C84 286, 114 302, 162 302 C210 302, 240 286, 240 252 Z"
            fill="url(#copperBody)"
          />
          <ellipse cx="162" cy="252" rx="78" ry="14" fill="url(#copperRim)" />
          <ellipse cx="162" cy="253" rx="68" ry="10" fill="#472110" />
        </g>

        {/* Copper Tumbler */}
        <g>
          <path
            d="M108 118 L120 256 C122 266, 202 266, 204 256 L216 118 Z"
            fill="url(#copperBody)"
          />
          {/* Tumbler rolled lip */}
          <ellipse cx="162" cy="118" rx="54" ry="12" fill="url(#copperRim)" />
          {/* Frothy Filter Kaapi inside */}
          <ellipse cx="162" cy="120" rx="48" ry="9.5" fill="url(#kaapiFoam)" />
          {/* Micro foam bubbles */}
          <circle cx="145" cy="119" r="2.2" fill="#FFF4E6" opacity="0.7" />
          <circle cx="173" cy="121" r="1.6" fill="#FFF4E6" opacity="0.65" />
          <circle cx="158" cy="116" r="1.4" fill="#FFF4E6" opacity="0.75" />
          {/* Engraved minimal KAAPI mark on copper */}
          <text
            x="162"
            y="196"
            textAnchor="middle"
            fill="#471C0B"
            opacity="0.55"
            fontFamily="Instrument Serif, Georgia, serif"
            fontSize="16"
            letterSpacing="2"
          >
            KAAPI.
          </text>
        </g>

        {/* Crisp Golden Indian Butter Biscuits (Osmania) */}
        <g transform="translate(214, 242) rotate(-8)" filter="url(#softShadow)">
          <rect x="0" y="0" width="76" height="44" rx="14" fill="url(#biscuitGrad)" stroke="#7D4614" strokeWidth="1.5" />
          {/* Biscuit docking dots */}
          <circle cx="20" cy="15" r="2" fill="#7D4614" opacity="0.6" />
          <circle cx="38" cy="15" r="2" fill="#7D4614" opacity="0.6" />
          <circle cx="56" cy="15" r="2" fill="#7D4614" opacity="0.6" />
          <circle cx="20" cy="29" r="2" fill="#7D4614" opacity="0.6" />
          <circle cx="38" cy="29" r="2" fill="#7D4614" opacity="0.6" />
          <circle cx="56" cy="29" r="2" fill="#7D4614" opacity="0.6" />
        </g>

        <g transform="translate(232, 268) rotate(6)" filter="url(#softShadow)">
          <rect x="0" y="0" width="76" height="42" rx="14" fill="url(#biscuitGrad)" stroke="#7D4614" strokeWidth="1.5" />
          <circle cx="20" cy="14" r="2" fill="#7D4614" opacity="0.6" />
          <circle cx="38" cy="14" r="2" fill="#7D4614" opacity="0.6" />
          <circle cx="56" cy="14" r="2" fill="#7D4614" opacity="0.6" />
          <circle cx="20" cy="28" r="2" fill="#7D4614" opacity="0.6" />
          <circle cx="38" cy="28" r="2" fill="#7D4614" opacity="0.6" />
          <circle cx="56" cy="28" r="2" fill="#7D4614" opacity="0.6" />
        </g>
      </svg>
      <div className="copper-hero-card__caption">
        <span>COPPER DAVARA · FILTER KAAPI &amp; OSMANIA BISCUITS</span>
      </div>
    </div>
  );
}
