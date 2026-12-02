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
  ExpensesMiniCard,
  InvoiceCard,
  TopIncomeCard,
  TransactionsCard,
} from '../components/ProductCards';
import {COLORS, FONT_FAMILY} from '../theme';

/**
 * Scene 5: 15.80s - 19.00s (192 frames)
 * "Built For" with orbiting luminous persona badges
 */
export const BuiltForScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const titleSpring = spring({frame, fps, config: {damping: 15, stiffness: 160}});

  const personas = [
    {label: 'Creator', angle: 168, r: 270, delay: 8, size: 54},
    {label: 'Freelancer', angle: 215, r: 230, delay: 14, size: 46},
    {label: 'Consultant', angle: 34, r: 295, delay: 18, size: 66},
    {label: 'Designer', angle: 300, r: 250, delay: 24, size: 52},
    {label: 'Developer', angle: 10, r: 175, delay: 28, size: 44},
    {label: 'Agency', angle: 118, r: 210, delay: 32, size: 48},
    {label: 'Coach', angle: 78, r: 255, delay: 36, size: 50},
    {label: 'Founder', angle: 255, r: 225, delay: 42, size: 46},
    {label: 'Writer', angle: 145, r: 190, delay: 48, size: 40},
  ];

  return (
    <AbsoluteFill style={{fontFamily: FONT_FAMILY}}>
      <AmbientBg mode="dark" seed={5} />

      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
        {/* Orbiting persona nodes */}
        {personas.map((p, idx) => {
          const sp = spring({
            frame: Math.max(0, frame - p.delay),
            fps,
            config: {damping: 14, stiffness: 120},
          });
          const rad = ((p.angle + frame * 0.28) * Math.PI) / 180;
          const x = Math.cos(rad) * p.r * (0.45 + sp * 0.55);
          const y = Math.sin(rad) * (p.r * 1.08) * (0.45 + sp * 0.55);

          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                transform: `translate(${x}px, ${y}px) scale(${sp})`,
                opacity: sp,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <div
                style={{
                  width: p.size,
                  height: p.size,
                  borderRadius: '50%',
                  background:
                    'radial-gradient(circle at 38% 35%, #FFFFFF 0%, #E7FFC4 35%, #9AE635 72%, #52A823 100%)',
                  border: '3px solid rgba(255,255,255,0.88)',
                  boxShadow:
                    '0 0 24px rgba(182,245,75,0.48), 0 10px 22px rgba(0,0,0,0.35)',
                }}
              />
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: 'rgba(232,250,224,0.85)',
                  letterSpacing: 0.2,
                }}
              >
                {p.label}
              </div>
            </div>
          );
        })}

        {/* Center Title */}
        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            letterSpacing: -2,
            color: COLORS.lime,
            textShadow: '0 0 36px rgba(182, 245, 75, 0.55)',
            transform: `scale(${0.82 + titleSpring * 0.18})`,
            opacity: titleSpring,
          }}
        >
          Built For
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * Scene 6: 19.00s - 25.00s (360 frames)
 * 3D floating showcase:
 * 0..100: "Track Income" + TopIncomeCard focus
 * 100..175: "Manage Invoices" + InvoiceCard focus
 * 175..245: TransactionsCard focus
 * 245..360: Pull back -> "Understand / Business" surrounded by all cards
 */
