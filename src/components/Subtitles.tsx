import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { FONT_EN, FONT_SERIF, FPS, PALETTE, SUBTITLES } from '../data/storyboard';

export const Subtitles: React.FC = () => {
  const frame = useCurrentFrame();
  const sec = frame / FPS;

  const active = SUBTITLES.find((s) => sec >= s.startSec && sec <= s.endSec);
  if (!active) return null;

  const fadeInDur = Math.min(0.42, (active.endSec - active.startSec) * 0.25);
  const fadeOutDur = Math.min(0.42, (active.endSec - active.startSec) * 0.25);

  const opacity = interpolate(
    sec,
    [active.startSec, active.startSec + fadeInDur, active.endSec - fadeOutDur, active.endSec],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const translateY = interpolate(
    sec,
    [active.startSec, active.startSec + fadeInDur],
    [8, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const isDark = Boolean(active.darkBg);
  const zhColor = isDark ? PALETTE.lightText : PALETTE.ink;
  const enColor = isDark ? 'rgba(242, 236, 225, 0.72)' : 'rgba(62, 55, 46, 0.74)';
  const textShadow = isDark
    ? '0 2px 14px rgba(0, 0, 0, 0.65)'
    : '0 1px 10px rgba(243, 237, 224, 0.92), 0 0 2px rgba(243, 237, 224, 0.95)';

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: 62,
        paddingLeft: 140,
        paddingRight: 140,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          opacity,
          transform: `translateY(${translateY}px)`,
          textAlign: 'center',
          maxWidth: 1520,
        }}
      >
        <div
          style={{
            fontFamily: FONT_SERIF,
            fontSize: 38,
            fontWeight: 500,
            letterSpacing: '0.08em',
            lineHeight: 1.4,
            color: zhColor,
            textShadow,
            fontVariantNumeric: 'lining-nums tabular-nums',
          }}
        >
          {active.zh}
        </div>
        <div
          style={{
            marginTop: 8,
            fontFamily: FONT_EN,
            fontSize: 21,
            fontStyle: 'italic',
            letterSpacing: '0.03em',
            lineHeight: 1.35,
            color: enColor,
            textShadow,
            fontVariantNumeric: 'lining-nums tabular-nums',
          }}
        >
          {active.en}
        </div>
      </div>
    </AbsoluteFill>
  );
};
