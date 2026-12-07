export function CopperTumblerPour() {
  return (
    <div className="copper-pour-stage" aria-label="Tilted copper tumbler pouring filter coffee">
      <svg
        viewBox="0 0 420 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="copper-pour-svg"
      >
        <defs>
          <linearGradient id="pourCopper" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7E371A" />
            <stop offset="30%" stopColor="#DF8B5B" />
            <stop offset="55%" stopColor="#F7BE91" />
            <stop offset="82%" stopColor="#B2562D" />
            <stop offset="100%" stopColor="#5D240D" />
          </linearGradient>
          <linearGradient id="pourRim" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#5C230D" />
            <stop offset="50%" stopColor="#FAD2AE" />
            <stop offset="100%" stopColor="#6D2B12" />
          </linearGradient>
          <linearGradient id="coffeeStream" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D6955B" />
            <stop offset="35%" stopColor="#9E5625" />
            <stop offset="100%" stopColor="#4A210D" />
          </linearGradient>
          <radialGradient id="davaraFoam" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#FFF0D8" />
            <stop offset="50%" stopColor="#D8985C" />
            <stop offset="100%" stopColor="#6A3316" />
          </radialGradient>
        </defs>

        {/* Subtle warm spotlight glow behind pour */}
        <ellipse cx="210" cy="240" rx="165" ry="185" fill="#D98354" opacity="0.08" />

        {/* Tilted Copper Tumbler ("kunjam sanji") */}
        <g className="tilted-tumbler">
          <g transform="translate(245, 92) rotate(-42)">
            <path
              d="M-46 -65 L-36 68 C-34 76, 34 76, 36 68 L46 -65 Z"
              fill="url(#pourCopper)"
            />
            <ellipse cx="0" cy="-65" rx="46" ry="10" fill="url(#pourRim)" />
            <ellipse cx="0" cy="-64" rx="40" ry="7.5" fill="#3B1809" />
          </g>
        </g>

        {/* Smooth Pouring Filter Coffee Arc */}
        <path
          d="M167 74 C144 136, 162 248, 174 344"
          stroke="url(#coffeeStream)"
          strokeWidth="12"
          strokeLinecap="round"
          className="pour-stream"
        />
        <path
          d="M167 74 C144 136, 162 248, 174 344"
          stroke="#F8D8B0"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.55"
          className="pour-stream-highlight"
        />

        {/* Splash & Froth droplets */}
        <circle cx="162" cy="336" r="3" fill="#F2C89B" className="splash-dot splash-dot--1" />
        <circle cx="188" cy="332" r="2.5" fill="#F2C89B" className="splash-dot splash-dot--2" />
        <circle cx="176" cy="326" r="2" fill="#FFF3E0" className="splash-dot splash-dot--3" />

        {/* Bottom Copper Davara Catching the Coffee */}
        <g transform="translate(174, 354)">
          <path
            d="M-84 0 C-84 44, -50 66, 0 66 C50 66, 84 44, 84 0 Z"
            fill="url(#pourCopper)"
          />
          <ellipse cx="0" cy="0" rx="84" ry="16" fill="url(#pourRim)" />
          <ellipse cx="0" cy="2" rx="74" ry="12" fill="url(#davaraFoam)" />
          {/* Frothy crema ring */}
          <ellipse cx="0" cy="2" rx="52" ry="7" fill="none" stroke="#FFF4E3" strokeWidth="1.5" opacity="0.65" />
        </g>
      </svg>
    </div>
  );
}