export const FeatureCardsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const phase1 = frame < 100;
  const phase2 = frame >= 100 && frame < 175;
  const phase3 = frame >= 175 && frame < 245;
  const phase4 = frame >= 245;

  const s1 = spring({frame, fps, config: {damping: 15, stiffness: 140}});
  const s2 = spring({
    frame: Math.max(0, frame - 100),
    fps,
    config: {damping: 15, stiffness: 140},
  });
  const s3 = spring({
    frame: Math.max(0, frame - 175),
    fps,
    config: {damping: 15, stiffness: 140},
  });
  const s4 = spring({
    frame: Math.max(0, frame - 245),
    fps,
    config: {damping: 14, stiffness: 120},
  });

  const floatY = Math.sin(frame * 0.06) * 8;

  return (
    <AbsoluteFill style={{fontFamily: FONT_FAMILY, perspective: 1200}}>
      <AmbientBg mode="dark" seed={6} />

      {/* Phase 1: Track Income */}
      {phase1 && (
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
          <div
            style={{
              position: 'absolute',
              top: 325,
              fontSize: 52,
              fontWeight: 800,
              letterSpacing: -1.4,
              color: COLORS.lime,
              textShadow: '0 0 28px rgba(182, 245, 75, 0.5)',
              opacity: s1,
              transform: `translateY(${(1 - s1) * 26}px)`,
            }}
          >
            Track Income
          </div>
          <div
            style={{
              transform: `translateY(${40 + floatY + (1 - s1) * 90}px) scale(${0.86 + s1 * 0.3}) rotateY(${interpolate(frame, [0, 100], [-10, 6])}deg) rotateX(4deg)`,
              opacity: s1,
            }}
          >
            <TopIncomeCard />
          </div>
          {/* Peek of Invoice card at bottom right */}
          <div
            style={{
              position: 'absolute',
              right: -190,
              bottom: -140,
              transform: 'scale(0.55) rotate(-8deg)',
              opacity: 0.72,
            }}
          >
            <InvoiceCard />
          </div>
        </AbsoluteFill>
      )}

      {/* Phase 2: Manage Invoices */}
      {phase2 && (
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
          <div
            style={{
              position: 'absolute',
              top: 255,
              fontSize: 48,
              fontWeight: 800,
              letterSpacing: -1.4,
              color: COLORS.lime,
              textShadow: '0 0 28px rgba(182, 245, 75, 0.5)',
              opacity: s2,
              transform: `translateY(${(1 - s2) * 24}px)`,
            }}
          >
            Manage Invoices
          </div>
          <div
            style={{
              transform: `translateY(${30 + floatY + (1 - s2) * 80}px) scale(${0.88 + s2 * 0.3}) rotateY(${interpolate(frame, [100, 175], [10, -8])}deg) rotateX(3deg)`,
              opacity: s2,
            }}
          >
            <InvoiceCard />
          </div>
        </AbsoluteFill>
      )}

      {/* Phase 3: Recent Transactions */}
      {phase3 && (
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
          <div
            style={{
              position: 'absolute',
              top: -40,
              transform: 'scale(0.45) rotate(4deg)',
              opacity: 0.68,
            }}
          >
            <ExpensesMiniCard />
          </div>
          <div
            style={{
              transform: `translateY(${floatY + (1 - s3) * 80}px) scale(${0.88 + s3 * 0.28}) rotateY(${interpolate(frame, [175, 245], [-12, 8])}deg) rotateX(3deg)`,
              opacity: s3,
            }}
          >
            <TransactionsCard />
          </div>
        </AbsoluteFill>
      )}

      {/* Phase 4: Pull-back constellation + "Understand / Business" */}
      {phase4 && (
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
          {/* Top-left Expenses Donut */}
          <div
            style={{
              position: 'absolute',
              left: 34,
              top: 250 + Math.sin(frame * 0.05) * 10,
              transform: `scale(${0.75 + s4 * 0.22}) rotate(-6deg)`,
              opacity: s4,
            }}
          >
            <ExpensesMiniCard />
          </div>

          {/* Top-right Top Income */}
          <div
            style={{
              position: 'absolute',
              right: -70,
              top: 210 + Math.cos(frame * 0.05) * 10,
              transform: `scale(${0.54 * s4}) rotate(5deg)`,
              opacity: s4,
            }}
          >
            <TopIncomeCard />
          </div>

          {/* Bottom-left Transactions */}
          <div
            style={{
              position: 'absolute',
              left: -120,
              bottom: 240 + Math.cos(frame * 0.045) * 10,
              transform: `scale(${0.52 * s4}) rotate(-5deg)`,
              opacity: s4,
            }}
          >
            <TransactionsCard />
          </div>

          {/* Bottom-right Invoice */}
          <div
            style={{
              position: 'absolute',
              right: -30,
              bottom: 185 + Math.sin(frame * 0.045) * 10,
              transform: `scale(${0.58 * s4}) rotate(4deg)`,
              opacity: s4,
            }}
          >
            <InvoiceCard />
          </div>

          {/* Center Copy */}
          <div
            style={{
              textAlign: 'center',
              fontSize: 54,
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: -1.6,
              color: COLORS.lime,
              textShadow: '0 0 32px rgba(182, 245, 75, 0.55)',
              transform: `scale(${0.8 + s4 * 0.2})`,
              opacity: s4,
            }}
          >
            <div>Understand</div>
            <div>Business</div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/**
 * Scene 7: 25.00s - 27.50s (150 frames)
 * "Simple" + Light Theme Dashboard + "Workspace" with floating background cards
 */
export const SimpleWorkspaceScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const dashSpring = spring({frame, fps, config: {damping: 15, stiffness: 130}});
  const topWord = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: {damping: 15, stiffness: 160},
  });
  const botWord = spring({
    frame: Math.max(0, frame - 34),
    fps,
    config: {damping: 15, stiffness: 160},
  });

  const floatY = Math.sin(frame * 0.06) * 6;

  return (
    <AbsoluteFill style={{fontFamily: FONT_FAMILY, perspective: 1200}}>
      <AmbientBg mode="dark" seed={7} />

      {/* Background floating mini cards */}
      <div
        style={{
          position: 'absolute',
          left: 60,
          top: 155,
          transform: 'scale(0.55) rotate(-8deg)',
          opacity: 0.78,
        }}
      >
        <ExpensesMiniCard />
      </div>
      <div
        style={{
          position: 'absolute',
          right: -95,
          top: 110,
          transform: 'scale(0.45) rotate(6deg)',
          opacity: 0.78,
        }}
      >
        <TopIncomeCard />
      </div>
      <div
        style={{
          position: 'absolute',
          left: -90,
          bottom: 150,
          transform: 'scale(0.42) rotate(-7deg)',
          opacity: 0.75,
        }}
      >
        <TransactionsCard />
      </div>
      <div
        style={{
          position: 'absolute',
          right: -40,
          bottom: 50,
          transform: 'scale(0.5) rotate(8deg)',
          opacity: 0.8,
        }}
      >
        <InvoiceCard />
      </div>

      {/* Main Content */}
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          gap: 36,
        }}
      >
        <div
          style={{
            fontSize: 54,
            fontWeight: 800,
            letterSpacing: -1.5,
            color: '#FFFFFF',
            opacity: topWord,
            transform: `translateY(${(1 - topWord) * 28}px)`,
          }}
        >
          Simple
        </div>

        <div
          style={{
            transform: `translateY(${floatY + (1 - dashSpring) * 70}px) scale(${0.86 + dashSpring * 0.14}) rotateY(${interpolate(frame, [0, 150], [-4, 4])}deg)`,
            opacity: dashSpring,
          }}
        >
          <DashboardUI theme="light" width={610} />
        </div>

        <div
          style={{
            fontSize: 54,
            fontWeight: 800,
            letterSpacing: -1.5,
            color: '#FFFFFF',
            opacity: botWord,
            transform: `translateY(${(1 - botWord) * 28}px)`,
          }}
        >
          Workspace
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * Scene 8: 27.50s - 29.00s (90 frames)
 * Light ambient + Dark Dashboard + floating lime feature pills + "The Best Part?"
 */
