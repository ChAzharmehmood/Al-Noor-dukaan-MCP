interface BotanicalPlateProps {
  variant: 'kishmish' | 'chilgoza' | 'makhana';
  alt: string;
}

/**
 * Refined studio-lit botanical plates for specialty harvests so every card
 * in the 12-item catalog remains richly visual with zero broken image frames.
 */
export function BotanicalPlate({ variant, alt }: BotanicalPlateProps) {
  if (variant === 'kishmish') {
    return (
      <div
        role="img"
        aria-label={alt}
        className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#F2E9D8] via-[#E9DEC8] to-[#D8C6A5]"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_35%_28%,rgba(255,255,255,0.65),transparent_58%)]" />
        <svg
          viewBox="0 0 360 270"
          className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="bowlRimKish" cx="50%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#354A3F" />
              <stop offset="70%" stopColor="#1B2A22" />
              <stop offset="100%" stopColor="#101A15" />
            </radialGradient>
            <linearGradient id="goldRaisin" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E6B95E" />
              <stop offset="55%" stopColor="#B87A24" />
              <stop offset="100%" stopColor="#7A480D" />
            </linearGradient>
            <linearGradient id="amberRaisin" x1="15%" y1="0%" x2="85%" y2="100%">
              <stop offset="0%" stopColor="#D79F3D" />
              <stop offset="60%" stopColor="#9C6018" />
              <stop offset="100%" stopColor="#63380A" />
            </linearGradient>
            <filter id="softShadowKish" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="14" stdDeviation="10" floodColor="#4E3B1E" floodOpacity="0.22" />
            </filter>
          </defs>
          {/* Soft table contact shadow */}
          <ellipse cx="182" cy="208" rx="108" ry="20" fill="#5A4528" opacity="0.22" />
          {/* Handmade bowl */}
          <g filter="url(#softShadowKish)">
            <path d="M84 128 C86 196, 128 212, 180 212 C232 212, 274 196, 276 128 Z" fill="url(#bowlRimKish)" />
            <ellipse cx="180" cy="128" rx="96" ry="28" fill="#2A3A31" stroke="#B89246" strokeWidth="2.5" opacity="0.96" />
          </g>
          {/* Golden Sundarkhani raisins cluster */}
          <g transform="translate(180,126)">
            {[
              [-52, 4, -18, 18, 10, 'url(#goldRaisin)'],
              [-28, -8, 14, 19, 10.5, 'url(#amberRaisin)'],
              [0, -14, -6, 20, 11, 'url(#goldRaisin)'],
              [28, -8, 22, 18, 10, 'url(#amberRaisin)'],
              [52, 4, 10, 17, 9.5, 'url(#goldRaisin)'],
              [-42, -16, 28, 16, 9, 'url(#amberRaisin)'],
              [-14, -22, -24, 17, 9.5, 'url(#goldRaisin)'],
              [14, -20, 16, 17, 9.5, 'url(#amberRaisin)'],
              [40, -14, -12, 16, 9, 'url(#goldRaisin)'],
              [-22, 8, -10, 19, 10, 'url(#goldRaisin)'],
              [6, 10, 18, 19, 10.5, 'url(#amberRaisin)'],
              [32, 8, -16, 18, 10, 'url(#goldRaisin)'],
              [-6, -4, 34, 19, 10.5, 'url(#goldRaisin)'],
              [18, -2, -28, 18, 9.5, 'url(#amberRaisin)'],
              [-34, -2, 8, 17, 9.5, 'url(#goldRaisin)'],
            ].map(([cx, cy, rot, rx, ry, fill], idx) => (
              <g key={idx} transform={`translate(${cx},${cy}) rotate(${rot})`}>
                <ellipse cx={0} cy={0} rx={rx as number} ry={ry as number} fill={fill as string} />
                <ellipse cx={-4} cy={-3} rx={(rx as number) * 0.42} ry={(ry as number) * 0.25} fill="#F9E2A8" opacity="0.52" />
                <path d="M-8 1 Q0 4 8 0" stroke="#5A3408" strokeWidth="0.9" fill="none" opacity="0.45" />
              </g>
            ))}
          </g>
          {/* Scattered raisins on stone */}
          {[
            [68, 212, 22, 11, 6.5],
            [92, 224, -15, 10.5, 6],
            [274, 216, -24, 11, 6.5],
            [295, 206, 18, 9.5, 5.5],
          ].map(([x, y, r, rx, ry], i) => (
            <g key={i} transform={`translate(${x},${y}) rotate(${r})`}>
              <ellipse cx={0} cy={2} rx={rx} ry={ry * 0.7} fill="#4D371B" opacity="0.22" />
              <ellipse cx={0} cy={0} rx={rx} ry={ry} fill={i % 2 === 0 ? 'url(#goldRaisin)' : 'url(#amberRaisin)'} />
              <ellipse cx={-3} cy={-2} rx={rx * 0.38} ry={ry * 0.24} fill="#FBE6B5" opacity="0.55" />
            </g>
          ))}
        </svg>
      </div>
    );
  }

  if (variant === 'chilgoza') {
    return (
      <div
        role="img"
        aria-label={alt}
        className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#EFE7DA] via-[#E5D7C3] to-[#CEBEA3]"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_35%_25%,rgba(255,255,255,0.68),transparent_58%)]" />
        <svg
          viewBox="0 0 360 270"
          className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="brassBowlChil" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D8B366" />
              <stop offset="45%" stopColor="#A57C32" />
              <stop offset="100%" stopColor="#6B4D18" />
            </linearGradient>
            <linearGradient id="pineShell" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#9A6B46" />
              <stop offset="55%" stopColor="#6E4427" />
              <stop offset="100%" stopColor="#422612" />
            </linearGradient>
            <linearGradient id="pineKernel" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FAF0D2" />
              <stop offset="100%" stopColor="#E1C78C" />
            </linearGradient>
            <filter id="softShadowChil" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="14" stdDeviation="10" floodColor="#4E3B1E" opacity="0.22" />
            </filter>
          </defs>
          <ellipse cx="182" cy="208" rx="108" ry="20" fill="#503A20" opacity="0.22" />
          <g filter="url(#softShadowChil)">
            <path d="M84 128 C86 196, 128 212, 180 212 C232 212, 274 196, 276 128 Z" fill="url(#brassBowlChil)" />
            <ellipse cx="180" cy="128" rx="96" ry="28" fill="#5A3D17" stroke="#E4C77E" strokeWidth="2.2" />
          </g>
          {/* Slender roasted Waziristan pine nuts */}
          <g transform="translate(180,124)">
            {[
              [-50, 2, -26],
              [-36, -12, 18],
              [-20, -2, -48],
              [-14, -22, 10],
              [0, -8, 32],
              [12, -22, -20],
              [22, -4, 44],
              [34, -14, -30],
              [50, 2, 20],
              [-30, 10, 6],
              [-4, 10, -14],
              [18, 12, 28],
              [38, 10, -18],
              [-54, -8, 38],
              [48, -8, -42],
              [4, -18, 4],
            ].map(([x, y, rot], idx) => (
              <g key={idx} transform={`translate(${x},${y}) rotate(${rot})`}>
                <ellipse cx={0} cy={0} rx={21} ry={6.5} fill="url(#pineShell)" />
                <ellipse cx={-5} cy={-1.8} rx={9} ry={1.6} fill="#C69C72" opacity="0.45" />
                {idx % 5 === 0 && (
                  <ellipse cx={6} cy={0.5} rx={7} ry={3.2} fill="url(#pineKernel)" opacity="0.92" />
                )}
              </g>
            ))}
          </g>
          {/* Loose foreground pine nuts */}
          {[
            [68, 214, -18],
            [92, 224, 12],
            [272, 214, 24],
            [296, 202, -32],
          ].map(([x, y, r], i) => (
            <g key={i} transform={`translate(${x},${y}) rotate(${r})`}>
              <ellipse cx={0} cy={3} rx={16} ry={4.2} fill="#463218" opacity="0.22" />
              <ellipse cx={0} cy={0} rx={16} ry={5} fill="url(#pineShell)" />
              <ellipse cx={-4} cy={-1.4} rx={7} ry={1.3} fill="#C9A079" opacity="0.5" />
            </g>
          ))}
        </svg>
      </div>
    );
  }

  // Makhana (Fox Nuts)
  return (
    <div
      role="img"
      aria-label={alt}
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#F3EFE6] via-[#E6E0D3] to-[#D2CBB9]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_35%_25%,rgba(255,255,255,0.75),transparent_58%)]" />
      <svg
        viewBox="0 0 360 270"
        className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="forestBowlMak" cx="45%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#265A45" />
            <stop offset="65%" stopColor="#133427" />
            <stop offset="100%" stopColor="#0A1D15" />
          </radialGradient>
          <radialGradient id="lotusPuff" cx="35%" cy="30%" r="68%">
            <stop offset="0%" stopColor="#FFFDF7" />
            <stop offset="65%" stopColor="#EFE4C9" />
            <stop offset="100%" stopColor="#CBB994" />
          </radialGradient>
          <filter id="softShadowMak" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="14" stdDeviation="10" floodColor="#1E2C24" opacity="0.2" />
          </filter>
        </defs>
        <ellipse cx="182" cy="208" rx="108" ry="20" fill="#2A342E" opacity="0.18" />
        <g filter="url(#softShadowMak)">
          <path d="M84 128 C86 196, 128 212, 180 212 C232 212, 274 196, 276 128 Z" fill="url(#forestBowlMak)" />
          <ellipse cx="180" cy="128" rx="96" ry="28" fill="#183F2F" stroke="#C9A45C" strokeWidth="2" />
        </g>
        {/* Airy puffed lotus seeds */}
        <g transform="translate(180,124)">
          {[
            [-48, 0, 17],
            [-24, -14, 18],
            [0, -24, 19],
            [26, -14, 18],
            [50, 2, 16],
            [-36, -24, 15],
            [38, -22, 15],
            [-14, -2, 19],
            [14, -4, 18],
            [-34, 10, 17],
            [0, 10, 18],
            [32, 10, 17],
          ].map(([cx, cy, r], idx) => (
            <g key={idx} transform={`translate(${cx},${cy})`}>
              <circle cx={0} cy={0} r={r} fill="url(#lotusPuff)" />
              <circle cx={-r * 0.28} cy={-r * 0.25} r={r * 0.26} fill="#FFFFFF" opacity="0.65" />
              <path
                d={`M ${-r * 0.16} ${r * 0.1} Q 0 ${r * 0.28} ${r * 0.22} ${r * 0.04}`}
                stroke="#6D563B"
                strokeWidth="1.5"
                strokeLinecap="round"
                fill="none"
                opacity="0.5"
              />
            </g>
          ))}
        </g>
        {/* Loose lotus puffs */}
        {[
          [72, 212, 12],
          [98, 224, 10.5],
          [272, 214, 11.5],
          [296, 204, 10],
        ].map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x},${y})`}>
            <ellipse cx={0} cy={r * 0.72} rx={r * 0.9} ry={r * 0.35} fill="#463F30" opacity="0.18" />
            <circle cx={0} cy={0} r={r} fill="url(#lotusPuff)" />
            <path d={`M ${-r * 0.18} ${r * 0.08} Q 0 ${r * 0.24} ${r * 0.2} ${r * 0.04}`} stroke="#6D563B" strokeWidth="1.2" fill="none" opacity="0.45" />
          </g>
        ))}
      </svg>
    </div>
  );
}
