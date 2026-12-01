import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from 'remotion';
import { FONT_EN, FONT_SERIF, FPS, PALETTE } from '../data/storyboard';

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

function easeOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

function easeInOutSine(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return -(Math.cos(Math.PI * c) - 1) / 2;
}

export const VisualNarrative: React.FC = () => {
  const frame = useCurrentFrame();
  const sec = frame / FPS;

  // =====================================================================
  // SCENE 1 (0.0s - 3.6s): Floating warm gold coin / circle & balance ticks
  // Morph transition (3.1s - 3.6s): Circle shrinks and glides to top-left list bullet
  // =====================================================================
  const s1Opacity =
    sec < 3.7
      ? Math.min(
          interpolate(sec, [0.0, 0.7], [0, 1], clamp),
          interpolate(sec, [3.2, 3.65], [1, 0], clamp)
        )
      : 0;

  const coinMorph = easeInOutSine(interpolate(sec, [3.05, 3.6], [0, 1], clamp));
  const coinX = interpolate(coinMorph, [0, 1], [960, 620]);
  const coinY = interpolate(coinMorph, [0, 1], [430, 295]);
  const coinR = interpolate(coinMorph, [0, 1], [116, 10]);
  const s1Zoom = interpolate(sec, [0, 3.5], [0.97, 1.03], clamp);

  // =====================================================================
  // SCENE 2 (3.4s - 6.6s): Midnight list — crossing out items gently
  // Morph transition (6.1s - 6.6s): Final crossed stroke extends into autumn branch
  // =====================================================================
  const s2Opacity =
    sec >= 3.3 && sec <= 6.7
      ? Math.min(
          interpolate(sec, [3.35, 3.8], [0, 1], clamp),
          interpolate(sec, [6.2, 6.65], [1, 0], clamp)
        )
      : 0;
  const strike1 = easeOutCubic(interpolate(sec, [4.0, 4.6], [0, 1], clamp));
  const strike2 = easeOutCubic(interpolate(sec, [4.7, 5.3], [0, 1], clamp));
  const strike3 = easeOutCubic(interpolate(sec, [5.4, 6.0], [0, 1], clamp));

  // =====================================================================
  // SCENE 3 (6.3s - 9.6s): Autumn branch shedding leaves, warmth flowing to roots
  // Morph transition (9.1s - 9.6s): Falling leaf shadow elongates into skyline pillar
  // =====================================================================
  const s3Opacity =
    sec >= 6.3 && sec <= 9.7
      ? Math.min(
          interpolate(sec, [6.35, 6.8], [0, 1], clamp),
          interpolate(sec, [9.2, 9.65], [1, 0], clamp)
        )
      : 0;
  const s3Pan = interpolate(sec, [6.4, 9.6], [-18, 18], clamp);
  const leafFall = easeInOutSine(interpolate(sec, [6.8, 9.4], [0, 1], clamp));
  const rootGlow = easeInOutSine(interpolate(sec, [7.2, 9.2], [0, 1], clamp));

  // =====================================================================
  // SCENE 4 (9.3s - 12.6s): Dimming neon vs quiet value shelves & figures
  // Morph transition (12.1s - 12.6s): Shelf horizontal line converges to central ink horizon
  // =====================================================================
  const s4Opacity =
    sec >= 9.3 && sec <= 12.7
      ? Math.min(
          interpolate(sec, [9.35, 9.8], [0, 1], clamp),
          interpolate(sec, [12.15, 12.6], [1, 0], clamp)
        )
      : 0;
  const neonDim = interpolate(sec, [9.6, 11.4], [0.82, 0.14], clamp);
  const s4Drift = interpolate(sec, [9.4, 12.6], [0, -24], clamp);

  // =====================================================================
  // SCENE 5 (12.3s - 16.9s): Converging ink horizon & suspended ink drop
  // 16.4s - 16.9s: Fades out cleanly as paper darkens
  // =====================================================================
  const s5Opacity =
    sec >= 12.2 && sec < 16.92
      ? Math.min(
          interpolate(sec, [12.25, 12.75], [0, 1], clamp),
          interpolate(sec, [16.38, 16.82], [1, 0], clamp)
        )
      : 0;
  const lineShrink = easeInOutSine(interpolate(sec, [12.5, 16.3], [0, 1], clamp));
  const dropPulse = 1 + 0.08 * Math.sin(sec * 5.2) * interpolate(sec, [14.2, 16.2], [0, 1], clamp);
  const dropRadius = interpolate(sec, [12.6, 16.2], [7, 22], clamp) * dropPulse;

  // =====================================================================
  // SCENE 6 (17.0s - 20.4s): CLIMAX DROP AT EXACTLY 17.00s (Frame 510)
  // 16.9s - 17.0s (Frames 507-509): 3 frames of complete stillness
  // 17.0s: Paper brightens + ink wash bursts + huge anchor word "够用" (~1/3 width)
  // 17.6s: Subtitle "消费降级 · Consumer Downgrading" appears below
  // =====================================================================
  const isClimax = sec >= 17.0 && sec <= 20.6;
  const climaxT = Math.max(0, sec - 17.0);
  const climaxFadeOut = interpolate(sec, [19.9, 20.45], [1, 0], clamp);
  const inkBurstScale = interpolate(climaxT, [0, 0.45, 2.8], [0.58, 1.0, 1.12], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const ring1R = interpolate(climaxT, [0, 1.6], [120, 440], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const ring1Opacity = interpolate(climaxT, [0, 0.15, 1.7], [0.85, 0.65, 0.08], clamp);
  const ring2R = interpolate(climaxT, [0, 2.2], [75, 560], {
    ...clamp,
    easing: Easing.out(Easing.quad),
  });
  const ring2Opacity = interpolate(climaxT, [0, 0.25, 2.2], [0.58, 0.35, 0.0], clamp);

  const anchorScale =
    interpolate(climaxT, [0, 0.22], [1.06, 1.0], { ...clamp, easing: Easing.out(Easing.cubic) }) *
    interpolate(climaxT, [0.6, 3.2], [1.0, 1.028], clamp);
  const anchorOpacity = climaxFadeOut;
  const termOpacity = interpolate(sec, [17.58, 18.02], [0, 1], clamp) * climaxFadeOut;
  const termY = interpolate(sec, [17.58, 18.02], [10, 0], clamp);

  // =====================================================================
  // SCENE 7 (20.2s - 24.7s): 1991 Tokyo — bubble peak turning into flat quiet line
  // Morph transition: Climax ring flattens into timeline curve
  // =====================================================================
  const s7Opacity =
    sec >= 20.1 && sec <= 24.8
      ? Math.min(
          interpolate(sec, [20.15, 20.65], [0, 1], clamp),
          interpolate(sec, [24.25, 24.75], [1, 0], clamp)
        )
      : 0;
  const curveDraw = easeOutCubic(interpolate(sec, [20.4, 23.4], [0, 1], clamp));

  // =====================================================================
  // SCENE 8 (24.5s - 29.1s): Extravagance fades -> Plain MUJI cloth & ceramic bowl
  // =====================================================================
  const s8Opacity =
    sec >= 24.4 && sec <= 29.2
      ? Math.min(
          interpolate(sec, [24.45, 24.95], [0, 1], clamp),
          interpolate(sec, [28.7, 29.15], [1, 0], clamp)
        )
      : 0;
  const luxFade = interpolate(sec, [25.0, 27.6], [0.85, 0.08], clamp);
  const plainReveal = easeOutCubic(interpolate(sec, [25.2, 27.8], [0, 1], clamp));

  // =====================================================================
  // SCENE 9 (28.9s - 33.6s): Secondary subtle reveal at 29.0s — Precautionary Saving
  // Ceramic bowl arc morphs into classical balance scale
  // =====================================================================
  const s9Opacity =
    sec >= 28.85 && sec <= 33.7
      ? Math.min(
          interpolate(sec, [28.9, 29.25], [0, 1], clamp),
          interpolate(sec, [33.2, 33.65], [1, 0], clamp)
        )
      : 0;
  const s9T = Math.max(0, sec - 29.0);
  const s9RingR = interpolate(s9T, [0, 1.4], [30, 310], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const s9RingOp = interpolate(s9T, [0, 0.15, 1.5], [0.55, 0.38, 0.0], clamp);
  const scaleTilt = interpolate(s9T, [0.2, 2.6], [-5, 2], clamp);

  // =====================================================================
  // SCENE 10 (33.4s - 38.7s): Uncertain wind wave + Rising stone levee & coins in jar
  // =====================================================================
  const s10Opacity =
    sec >= 33.35 && sec <= 38.8
      ? Math.min(
          interpolate(sec, [33.4, 33.9], [0, 1], clamp),
          interpolate(sec, [38.25, 38.75], [1, 0], clamp)
        )
      : 0;
  const leveeRise = easeOutCubic(interpolate(sec, [34.2, 36.8], [0, 1], clamp));
  const waveShift = (sec - 33.4) * 32;

  // =====================================================================
  // SCENE 11 (38.5s - 44.1s): Peeling off outer luxury boxes -> Warm simple teacup
  // =====================================================================
  const s11Opacity =
    sec >= 38.4 && sec <= 44.2
      ? Math.min(
          interpolate(sec, [38.45, 38.95], [0, 1], clamp),
          interpolate(sec, [43.65, 44.15], [1, 0], clamp)
        )
      : 0;
  const peelProgress = easeInOutSine(interpolate(sec, [39.2, 42.6], [0, 1], clamp));

  // =====================================================================
  // SCENE 12 (43.9s - 49.2s): Teacup by sunlit window, gentle steam rising
  // =====================================================================
  const s12Opacity =
    sec >= 43.85 && sec <= 49.3
      ? Math.min(
          interpolate(sec, [43.9, 44.45], [0, 1], clamp),
          interpolate(sec, [48.75, 49.25], [1, 0], clamp)
        )
      : 0;
  const sunShift = interpolate(sec, [44.0, 49.0], [-25, 35], clamp);

  // =====================================================================
  // SCENE 13 (49.0s - 58.6s): Redefining Anchor Word "够用" + Vermilion seal
  // =====================================================================
  const s13Opacity =
    sec >= 48.95 && sec <= 59.0
      ? Math.min(
          interpolate(sec, [49.0, 49.7], [0, 1], clamp),
          interpolate(sec, [58.0, 58.9], [1, 0], clamp)
        )
      : 0;
  const s13Scale = interpolate(sec, [49.0, 58.5], [0.98, 1.03], clamp);
  const sealAppear = easeOutCubic(interpolate(sec, [54.4, 55.4], [0, 1], clamp));

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {/* Shared SVG Filters */}
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <filter id="ink-bleed" x="-25%" y="-25%" width="150%" height="150%">
            <feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves="4" seed="11" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="18" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter id="ink-soft" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="16" />
          </filter>
          <radialGradient id="ink-wash-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#26211B" stopOpacity="0.22" />
            <stop offset="55%" stopColor="#3D352B" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#3D352B" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="gold-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#C9A263" stopOpacity="0.34" />
            <stop offset="65%" stopColor="#B38748" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#B38748" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>

      {/* ==================== SCENE 1: 0.0s - 3.6s ==================== */}
      {s1Opacity > 0.001 && (
        <svg
          width="1920"
          height="1080"
          style={{
            position: 'absolute',
            inset: 0,
            opacity: s1Opacity,
            transform: `scale(${s1Zoom})`,
            transformOrigin: 'center 43%',
          }}
        >
          {/* Subtle ruler / ledger ticks */}
          <line x1="480" y1="430" x2="1440" y2="430" stroke={PALETTE.inkFaint} strokeWidth="1" strokeOpacity="0.45" />
          {Array.from({ length: 17 }).map((_, i) => {
            const x = 560 + i * 50;
            const tall = i % 4 === 0;
            return (
              <line
                key={i}
                x1={x}
                y1={430 - (tall ? 14 : 7)}
                x2={x}
                y2={430 + (tall ? 14 : 7)}
                stroke={PALETTE.inkFaint}
                strokeWidth="1"
                strokeOpacity="0.5"
              />
            );
          })}
          {/* Soft gold aura */}
          <circle cx={coinX} cy={coinY} r={coinR * 2.1} fill="url(#gold-glow)" />
          {/* Main warm circle (morphs into list bullet) */}
          <circle
            cx={coinX}
            cy={coinY}
            r={coinR}
            fill="none"
            stroke={PALETTE.ink}
            strokeWidth={interpolate(coinMorph, [0, 1], [2.2, 1.8])}
            strokeOpacity="0.82"
          />
          <circle
            cx={coinX}
            cy={coinY}
            r={coinR * 0.72}
            fill="none"
            stroke={PALETTE.gold}
            strokeWidth="1.2"
            strokeDasharray="6 8"
            strokeOpacity={1 - coinMorph}
          />
          {/* Inner square hole like an ancient coin */}
          <rect
            x={coinX - coinR * 0.22}
            y={coinY - coinR * 0.22}
            width={coinR * 0.44}
            height={coinR * 0.44}
            fill="none"
            stroke={PALETTE.inkSoft}
            strokeWidth="1.4"
            strokeOpacity={1 - coinMorph}
          />
        </svg>
      )}

      {/* ==================== SCENE 2: 3.4s - 6.6s ==================== */}
      {s2Opacity > 0.001 && (
        <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0, opacity: s2Opacity }}>
          {/* Warm midnight desk lamp pool */}
          <circle cx="960" cy="430" r="420" fill="url(#gold-glow)" opacity="0.55" />
          {/* Minimalist receipt / wish list frame */}
          <rect
            x="560"
            y="215"
            width="800"
            height="430"
            rx="4"
            fill="rgba(243,237,224,0.03)"
            stroke="rgba(242,236,225,0.22)"
            strokeWidth="1.2"
          />
          {/* 3 list items with vermilion gentle strike-throughs */}
          {[
            { y: 315, w: 510, strike: strike1, label: '秋季新款大衣' },
            { y: 425, w: 450, strike: strike2, label: '周末短途机票' },
            { y: 535, w: 540, strike: strike3, label: '心仪已久的咖啡机' },
          ].map((item, idx) => (
            <g key={idx}>
              <circle cx="628" cy={item.y} r="7" fill="none" stroke={PALETTE.lightText} strokeWidth="1.4" strokeOpacity="0.6" />
              <text
                x="662"
                y={item.y + 10}
                fill={PALETTE.lightText}
                fillOpacity={interpolate(item.strike, [0, 1], [0.85, 0.34])}
                fontSize="28"
                fontFamily={FONT_SERIF}
                letterSpacing="0.12em"
              >
                {item.label}
              </text>
              {/* Price placeholder lines */}
              <line
                x1="1180"
                y1={item.y}
                x2="1285"
                y2={item.y}
                stroke={PALETTE.lightText}
                strokeOpacity={interpolate(item.strike, [0, 1], [0.45, 0.18])}
                strokeWidth="1.5"
              />
              {/* Vermilion strike-through line */}
              <line
                x1="612"
                y1={item.y + 2}
                x2={612 + item.w * item.strike}
                y2={item.y - 2}
                stroke={PALETTE.vermilion}
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeOpacity="0.92"
              />
            </g>
          ))}
        </svg>
      )}

      {/* ==================== SCENE 3: 6.3s - 9.6s ==================== */}
      {s3Opacity > 0.001 && (
        <svg
          width="1920"
          height="1080"
          style={{
            position: 'absolute',
            inset: 0,
            opacity: s3Opacity,
            transform: `translateX(${s3Pan}px)`,
          }}
        >
          {/* Minimal ink autumn branch */}
          <path
            d="M 420 420 Q 700 390, 960 445 T 1460 395"
            fill="none"
            stroke={PALETTE.ink}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeOpacity="0.82"
          />
          <path
            d="M 960 445 Q 950 560, 942 660"
            fill="none"
            stroke={PALETTE.ink}
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeOpacity="0.78"
          />
          {/* Underground soil line */}
          <line x1="620" y1="620" x2="1300" y2="620" stroke={PALETTE.inkFaint} strokeWidth="1" strokeDasharray="4 8" />
          {/* Roots receiving warm glow */}
          <g opacity={0.45 + rootGlow * 0.55}>
            <path
              d="M 942 620 Q 890 680, 810 735 M 942 620 Q 945 700, 930 765 M 942 620 Q 1005 685, 1085 740"
              fill="none"
              stroke={PALETTE.gold}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="942" cy="695" r={60 + rootGlow * 45} fill="url(#gold-glow)" opacity={0.4 + rootGlow * 0.5} />
          </g>
          {/* Drifting autumn leaves */}
          {[
            { bx: 680, by: 405, dx: 95, dy: 185, rot: 28 },
            { bx: 1090, by: 430, dx: 120, dy: 210, rot: -35 },
            { bx: 1280, by: 410, dx: 70, dy: 165, rot: 22 },
          ].map((lf, i) => {
            const p = Math.max(0, Math.min(1, leafFall * 1.15 - i * 0.12));
            const x = lf.bx + lf.dx * p;
            const y = lf.by + lf.dy * p + Math.sin(p * Math.PI * 2) * 14;
            const op = interpolate(p, [0, 0.15, 0.85, 1], [0.85, 0.85, 0.5, 0.05], clamp);
            return (
              <g key={i} transform={`translate(${x}, ${y}) rotate(${lf.rot * p})`} opacity={op}>
                <path
                  d="M 0 -14 Q 14 0, 0 18 Q -14 0, 0 -14 Z"
                  fill={i === 1 ? PALETTE.vermilion : PALETTE.gold}
                  fillOpacity="0.65"
                  stroke={PALETTE.ink}
                  strokeWidth="1"
                  strokeOpacity="0.5"
                />
              </g>
            );
          })}
        </svg>
      )}

      {/* ==================== SCENE 4: 9.3s - 12.6s ==================== */}
      {s4Opacity > 0.001 && (
        <svg
          width="1920"
          height="1080"
          style={{
            position: 'absolute',
            inset: 0,
            opacity: s4Opacity,
            transform: `translateX(${s4Drift}px)`,
          }}
        >
          {/* Distant dimming neon rectangles (left) */}
          <g opacity={neonDim}>
            <rect x="440" y="230" width="90" height="220" fill="none" stroke={PALETTE.vermilion} strokeWidth="1.5" />
            <rect x="560" y="190" width="110" height="260" fill="none" stroke={PALETTE.gold} strokeWidth="1.5" />
            <rect x="700" y="260" width="80" height="190" fill="none" stroke={PALETTE.inkFaint} strokeWidth="1.2" />
            <circle cx="615" cy="270" r="85" fill="url(#gold-glow)" opacity="0.6" />
          </g>
          {/* Horizontal shelf lines (right & center) */}
          {[330, 420, 510, 600].map((y, idx) => (
            <line
              key={idx}
              x1="440"
              y1={y}
              x2="1480"
              y2={y}
              stroke={PALETTE.inkSoft}
              strokeWidth={idx === 3 ? 2 : 1.1}
              strokeOpacity={idx === 3 ? 0.65 : 0.32}
            />
          ))}
          {/* Quiet minimalist silhouettes standing before value shelves */}
          {[940, 1035, 1135, 1230, 1320].map((x, idx) => (
            <g key={idx} opacity={0.55 + idx * 0.08}>
              <circle cx={x} cy={520 - (idx % 2) * 8} r="14" fill={PALETTE.ink} />
              <path
                d={`M ${x - 18} 600 L ${x - 14} ${544 - (idx % 2) * 8} Q ${x} ${534 - (idx % 2) * 8}, ${x + 14} ${544 - (idx % 2) * 8} L ${x + 18} 600 Z`}
                fill={PALETTE.ink}
              />
            </g>
          ))}
        </svg>
      )}

      {/* ==================== SCENE 5: 12.3s - 16.85s (Tension buildup) ==================== */}
      {s5Opacity > 0.001 && (
        <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0, opacity: s5Opacity }}>
          {/* Converging ink horizon line */}
          <line
            x1={420 + lineShrink * 360}
            y1="455"
            x2={1500 - lineShrink * 360}
            y2="455"
            stroke={PALETTE.ink}
            strokeWidth="1.6"
            strokeOpacity="0.65"
          />
          {/* Subtle ripples around central ink drop */}
          <circle
            cx="960"
            cy="455"
            r={dropRadius * 2.6}
            fill="none"
            stroke={PALETTE.inkFaint}
            strokeWidth="1"
            strokeOpacity="0.35"
          />
          {/* Central suspended ink drop */}
          <circle cx="960" cy="455" r={dropRadius} fill={PALETTE.ink} fillOpacity="0.92" />
        </svg>
      )}

      {/* ==================== SCENE 6: 17.0s - 20.4s (CLIMAX DROP) ==================== */}
      {isClimax && (
        <AbsoluteFill style={{ opacity: climaxFadeOut }}>
          <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0 }}>
            {/* Organic ink wash splash */}
            <g
              transform={`translate(960, 465) scale(${inkBurstScale})`}
              filter="url(#ink-bleed)"
            >
              <circle cx="0" cy="0" r="290" fill="url(#ink-wash-grad)" />
              <ellipse cx="-85" cy="25" rx="185" ry="125" fill="#2A241E" fillOpacity="0.09" />
              <ellipse cx="95" cy="-20" rx="175" ry="118" fill="#2A241E" fillOpacity="0.08" />
            </g>
            {/* Expanding ink ring */}
            <circle
              cx="960"
              cy="465"
              r={ring1R}
              fill="none"
              stroke={PALETTE.ink}
              strokeWidth="2.2"
              strokeOpacity={ring1Opacity}
            />
            {/* Expanding warm gold outer halo */}
            <circle
              cx="960"
              cy="465"
              r={ring2R}
              fill="none"
              stroke={PALETTE.gold}
              strokeWidth="1.4"
              strokeOpacity={ring2Opacity}
            />
          </svg>

          {/* Huge Anchor Word "够用" (~1/3 canvas width ≈ 640px) */}
          <AbsoluteFill
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              paddingBottom: 110,
            }}
          >
            <div
              style={{
                opacity: anchorOpacity,
                transform: `scale(${anchorScale})`,
                fontFamily: FONT_SERIF,
                fontSize: 276,
                fontWeight: 700,
                letterSpacing: '0.16em',
                paddingLeft: '0.16em',
                color: PALETTE.ink,
                lineHeight: 1.05,
                textShadow: '0 6px 36px rgba(31, 28, 24, 0.14)',
              }}
            >
              够用
            </div>

            {/* 17.6s Term Subtitle: 消费降级 · Consumer Downgrading */}
            <div
              style={{
                marginTop: 28,
                opacity: termOpacity,
                transform: `translateY(${termY}px)`,
                display: 'flex',
                alignItems: 'center',
                gap: 18,
              }}
            >
              <span
                style={{
                  width: 36,
                  height: 1,
                  backgroundColor: PALETTE.vermilion,
                  opacity: 0.75,
                }}
              />
              <span
                style={{
                  fontFamily: FONT_SERIF,
                  fontSize: 28,
                  letterSpacing: '0.22em',
                  color: PALETTE.inkSoft,
                }}
              >
                消费降级
              </span>
              <span style={{ color: PALETTE.vermilion, fontSize: 22 }}>·</span>
              <span
                style={{
                  fontFamily: FONT_EN,
                  fontSize: 24,
                  fontStyle: 'italic',
                  letterSpacing: '0.06em',
                  color: PALETTE.inkSoft,
                }}
              >
                Consumer Downgrading
              </span>
              <span
                style={{
                  width: 36,
                  height: 1,
                  backgroundColor: PALETTE.vermilion,
                  opacity: 0.75,
                }}
              />
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      )}

      {/* ==================== SCENE 7: 20.2s - 24.7s (1991 Tokyo) ==================== */}
      {s7Opacity > 0.001 && (
        <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0, opacity: s7Opacity }}>
          {/* Minimal Tokyo tower & skyline silhouette in faint ink */}
          <g opacity="0.22" stroke={PALETTE.ink} fill="none" strokeWidth="1.5">
            <path d="M 1280 620 L 1308 320 L 1316 320 L 1344 620 M 1294 490 L 1330 490 M 1300 415 L 1324 415" />
            <rect x="1160" y="450" width="65" height="170" />
            <rect x="1380" y="480" width="75" height="140" />
          </g>
          {/* Baseline */}
          <line x1="420" y1="620" x2="1500" y2="620" stroke={PALETTE.inkFaint} strokeWidth="1.2" />
          {/* Bubble peak -> 1991 sudden drop -> flat calm line */}
          <path
            d="M 440 560 Q 650 530, 820 275 Q 860 220, 900 285 L 1010 520 Q 1120 545, 1460 540"
            fill="none"
            stroke={PALETTE.ink}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeDasharray="1350"
            strokeDashoffset={1350 * (1 - curveDraw)}
          />
          {/* 1991 Marker */}
          {curveDraw > 0.42 && (
            <g opacity={interpolate(curveDraw, [0.42, 0.62], [0, 1], clamp)}>
              <line x1="870" y1="255" x2="870" y2="620" stroke={PALETTE.vermilion} strokeWidth="1.4" strokeDasharray="5 6" />
              <circle cx="870" cy="255" r="7" fill={PALETTE.vermilion} />
              <text
                x="870"
                y="222"
                textAnchor="middle"
                fill={PALETTE.vermilion}
                fontSize="36"
                fontWeight="600"
                fontFamily={FONT_SERIF}
                style={{ fontVariantNumeric: 'lining-nums tabular-nums' }}
              >
                1991
              </text>
              <text
                x="870"
                y="658"
                textAnchor="middle"
                fill={PALETTE.inkSoft}
                fontSize="20"
                fontFamily={FONT_SERIF}
                letterSpacing="0.16em"
              >
                TOKYO
              </text>
            </g>
          )}
        </svg>
      )}

      {/* ==================== SCENE 8: 24.5s - 29.1s (MUJI / Plain essentials) ==================== */}
      {s8Opacity > 0.001 && (
        <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0, opacity: s8Opacity }}>
          {/* Left: Ornate luxury price tag fading away */}
          <g opacity={luxFade} transform="translate(640, 430)">
            <rect x="-110" y="-140" width="220" height="280" fill="none" stroke={PALETTE.gold} strokeWidth="1.5" strokeDasharray="4 4" />
            <rect x="-92" y="-122" width="184" height="244" fill="none" stroke={PALETTE.gold} strokeWidth="1" />
            <circle cx="0" cy="-95" r="10" fill="none" stroke={PALETTE.gold} strokeWidth="1.4" />
            <path d="M -55 -20 L 0 -60 L 55 -20 L 0 20 Z" fill="none" stroke={PALETTE.gold} strokeWidth="1.4" />
            <line x1="-60" y1="65" x2="60" y2="65" stroke={PALETTE.gold} strokeWidth="1.2" />
            <line x1="-40" y1="88" x2="40" y2="88" stroke={PALETTE.gold} strokeWidth="1.2" />
          </g>

          {/* Gentle arrow/breath connecting left to right */}
          <line
            x1="810"
            y1="430"
            x2="930"
            y2="430"
            stroke={PALETTE.inkFaint}
            strokeWidth="1.2"
            strokeOpacity="0.55"
          />

          {/* Right: Plain warm cotton cloth & minimalist ceramic bowl */}
          <g opacity={plainReveal} transform={`translate(1190, 445) scale(${0.96 + plainReveal * 0.04})`}>
            {/* Subtle cloth fold */}
            <rect
              x="-170"
              y="-120"
              width="340"
              height="240"
              rx="3"
              fill="#FAF6EE"
              fillOpacity="0.65"
              stroke={PALETTE.inkSoft}
              strokeWidth="1.5"
            />
            {/* Minimalist white ceramic bowl */}
            <path
              d="M -92 10 C -92 84, 92 84, 92 10 Z"
              fill="#F6F0E4"
              stroke={PALETTE.ink}
              strokeWidth="2.4"
            />
            <ellipse cx="0" cy="10" rx="92" ry="18" fill="#EFE7D8" stroke={PALETTE.ink} strokeWidth="2.2" />
            <line x1="-42" y1="69" x2="42" y2="69" stroke={PALETTE.ink} strokeWidth="2.2" />
          </g>
        </svg>
      )}

      {/* ==================== SCENE 9: 28.9s - 33.6s (2nd Highlight: Precautionary Saving) ==================== */}
      {s9Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: s9Opacity }}>
          <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0 }}>
            {/* Soft secondary ink ring */}
            <circle
              cx="960"
              cy="415"
              r={s9RingR}
              fill="none"
              stroke={PALETTE.inkSoft}
              strokeWidth="1.8"
              strokeOpacity={s9RingOp}
            />
            {/* Classical minimal balance scale */}
            <g transform="translate(960, 390)">
              <line x1="0" y1="-90" x2="0" y2="120" stroke={PALETTE.ink} strokeWidth="2.2" />
              <line x1="-70" y1="120" x2="70" y2="120" stroke={PALETTE.ink} strokeWidth="2.4" />
              <g transform={`rotate(${scaleTilt})`}>
                <line x1="-220" y1="-60" x2="220" y2="-60" stroke={PALETTE.ink} strokeWidth="2.4" />
                <circle cx="0" cy="-60" r="6" fill={PALETTE.vermilion} />
                {/* Left pan */}
                <line x1="-220" y1="-60" x2="-250" y2="25" stroke={PALETTE.inkFaint} strokeWidth="1.2" />
                <line x1="-220" y1="-60" x2="-190" y2="25" stroke={PALETTE.inkFaint} strokeWidth="1.2" />
                <path d="M -262 25 Q -220 52, -178 25 Z" fill="none" stroke={PALETTE.ink} strokeWidth="2" />
                {/* Right pan */}
                <line x1="220" y1="-60" x2="190" y2="25" stroke={PALETTE.inkFaint} strokeWidth="1.2" />
                <line x1="220" y1="-60" x2="250" y2="25" stroke={PALETTE.inkFaint} strokeWidth="1.2" />
                <path d="M 178 25 Q 220 52, 262 25 Z" fill="none" stroke={PALETTE.ink} strokeWidth="2" />
              </g>
            </g>
          </svg>
          {/* Concept plaque */}
          <div
            style={{
              position: 'absolute',
              top: 575,
              width: '100%',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontFamily: FONT_SERIF,
                fontSize: 46,
                fontWeight: 600,
                letterSpacing: '0.18em',
                color: PALETTE.ink,
              }}
            >
              预防性储蓄
            </div>
            <div
              style={{
                marginTop: 10,
                fontFamily: FONT_EN,
                fontSize: 22,
                fontStyle: 'italic',
                letterSpacing: '0.06em',
                color: PALETTE.inkSoft,
                fontVariantNumeric: 'lining-nums tabular-nums',
              }}
            >
              Precautionary Saving · Hayne Leland, 1968
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* ==================== SCENE 10: 33.4s - 38.7s (Wave & Levee + Jar) ==================== */}
      {s10Opacity > 0.001 && (
        <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0, opacity: s10Opacity }}>
          {/* Uncertain misty wind waves (left) */}
          {[0, 1, 2].map((i) => {
            const y = 370 + i * 42;
            const shift = waveShift * (1 + i * 0.25);
            return (
              <path
                key={i}
                d={`M ${340 - (shift % 120)} ${y} Q ${500 - (shift % 120)} ${y - 26}, ${660 - (shift % 120)} ${y} T ${960 - (shift % 120)} ${y}`}
                fill="none"
                stroke={PALETTE.inkSoft}
                strokeWidth="1.8"
                strokeOpacity={0.55 - i * 0.14}
              />
            );
          })}
          {/* Rising protective stone levee */}
          <path
            d={`M 950 610 L 995 ${610 - 250 * leveeRise} L 1055 ${610 - 250 * leveeRise} L 1100 610 Z`}
            fill={PALETTE.ink}
            fillOpacity="0.82"
          />
          <line x1="420" y1="610" x2="1500" y2="610" stroke={PALETTE.inkSoft} strokeWidth="1.6" />
          {/* Ceramic savings jar behind the levee */}
          <g transform="translate(1285, 515)">
            <path
              d="M -42 -68 C -85 -30, -82 65, -48 95 L 48 95 C 82 65, 85 -30, 42 -68 Z"
              fill="#F6F0E4"
              stroke={PALETTE.ink}
              strokeWidth="2.2"
            />
            <ellipse cx="0" cy="-68" rx="42" ry="10" fill="#EFE7D8" stroke={PALETTE.ink} strokeWidth="2" />
            {/* Warm gold coins resting safely inside */}
            {[
              { x: -18, y: 58, t: 35.0 },
              { x: 16, y: 62, t: 35.7 },
              { x: 0, y: 36, t: 36.4 },
            ].map((c, idx) => {
              const drop = easeOutCubic(interpolate(sec, [c.t, c.t + 0.7], [0, 1], clamp));
              return (
                <circle
                  key={idx}
                  cx={c.x}
                  cy={interpolate(drop, [0, 1], [-125, c.y])}
                  r="11"
                  fill={PALETTE.gold}
                  fillOpacity={drop * 0.85}
                />
              );
            })}
          </g>
        </svg>
      )}

      {/* ==================== SCENE 11: 38.5s - 44.1s (Peeling away premium) ==================== */}
      {s11Opacity > 0.001 && (
        <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0, opacity: s11Opacity }}>
          {/* Outer dashed packaging boxes expanding and fading away */}
          {[1, 2, 3].map((layer) => {
            const expand = peelProgress * layer * 48;
            const op = interpolate(peelProgress, [0, 0.85], [0.52 - layer * 0.1, 0], clamp);
            const size = 150 + layer * 75 + expand;
            return (
              <rect
                key={layer}
                x={960 - size / 2}
                y={435 - size / 2}
                width={size}
                height={size}
                fill="none"
                stroke={PALETTE.inkSoft}
                strokeWidth="1.4"
                strokeDasharray="8 8"
                strokeOpacity={op}
              />
            );
          })}
          {/* Warm simple teacup remaining at the center */}
          <g transform="translate(960, 445)">
            <circle cx="0" cy="0" r="145" fill="url(#gold-glow)" opacity={0.3 + peelProgress * 0.65} />
            <path
              d="M -56 -20 C -56 54, 56 54, 56 -20 Z"
              fill="#F7F2E8"
              stroke={PALETTE.ink}
              strokeWidth="2.4"
            />
            <ellipse cx="0" cy="-20" rx="56" ry="13" fill="#EAE0CE" stroke={PALETTE.ink} strokeWidth="2.2" />
            <line x1="-26" y1="36" x2="26" y2="36" stroke={PALETTE.ink} strokeWidth="2.2" />
          </g>
        </svg>
      )}

      {/* ==================== SCENE 12: 43.9s - 49.2s (Teacup by sunlit window) ==================== */}
      {s12Opacity > 0.001 && (
        <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0, opacity: s12Opacity }}>
          {/* Sunlit window diagonal light beam */}
          <polygon
            points={`${680 + sunShift},140 ${1140 + sunShift},140 ${1360 + sunShift},710 ${880 + sunShift},710`}
            fill="#EBD8B7"
            fillOpacity="0.24"
          />
          {/* Minimal window lattice lines */}
          <g stroke={PALETTE.inkFaint} strokeWidth="1.2" strokeOpacity="0.45">
            <rect x="740" y="185" width="440" height="320" fill="none" />
            <line x1="960" y1="185" x2="960" y2="505" />
            <line x1="740" y1="345" x2="1180" y2="345" />
          </g>
          {/* Wooden table horizon */}
          <line x1="480" y1="590" x2="1440" y2="590" stroke={PALETTE.inkSoft} strokeWidth="1.6" />
          {/* Warm teacup + rising steam */}
          <g transform="translate(1040, 545)">
            <path d="M -46 -18 C -46 42, 46 42, 46 -18 Z" fill="#F7F2E8" stroke={PALETTE.ink} strokeWidth="2.2" />
            <ellipse cx="0" cy="-18" rx="46" ry="10" fill="#E8DEC9" stroke={PALETTE.ink} strokeWidth="2" />
            {/* Gentle rising steam curves */}
            {[0, 1].map((i) => {
              const offset = ((sec - 44.0) * 24 + i * 35) % 70;
              const steamOp = Math.sin((offset / 70) * Math.PI) * 0.45;
              return (
                <path
                  key={i}
                  d={`M ${-12 + i * 24} ${-36 - offset} Q ${-22 + i * 24} ${-56 - offset}, ${-8 + i * 24} ${-76 - offset}`}
                  fill="none"
                  stroke={PALETTE.inkSoft}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeOpacity={steamOp}
                />
              );
            })}
          </g>
        </svg>
      )}

      {/* ==================== SCENE 13: 49.0s - 58.6s (Redefine Anchor Word + Seal) ==================== */}
      {s13Opacity > 0.001 && (
        <AbsoluteFill style={{ opacity: s13Opacity }}>
          <svg
            width="1920"
            height="1080"
            style={{
              position: 'absolute',
              inset: 0,
              transform: `scale(${s13Scale})`,
              transformOrigin: 'center 44%',
            }}
          >
            {/* Warm golden-tea ripple rings */}
            <circle cx="960" cy="435" r="215" fill="url(#gold-glow)" opacity="0.65" />
            <circle cx="960" cy="435" r="190" fill="none" stroke={PALETTE.gold} strokeWidth="1.3" strokeOpacity="0.45" />
            <circle cx="960" cy="435" r="255" fill="none" stroke={PALETTE.inkFaint} strokeWidth="1" strokeOpacity="0.3" />
          </svg>

          <AbsoluteFill
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              paddingBottom: 210,
            }}
          >
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div
                style={{
                  fontFamily: FONT_SERIF,
                  fontSize: 168,
                  fontWeight: 600,
                  letterSpacing: '0.2em',
                  paddingLeft: '0.2em',
                  color: PALETTE.ink,
                  opacity: 0.9,
                }}
              >
                够用
              </div>
              {/* Traditional small vermilion seal */}
              <div
                style={{
                  position: 'absolute',
                  right: -66,
                  bottom: 18,
                  opacity: sealAppear,
                  width: 44,
                  height: 44,
                  border: `2px solid ${PALETTE.vermilion}`,
                  backgroundColor: 'rgba(158, 71, 53, 0.10)',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  fontFamily: FONT_SERIF,
                  fontSize: 24,
                  fontWeight: 700,
                  color: PALETTE.vermilion,
                }}
              >
                安
              </div>
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