export const BestPartScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const dashSpring = spring({frame, fps, config: {damping: 15, stiffness: 150}});
  const w1 = spring({frame: Math.max(0, frame - 6), fps, config: {damping: 14, stiffness: 180}});
  const w2 = spring({frame: Math.max(0, frame - 16), fps, config: {damping: 14, stiffness: 180}});
  const w3 = spring({frame: Math.max(0, frame - 26), fps, config: {damping: 14, stiffness: 180}});

  const pills = [
    {text: 'Invoices', left: 55, top: 215, delay: 4},
    {text: 'Transactions', left: 285, top: 265, delay: 8},
    {text: 'Charts', left: 525, top: 320, delay: 12},
    {text: 'Expenses', left: 55, top: 1030, delay: 10},
    {text: 'AI Tools', left: 280, top: 1080, delay: 14},
    {text: 'Dark Mode', left: 515, top: 1135, delay: 18},
  ];

  return (
    <AbsoluteFill style={{fontFamily: FONT_FAMILY}}>
      <AmbientBg mode="light" seed={8} />

      {/* Floating lime feature pills */}
      {pills.map((pill) => {
        const ps = spring({
          frame: Math.max(0, frame - pill.delay),
          fps,
          config: {damping: 14, stiffness: 140},
        });
        return (
          <div
            key={pill.text}
            style={{
              position: 'absolute',
              left: pill.left,
              top: pill.top + Math.sin(frame * 0.08 + pill.delay) * 5,
              padding: '7px 14px',
              borderRadius: 10,
              backgroundColor: 'rgba(182, 245, 75, 0.34)',
              border: '1px solid rgba(156, 230, 46, 0.45)',
              fontSize: 16,
              fontWeight: 700,
              color: '#345814',
              opacity: ps,
              transform: `scale(${0.8 + ps * 0.2})`,
            }}
          >
            {pill.text}
          </div>
        );
      })}

      {/* Dark Dashboard + "The Best Part?" */}
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          gap: 54,
        }}
      >
        <div
          style={{
            transform: `scale(${0.88 + dashSpring * 0.12}) translateY(${(1 - dashSpring) * 30}px)`,
            opacity: dashSpring,
          }}
        >
          <DashboardUI theme="dark" width={580} />
        </div>

        <div
          style={{
            display: 'flex',
            gap: 14,
            fontSize: 54,
            fontWeight: 800,
            letterSpacing: -1.6,
            color: COLORS.lightInk,
          }}
        >
          <span
            style={{
              opacity: w1,
              transform: `translateY(${(1 - w1) * 24}px)`,
            }}
          >
            The
          </span>
          <span
            style={{
              opacity: w2,
              transform: `translateY(${(1 - w2) * 24}px)`,
            }}
          >
            Best
          </span>
          <span
            style={{
              opacity: w3,
              transform: `translateY(${(1 - w3) * 24}px)`,
            }}
          >
            Part?
          </span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
