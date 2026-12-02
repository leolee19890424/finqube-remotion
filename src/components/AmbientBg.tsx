import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {COLORS} from '../theme';

type BgMode = 'light' | 'dark' | 'waitlist';

export const AmbientBg: React.FC<{mode: BgMode; seed?: number}> = ({
  mode,
  seed = 0,
}) => {
  const frame = useCurrentFrame();
  const t = (frame + seed * 37) * 0.025;

  if (mode === 'waitlist') {
    return (
      <AbsoluteFill style={{backgroundColor: '#FFFFFF', overflow: 'hidden'}}>
        <div
          style={{
            position: 'absolute',
            left: '50%',
            bottom: -140,
            width: 820,
            height: 520,
            transform: `translateX(-50%) scale(${1 + Math.sin(t) * 0.04})`,
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(178,246,84,0.34) 0%, rgba(178,246,84,0.12) 45%, rgba(255,255,255,0) 75%)',
            filter: 'blur(38px)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            right: -120,
            top: 420,
            width: 440,
            height: 440,
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(182,245,75,0.22) 0%, rgba(255,255,255,0) 70%)',
            filter: 'blur(42px)',
          }}
        />
      </AbsoluteFill>
    );
  }

  if (mode === 'light') {
    const x1 = 440 + Math.sin(t * 0.9) * 80;
    const y1 = 180 + Math.cos(t * 0.7) * 70;
    const x2 = 160 + Math.cos(t * 0.8) * 90;
    const y2 = 960 + Math.sin(t * 0.6) * 80;
    const x3 = 360 + Math.sin(t * 0.5 + 2) * 110;
    const y3 = 580 + Math.cos(t * 0.5 + 1) * 90;

    return (
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, #FBFFF7 0%, #F7FDF0 50%, #F4FCEB 100%)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: x1 - 260,
            top: y1 - 260,
            width: 520,
            height: 520,
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(164,238,68,0.42) 0%, rgba(164,238,68,0.14) 48%, rgba(255,255,255,0) 74%)',
            filter: 'blur(36px)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: x2 - 280,
            top: y2 - 280,
            width: 560,
            height: 560,
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(176,244,82,0.38) 0%, rgba(176,244,82,0.12) 50%, rgba(255,255,255,0) 76%)',
            filter: 'blur(42px)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: x3 - 220,
            top: y3 - 220,
            width: 440,
            height: 440,
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(190,248,108,0.28) 0%, rgba(255,255,255,0) 70%)',
            filter: 'blur(40px)',
          }}
        />
      </AbsoluteFill>
    );
  }

  // Dark forest glow
  const dx1 = 520 + Math.sin(t * 0.7) * 90;
  const dy1 = 260 + Math.cos(t * 0.6) * 80;
  const dx2 = 200 + Math.cos(t * 0.8) * 85;
  const dy2 = 940 + Math.sin(t * 0.7) * 90;
  const dx3 = 360 + Math.sin(t * 0.5 + 1.4) * 70;
  const dy3 = 620 + Math.cos(t * 0.4 + 2.1) * 70;

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 45%, #0D351B 0%, ${COLORS.darkBg} 60%, ${COLORS.darkBgDeep} 100%)`,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: dx1 - 300,
          top: dy1 - 300,
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${COLORS.darkGlow1} 0%, rgba(16,64,28,0.15) 52%, rgba(0,0,0,0) 75%)`,
          filter: 'blur(48px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: dx2 - 280,
          top: dy2 - 280,
          width: 560,
          height: 560,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${COLORS.darkGlow2} 0%, rgba(20,82,36,0.16) 50%, rgba(0,0,0,0) 76%)`,
          filter: 'blur(52px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: dx3 - 260,
          top: dy3 - 260,
          width: 520,
          height: 520,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${COLORS.darkGlow3} 0%, rgba(0,0,0,0) 72%)`,
          filter: 'blur(56px)',
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Glowing lime ribbon stroke that orbits around kinetic typography in Scene 1 & 2
 */
export const NeonRibbon: React.FC<{
  phaseOffset?: number;
  cx?: number;
  cy?: number;
  rx?: number;
  ry?: number;
  color?: string;
}> = ({
  phaseOffset = 0,
  cx = 360,
  cy = 620,
  rx = 155,
  ry = 95,
  color = COLORS.limeBright,
}) => {
  const frame = useCurrentFrame();
  const baseAngle = frame * 0.075 + phaseOffset;
  const pts: string[] = [];
  const steps = 16;

  for (let i = 0; i <= steps; i++) {
    const a = baseAngle - i * 0.055;
    const x = cx + Math.cos(a) * rx + Math.sin(a * 2.1) * 18;
    const y = cy + Math.sin(a * 1.15) * ry - Math.cos(a * 1.7) * 22;
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }

  return (
    <svg
      width={720}
      height={1280}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'visible',
      }}
    >
      <defs>
        <filter id="limeGlow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path
        d={pts.join(' ')}
        fill="none"
        stroke={color}
        strokeWidth={11}
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#limeGlow)"
        opacity={0.95}
      />
    </svg>
  );
};
