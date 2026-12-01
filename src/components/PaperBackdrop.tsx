import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { FPS, PALETTE } from '../data/storyboard';

export const PaperBackdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const sec = frame / FPS;

  // Smooth darkness factor for midnight scene (3.5s - 6.5s)
  const nightFade =
    sec >= 3.2 && sec <= 6.8
      ? Math.min(
          interpolate(sec, [3.2, 3.65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          interpolate(sec, [6.25, 6.7], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
        )
      : 0;

  // Exact breath darkness window: 16.4s - 16.9s dims to near-black, stays dark 16.9-17.0, snaps bright at 17.0s
  const climaxDark =
    sec >= 16.35 && sec < 17.0
      ? interpolate(sec, [16.38, 16.82], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
      : 0;

  // Brief luminous paper flash right at 17.0s (17.0 - 17.35s)
  const climaxFlash =
    sec >= 17.0 && sec <= 17.45
      ? interpolate(sec, [17.0, 17.08, 17.45], [0.55, 0.35, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;

  // Final fade to deep warm dark at 58.3 - 60.0s
  const outroDark =
    sec >= 58.2
      ? interpolate(sec, [58.2, 59.8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
      : 0;

  // Subtle film grain frame cycle every 2 frames for organic 16mm documentary feel
  const grainIdx = Math.floor(frame / 2) % 4;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.paper, overflow: 'hidden' }}>
      {/* Warm organic paper tonal gradient */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, #F7F2E8 0%, #EFE7D6 62%, #E2D6C0 100%)',
        }}
      />

      {/* Midnight scene overlay (3.5s - 6.5s) */}
      {nightFade > 0.001 && (
        <AbsoluteFill
          style={{
            background:
              'radial-gradient(ellipse at 50% 42%, #2B2620 0%, #1C1915 72%, #13110E 100%)',
            opacity: nightFade,
          }}
        />
      )}

      {/* Pre-baked paper fiber texture (10x faster than per-frame SVG feTurbulence) */}
      <Img
        src={staticFile('textures/paper_tile.png')}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: 0.42,
          mixBlendMode: 'multiply',
          pointerEvents: 'none',
        }}
      />

      {/* Pre-baked subtle animated film grain */}
      <Img
        src={staticFile(`textures/grain_${grainIdx}.png`)}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: 0.11,
          mixBlendMode: 'overlay',
          pointerEvents: 'none',
        }}
      />

      {/* Climax 17.0s luminous paper bloom */}
      {climaxFlash > 0.001 && (
        <AbsoluteFill
          style={{
            background: 'radial-gradient(circle at 50% 48%, rgba(255,252,244,0.95) 0%, rgba(243,237,224,0.4) 65%, transparent 100%)',
            opacity: climaxFlash,
          }}
        />
      )}

      {/* Fine inner documentary hairline frame */}
      <AbsoluteFill style={{ padding: 36, pointerEvents: 'none' }}>
        <div
          style={{
            width: '100%',
            height: '100%',
            border: `1px solid ${nightFade > 0.5 ? 'rgba(242,236,225,0.12)' : 'rgba(94,87,77,0.16)'}`,
          }}
        />
      </AbsoluteFill>

      {/* Soft cinematic vignette */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 56%, rgba(24,20,15,0.22) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Climax breath darken (16.4s - 17.0s) */}
      {climaxDark > 0.001 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.darkInkBg,
            opacity: climaxDark * 0.96,
            pointerEvents: 'none',
          }}
        />
      )}

      {/* Outro fade to dark (58.2s - 60.0s) */}
      {outroDark > 0.001 && (
        <AbsoluteFill
          style={{
            backgroundColor: PALETTE.darkInkBg,
            opacity: outroDark,
            pointerEvents: 'none',
          }}
        />
      )}
    </AbsoluteFill>
  );
};
