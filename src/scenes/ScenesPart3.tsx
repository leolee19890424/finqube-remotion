import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {AmbientBg} from '../components/AmbientBg';
import {DashboardUI} from '../components/DashboardUI';
import {
  CursorIcon,
  ExpensesMiniCard,
  FinqubeLogo,
  InvoiceCard,
  TopIncomeCard,
  TransactionsCard,
} from '../components/ProductCards';
import {COLORS, FONT_FAMILY} from '../theme';

/**
 * Scene 9: 29.00s - 32.00s (180 frames)
 * Floating emoji pattern +
 * 0..96: "Completely / FREE!! / to Start"
 * 96..180: "Until You / Wanna / Upgrade"
 */
export const FreeUpgradeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const isFirst = frame < 96;

  const a1 = spring({frame, fps, config: {damping: 14, stiffness: 170}});
  const a2 = spring({frame: Math.max(0, frame - 12), fps, config: {damping: 14, stiffness: 170}});
  const a3 = spring({frame: Math.max(0, frame - 26), fps, config: {damping: 14, stiffness: 170}});

  const b1 = spring({frame: Math.max(0, frame - 96), fps, config: {damping: 14, stiffness: 170}});
  const b2 = spring({frame: Math.max(0, frame - 108), fps, config: {damping: 14, stiffness: 170}});
  const b3 = spring({frame: Math.max(0, frame - 120), fps, config: {damping: 14, stiffness: 170}});

  const emojis = ['😎', '🔥', '🤑', '😊'];
  const grid: Array<{x: number; y: number; char: string; idx: number}> = [];
  for (let row = 0; row < 6; row++) {
    for (let col = 0; col < 4; col++) {
      const idx = row * 4 + col;
      // Leave center area clear for typography
      const x = 60 + col * 195 + (row % 2 === 1 ? 55 : 0);
      const y = 70 + row * 225;
      const inCenter = x > 180 && x < 540 && y > 430 && y < 840;
      if (!inCenter) {
        grid.push({x, y, char: emojis[idx % emojis.length], idx});
      }
    }
  }

  return (
    <AbsoluteFill style={{fontFamily: FONT_FAMILY}}>
      <AmbientBg mode="light" seed={9} />

      {/* Drifting Emoji Field */}
      {grid.map((e) => {
        const dx = Math.sin(frame * 0.04 + e.idx) * 10;
        const dy = Math.cos(frame * 0.035 + e.idx * 0.7) * 14 - frame * 0.18;
        const rot = Math.sin(frame * 0.05 + e.idx) * 10;
        return (
          <div
            key={e.idx}
            style={{
              position: 'absolute',
              left: e.x + dx,
              top: ((e.y + dy + 1400) % 1400) - 60,
              fontSize: 38,
              transform: `rotate(${rot}deg)`,
              opacity: 0.9,
              userSelect: 'none',
            }}
          >
            {e.char}
          </div>
        );
      })}

      {/* Center Kinetic Copy */}
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
        {isFirst ? (
          <div
            style={{
              textAlign: 'center',
              fontSize: 58,
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: -1.8,
              color: COLORS.lightInk,
            }}
          >
            <div
              style={{
                opacity: a1,
                transform: `translateY(${(1 - a1) * 26}px)`,
              }}
            >
              Completely
            </div>
            <div
              style={{
                fontSize: 68,
                opacity: a2,
                transform: `scale(${0.85 + a2 * 0.15})`,
              }}
            >
              FREE!!
            </div>
            <div
              style={{
                opacity: a3,
                transform: `translateY(${(1 - a3) * 26}px)`,
              }}
            >
              to Start
            </div>
          </div>
        ) : (
          <div
            style={{
              textAlign: 'center',
              fontSize: 56,
              fontWeight: 800,
              lineHeight: 1.16,
              letterSpacing: -1.6,
              color: COLORS.lightInk,
            }}
          >
            <div
              style={{
                opacity: b1,
                transform: `translateY(${(1 - b1) * 26}px)`,
              }}
            >
              Until You
            </div>
            <div
              style={{
                opacity: b2,
                transform: `translateY(${(1 - b2) * 26}px)`,
              }}
            >
              Wanna
            </div>
            <div
              style={{
                opacity: b3,
                transform: `scale(${0.86 + b3 * 0.14})`,
              }}
            >
              Upgrade
            </div>
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * Scene 10: 32.00s - 36.50s (270 frames)
 * 0..66: "That too at"
 * 66..162: "no monthly Subscription"
 * 162..270: White Pricing Card "$14.90 / One Time Payment / Get Premium"
 */
export const PricingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const p1 = spring({frame, fps, config: {damping: 15, stiffness: 160}});
  const wNo = spring({frame: Math.max(0, frame - 66), fps, config: {damping: 14, stiffness: 170}});
  const wMo = spring({frame: Math.max(0, frame - 80), fps, config: {damping: 14, stiffness: 170}});
  const wSub = spring({frame: Math.max(0, frame - 96), fps, config: {damping: 14, stiffness: 170}});
  const cardSpring = spring({
    frame: Math.max(0, frame - 162),
    fps,
    config: {damping: 14, stiffness: 140},
  });

  const cursorX = interpolate(frame, [0, 162, 240], [500, 520, 445]);
  const cursorY = interpolate(frame, [0, 162, 240], [950, 960, 825]);

  return (
    <AbsoluteFill style={{fontFamily: FONT_FAMILY, perspective: 1200}}>
      <AmbientBg mode="dark" seed={10} />

      {/* Surrounding subtle floating UI cards */}
      <div
        style={{
          position: 'absolute',
          left: 115,
          top: 135 + Math.sin(frame * 0.04) * 8,
          transform: 'scale(0.54) rotate(-5deg)',
          opacity: 0.85,
        }}
      >
        <ExpensesMiniCard />
      </div>
      <div
        style={{
          position: 'absolute',
          right: -135,
          top: 105 + Math.cos(frame * 0.04) * 8,
          transform: 'scale(0.45) rotate(6deg)',
          opacity: 0.85,
        }}
      >
        <TopIncomeCard />
      </div>
      <div
        style={{
          position: 'absolute',
          left: -135,
          bottom: 240 + Math.cos(frame * 0.045) * 8,
          transform: 'scale(0.42) rotate(-6deg)',
          opacity: 0.85,
        }}
      >
        <TransactionsCard />
      </div>
      <div
        style={{
          position: 'absolute',
          right: 10,
          bottom: -55 + Math.sin(frame * 0.045) * 8,
          transform: 'scale(0.55) rotate(-6deg)',
          opacity: 0.88,
        }}
      >
        <InvoiceCard />
      </div>

      {/* Center Content */}
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
        {frame < 66 && (
          <div
            style={{
              fontSize: 54,
              fontWeight: 800,
              letterSpacing: -1.5,
              color: COLORS.lime,
              textShadow: '0 0 28px rgba(182, 245, 75, 0.45)',
              opacity: p1,
              transform: `scale(${0.86 + p1 * 0.14})`,
            }}
          >
            That too at
          </div>
        )}

        {frame >= 66 && frame < 162 && (
          <div
            style={{
              display: 'flex',
              gap: 12,
              fontSize: 44,
              fontWeight: 800,
              letterSpacing: -1.2,
              color: COLORS.lime,
              textShadow: '0 0 28px rgba(182, 245, 75, 0.45)',
            }}
          >
            <span style={{opacity: wNo, transform: `translateY(${(1 - wNo) * 24}px)`}}>
              no
            </span>
            <span style={{opacity: wMo, transform: `translateY(${(1 - wMo) * 24}px)`}}>
              monthly
            </span>
            <span style={{opacity: wSub, transform: `translateY(${(1 - wSub) * 24}px)`}}>
              Subscription
            </span>
          </div>
        )}

        {frame >= 162 && (
          <div
            style={{
              width: 440,
              backgroundColor: '#FFFFFF',
              borderRadius: 24,
              padding: '44px 36px 40px',
              boxShadow: '0 30px 70px rgba(0, 0, 0, 0.48)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              opacity: cardSpring,
              transform: `scale(${0.75 + cardSpring * 0.25}) rotateY(${(1 - cardSpring) * 45}deg)`,
            }}
          >
            <div
              style={{
                fontSize: 20,
                fontWeight: 600,
                color: '#6A786D',
                marginBottom: 14,
              }}
            >
              Introductory Price
            </div>
            <div
              style={{
                fontSize: 78,
                fontWeight: 800,
                letterSpacing: -3,
                color: '#A1E92E',
                lineHeight: 1.05,
                marginBottom: 14,
              }}
            >
              $14.90
            </div>
            <div
              style={{
                fontSize: 21,
                fontWeight: 700,
                color: '#141D15',
                marginBottom: 34,
              }}
            >
              One Time Payment
            </div>
            <div
              style={{
                width: '82%',
                backgroundColor: COLORS.forestBtn,
                color: COLORS.forestBtnText,
                fontSize: 20,
                fontWeight: 700,
                padding: '16px 0',
                borderRadius: 12,
                boxShadow: '0 10px 24px rgba(14, 59, 34, 0.3)',
              }}
            >
              Get Premium
            </div>
          </div>
        )}
      </AbsoluteFill>

      {/* Outline Cursor */}
      <CursorIcon
        variant="outline"
        style={{
          position: 'absolute',
          left: cursorX,
          top: cursorY,
        }}
      />
    </AbsoluteFill>
  );
};

/**
 * Scene 11: 36.50s - 38.67s (130 frames)
 * Light ambient + surrounding white cards + "∞ / Lifetime / Access"
 */
export const LifetimeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const sp = spring({frame, fps, config: {damping: 14, stiffness: 150}});

  return (
    <AbsoluteFill style={{fontFamily: FONT_FAMILY}}>
      <AmbientBg mode="light" seed={11} />

      {/* Surrounding faint white cards */}
      <div
        style={{
          position: 'absolute',
          left: 115,
          top: 135 + Math.sin(frame * 0.05) * 6,
          transform: 'scale(0.54) rotate(-5deg)',
          opacity: 0.72,
        }}
      >
        <ExpensesMiniCard />
      </div>
      <div
        style={{
          position: 'absolute',
          right: -135,
          top: 105 + Math.cos(frame * 0.05) * 6,
          transform: 'scale(0.45) rotate(6deg)',
          opacity: 0.72,
        }}
      >
        <TopIncomeCard />
      </div>
      <div
        style={{
          position: 'absolute',
          left: -135,
          bottom: 240 + Math.cos(frame * 0.05) * 6,
          transform: 'scale(0.42) rotate(-6deg)',
          opacity: 0.72,
        }}
      >
        <TransactionsCard />
      </div>
      <div
        style={{
          position: 'absolute',
          right: 10,
          bottom: -55 + Math.sin(frame * 0.05) * 6,
          transform: 'scale(0.55) rotate(-6deg)',
          opacity: 0.75,
        }}
      >
        <InvoiceCard />
      </div>

      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
        <div
          style={{
            textAlign: 'center',
            color: COLORS.lightInk,
            opacity: sp,
            transform: `scale(${0.82 + sp * 0.18})`,
          }}
        >
          <div style={{fontSize: 54, fontWeight: 700, lineHeight: 1, marginBottom: 4}}>
            ∞
          </div>
          <div style={{fontSize: 58, fontWeight: 800, letterSpacing: -1.8, lineHeight: 1.1}}>
            Lifetime
          </div>
          <div style={{fontSize: 58, fontWeight: 800, letterSpacing: -1.8, lineHeight: 1.1}}>
            Access
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * Scene 12: 38.67s - 45.37s (402 frames)
 * Clean white Waitlist CTA:
 * Finqube Logo -> "Join the Waitlist" -> Dark Dashboard -> "www.finqube.one" -> "Join Now"
 */
export const WaitlistScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const logoSp = spring({frame, fps, config: {damping: 16, stiffness: 140}});
  const titleSp = spring({frame: Math.max(0, frame - 8), fps, config: {damping: 16, stiffness: 140}});
  const dashSp = spring({frame: Math.max(0, frame - 14), fps, config: {damping: 16, stiffness: 120}});
  const urlSp = spring({frame: Math.max(0, frame - 28), fps, config: {damping: 16, stiffness: 140}});
  const btnSp = spring({frame: Math.max(0, frame - 52), fps, config: {damping: 14, stiffness: 150}});

  const tiltY = Math.sin(frame * 0.025) * 4;
  const floatY = Math.sin(frame * 0.03) * 5;

  return (
    <AbsoluteFill style={{fontFamily: FONT_FAMILY, perspective: 1200}}>
      <AmbientBg mode="waitlist" seed={12} />

      <AbsoluteFill
        style={{
          alignItems: 'center',
          justifyContent: 'flex-start',
          paddingTop: 112,
        }}
      >
        {/* Brand Logo */}
        <div
          style={{
            opacity: logoSp,
            transform: `translateY(${(1 - logoSp) * -16}px)`,
            marginBottom: 155,
          }}
        >
          <FinqubeLogo size={38} />
        </div>

        {/* Headline */}
        <div
          style={{
            fontSize: 48,
            fontWeight: 800,
            letterSpacing: -1.4,
            color: COLORS.lightInk,
            opacity: titleSp,
            transform: `translateY(${(1 - titleSp) * 20}px)`,
            marginBottom: 38,
          }}
        >
          Join the Waitlist
        </div>

        {/* Dark Dashboard */}
        <div
          style={{
            opacity: dashSp,
            transform: `translateY(${floatY + (1 - dashSp) * 40}px) scale(${0.92 + dashSp * 0.08}) rotateY(${tiltY}deg) rotateX(2deg)`,
            marginBottom: 42,
          }}
        >
          <DashboardUI theme="dark" width={616} />
        </div>

        {/* URL */}
        <div
          style={{
            fontSize: 20,
            fontWeight: 500,
            color: '#4B574D',
            letterSpacing: -0.2,
            opacity: urlSp,
            transform: `translateY(${(1 - urlSp) * 14}px)`,
            marginBottom: 22,
          }}
        >
          www.finqube.one
        </div>

        {/* CTA Button */}
        <div
          style={{
            backgroundColor: COLORS.forestBtn,
            color: COLORS.forestBtnText,
            fontSize: 21,
            fontWeight: 700,
            padding: '15px 52px',
            borderRadius: 12,
            boxShadow: '0 14px 32px rgba(14, 59, 34, 0.28)',
            opacity: btnSp,
            transform: `scale(${0.84 + btnSp * 0.16}) translateY(${(1 - btnSp) * 18}px)`,
          }}
        >
          Join Now
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
