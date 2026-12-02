import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {AmbientBg, NeonRibbon} from '../components/AmbientBg';
import {DashboardUI} from '../components/DashboardUI';
import {ClientBubble, CursorIcon, XlsTile} from '../components/ProductCards';
import {COLORS, FONT_FAMILY} from '../theme';

/**
 * Scene 1: 0.00s - 3.50s (210 frames)
 * "Are You a" -> "Freelancer" -> "Creator" with lime highlight strip & orbiting neon ribbon
 */
export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Phase 1: 0..54 ("Are You a")
  // Phase 2: 54..111 ("Freelancer")
  // Phase 3: 111..210 ("Creator")
  const isPhase1 = frame < 54;
  const isPhase2 = frame >= 54 && frame < 111;
  const isPhase3 = frame >= 111;

  const w1 = spring({frame, fps, config: {damping: 14, stiffness: 180}});
  const w2 = spring({
    frame: Math.max(0, frame - 9),
    fps,
    config: {damping: 14, stiffness: 180},
  });
  const w3 = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: {damping: 14, stiffness: 180},
  });

  const p2Spring = spring({
    frame: Math.max(0, frame - 54),
    fps,
    config: {damping: 15, stiffness: 200},
  });
  const p3Spring = spring({
    frame: Math.max(0, frame - 111),
    fps,
    config: {damping: 15, stiffness: 200},
  });

  const highlightWidth = (p: number) => `${Math.round(p * 100)}%`;

  return (
    <AbsoluteFill style={{fontFamily: FONT_FAMILY}}>
      <AmbientBg mode="light" seed={1} />
      <NeonRibbon phaseOffset={0.6} cx={360} cy={620} rx={165} ry={105} />

      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {isPhase1 && (
          <div
            style={{
              display: 'flex',
              gap: 16,
              fontSize: 56,
              fontWeight: 800,
              letterSpacing: -1.6,
              color: COLORS.lightInk,
            }}
          >
            <span
              style={{
                opacity: w1,
                transform: `translateY(${(1 - w1) * 28}px) rotate(${(1 - w1) * -6}deg)`,
              }}
            >
              Are
            </span>
            <span
              style={{
                opacity: w2,
                transform: `translateY(${(1 - w2) * 32}px) rotate(${(1 - w2) * 5}deg)`,
              }}
            >
              You
            </span>
            <span
              style={{
                opacity: w3,
                transform: `translateY(${(1 - w3) * 26}px)`,
              }}
            >
              a
            </span>
          </div>
        )}

        {isPhase2 && (
          <div
            style={{
              position: 'relative',
              padding: '8px 34px',
              transform: `scale(${0.86 + p2Spring * 0.14})`,
              opacity: p2Spring,
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: '14%',
                bottom: '12%',
                width: highlightWidth(p2Spring),
                backgroundColor: COLORS.highlightStrip,
                borderRadius: 8,
              }}
            />
            <div
              style={{
                position: 'relative',
                fontSize: 64,
                fontWeight: 800,
                letterSpacing: -2,
                color: COLORS.lightInk,
              }}
            >
              Freelancer
            </div>
          </div>
        )}

        {isPhase3 && (
          <div
            style={{
              position: 'relative',
              padding: '8px 46px',
              transform: `scale(${0.86 + p3Spring * 0.14})`,
              opacity: p3Spring,
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: '14%',
                bottom: '12%',
                width: highlightWidth(p3Spring),
                backgroundColor: COLORS.highlightStrip,
                borderRadius: 8,
              }}
            />
            <div
              style={{
                position: 'relative',
                fontSize: 64,
                fontWeight: 800,
                letterSpacing: -2,
                color: COLORS.lightInk,
              }}
            >
              Creator
            </div>
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * Scene 2: 3.50s - 8.00s (270 frames)
 * "Still Managing" -> "Finances" -> "through" -> Falling XLS tiles & stacked Client bubbles
 */
export const PainScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // 0..64: "Still Managing"
  // 64..102: "Finances"
  // 102..135: "through"
  // 135..270: XLS rain + Client bubbles
  const s1 = spring({frame, fps, config: {damping: 14, stiffness: 190}});
  const s1b = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: {damping: 14, stiffness: 190},
  });
  const s2 = spring({
    frame: Math.max(0, frame - 64),
    fps,
    config: {damping: 15, stiffness: 190},
  });
  const s3 = spring({
    frame: Math.max(0, frame - 102),
    fps,
    config: {damping: 15, stiffness: 190},
  });

  const rainFrame = frame - 135;

  const xlsDrops = [
    {x: 110, delay: 0, speed: 9.2, size: 78, rot: -16, spin: 0.9},
    {x: 510, delay: 6, speed: 8.6, size: 86, rot: 12, spin: -0.7},
    {x: 290, delay: 14, speed: 10.2, size: 92, rot: -8, spin: 0.6},
    {x: 600, delay: 20, speed: 9.8, size: 68, rot: 22, spin: -1.1},
    {x: 180, delay: 28, speed: 8.8, size: 74, rot: 15, spin: 0.8},
    {x: 420, delay: 36, speed: 9.5, size: 88, rot: -14, spin: -0.6},
    {x: 560, delay: 46, speed: 8.9, size: 72, rot: 10, spin: 0.7},
    {x: 240, delay: 54, speed: 9.4, size: 80, rot: -20, spin: 1.0},
    {x: 470, delay: 62, speed: 8.7, size: 96, rot: 8, spin: -0.5},
    {x: 90, delay: 72, speed: 9.1, size: 70, rot: -12, spin: 0.8},
    {x: 620, delay: 80, speed: 9.6, size: 74, rot: 18, spin: -0.9},
  ];

  const bubbles = [
    {y: 1100, x: 140, rot: 2.5, delay: 20, width: 340},
    {y: 990, x: 95, rot: -1.8, delay: 38, width: 390},
    {y: 885, x: 120, rot: 3.2, delay: 54, width: 420},
    {y: 775, x: 60, rot: -2.4, delay: 70, width: 430},
  ];

  return (
    <AbsoluteFill style={{fontFamily: FONT_FAMILY}}>
      <AmbientBg mode="dark" seed={2} />

      {frame < 135 && (
        <NeonRibbon
          phaseOffset={2.1}
          cx={360}
          cy={600}
          rx={145}
          ry={88}
          color={COLORS.limeBright}
        />
      )}

      {/* Kinetic copy */}
      {frame < 64 && (
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
          <div
            style={{
              display: 'flex',
              gap: 16,
              fontSize: 54,
              fontWeight: 800,
              letterSpacing: -1.5,
              color: '#FFFFFF',
            }}
          >
            <span
              style={{
                opacity: s1,
                transform: `translateY(${(1 - s1) * 28}px) rotate(${(1 - s1) * -8}deg)`,
              }}
            >
              Still
            </span>
            <span
              style={{
                opacity: s1b,
                transform: `translateY(${(1 - s1b) * 28}px)`,
              }}
            >
              Managing
            </span>
          </div>
        </AbsoluteFill>
      )}

      {frame >= 64 && frame < 102 && (
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
          <div
            style={{
              fontSize: 56,
              fontWeight: 800,
              letterSpacing: -1.6,
              color: '#FFFFFF',
              opacity: s2,
              transform: `scale(${0.86 + s2 * 0.14}) translateY(${(1 - s2) * 24}px)`,
            }}
          >
            Finances
          </div>
        </AbsoluteFill>
      )}

      {frame >= 102 && frame < 135 && (
        <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
          <div
            style={{
              fontSize: 56,
              fontWeight: 800,
              letterSpacing: -1.6,
              color: '#FFFFFF',
              opacity: s3,
              transform: `scale(${0.86 + s3 * 0.14}) translateY(${(1 - s3) * 22}px)`,
            }}
          >
            through
          </div>
        </AbsoluteFill>
      )}

      {/* Falling XLS tiles & Client message bubbles */}
      {rainFrame >= 0 && (
        <AbsoluteFill>
          {xlsDrops.map((d, idx) => {
            const lf = rainFrame - d.delay;
            if (lf < 0) return null;
            const y = -120 + lf * d.speed;
            const rot = d.rot + lf * d.spin;
            return (
              <div
                key={idx}
                style={{
                  position: 'absolute',
                  left: d.x,
                  top: y,
                  transform: `translate(-50%, -50%) rotate(${rot}deg)`,
                }}
              >
                <XlsTile size={d.size} />
              </div>
            );
          })}

          {bubbles.map((b, idx) => {
            const bf = rainFrame - b.delay;
            if (bf < 0) return null;
            const pop = spring({
              frame: bf,
              fps,
              config: {damping: 13, stiffness: 170},
            });
            return (
              <div
                key={idx}
                style={{
                  position: 'absolute',
                  left: b.x,
                  top: b.y - (1 - pop) * 70,
                  opacity: pop,
                  transform: `rotate(${b.rot}deg) scale(${0.88 + pop * 0.12})`,
                }}
              >
                <ClientBubble width={b.width} />
              </div>
            );
          })}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/**
 * Scene 3: 8.00s - 12.00s (240 frames)
 * Giant translucent funnel silhouette + glowing lime pool with bouncing XLS cards +
 * "Payments" -> "Expenses" -> "Where is my"
 */
export const FunnelScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const p1 = spring({frame, fps, config: {damping: 14, stiffness: 180}});
  const p2 = spring({
    frame: Math.max(0, frame - 96),
    fps,
    config: {damping: 14, stiffness: 180},
  });
  const p3a = spring({
    frame: Math.max(0, frame - 168),
    fps,
    config: {damping: 14, stiffness: 180},
  });
  const p3b = spring({
    frame: Math.max(0, frame - 178),
    fps,
    config: {damping: 14, stiffness: 180},
  });
  const p3c = spring({
    frame: Math.max(0, frame - 188),
    fps,
    config: {damping: 14, stiffness: 180},
  });

  const poolTiles = [
    {x: 110, y: 1015, rot: -18, amp: 14, spd: 0.08, size: 68},
    {x: 205, y: 1065, rot: 28, amp: 16, spd: 0.07, size: 72},
    {x: 315, y: 1110, rot: -32, amp: 12, spd: 0.09, size: 70},
    {x: 420, y: 1085, rot: 18, amp: 15, spd: 0.06, size: 68},
    {x: 520, y: 1140, rot: -22, amp: 13, spd: 0.085, size: 72},
    {x: 615, y: 1045, rot: 14, amp: 17, spd: 0.075, size: 64},
    {x: 255, y: 1165, rot: 40, amp: 11, spd: 0.095, size: 66},
    {x: 470, y: 1185, rot: -12, amp: 14, spd: 0.07, size: 66},
  ];

  const cursorX = interpolate(frame, [0, 120, 240], [210, 410, 355]);
  const cursorY = interpolate(frame, [0, 120, 240], [1110, 1080, 1125]);

  return (
    <AbsoluteFill style={{fontFamily: FONT_FAMILY}}>
      <AmbientBg mode="dark" seed={3} />

      {/* Translucent Funnel Silhouette */}
      <svg
        width={720}
        height={1280}
        viewBox="0 0 720 1280"
        style={{position: 'absolute', inset: 0}}
      >
        <defs>
          <linearGradient id="funnelGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(130, 195, 115, 0.24)" />
            <stop offset="65%" stopColor="rgba(95, 165, 95, 0.14)" />
            <stop offset="100%" stopColor="rgba(182, 245, 75, 0.08)" />
          </linearGradient>
        </defs>
        <path
          d="M 10 0 L 710 0 L 450 320 L 450 930 L 270 930 L 270 320 Z"
          fill="url(#funnelGrad)"
        />
      </svg>

      {/* Glowing Lime Pool at bottom */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: -140,
          width: 860,
          height: 440,
          transform: 'translateX(-50%)',
          borderRadius: '50%',
          background:
            'radial-gradient(ellipse at center, rgba(202,255,96,0.92) 0%, rgba(164,240,68,0.55) 45%, rgba(60,160,55,0.0) 75%)',
          filter: 'blur(26px)',
        }}
      />

      {/* Bouncing XLS tiles in the pool */}
      {poolTiles.map((t, i) => {
        const dy = Math.sin(frame * t.spd + i * 1.4) * t.amp;
        const dr = Math.cos(frame * t.spd * 0.8 + i) * 6;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: t.x,
              top: t.y + dy,
              transform: `translate(-50%, -50%) rotate(${t.rot + dr}deg)`,
            }}
          >
            <XlsTile size={t.size} />
          </div>
        );
      })}

      {/* Cursor over pool */}
      <CursorIcon
        variant="dark"
        style={{
          position: 'absolute',
          left: cursorX,
          top: cursorY,
        }}
      />

      {/* Tilted white headline */}
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          paddingBottom: 150,
        }}
      >
        {frame < 96 && (
          <div
            style={{
              fontSize: 60,
              fontWeight: 800,
              letterSpacing: -1.5,
              color: '#FFFFFF',
              opacity: p1,
              transform: `rotate(-5deg) scale(${0.86 + p1 * 0.14}) translateY(${(1 - p1) * 30}px)`,
            }}
          >
            Payments
          </div>
        )}

        {frame >= 96 && frame < 168 && (
          <div
            style={{
              fontSize: 60,
              fontWeight: 800,
              letterSpacing: -1.5,
              color: '#FFFFFF',
              opacity: p2,
              transform: `rotate(-5deg) scale(${0.86 + p2 * 0.14}) translateY(${(1 - p2) * 30}px)`,
            }}
          >
            Expenses
          </div>
        )}

        {frame >= 168 && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 6,
              color: '#FFFFFF',
              fontWeight: 800,
              transform: 'rotate(-4deg)',
            }}
          >
            <div style={{display: 'flex', gap: 14, fontSize: 44}}>
              <span
                style={{
                  opacity: p3a,
                  transform: `translateY(${(1 - p3a) * 20}px)`,
                }}
              >
                Where
              </span>
              <span
                style={{
                  opacity: p3b,
                  transform: `translateY(${(1 - p3b) * 20}px)`,
                }}
              >
                is
              </span>
            </div>
            <div
              style={{
                fontSize: 44,
                marginLeft: 120,
                opacity: p3c,
                transform: `translateY(${(1 - p3c) * 20}px)`,
              }}
            >
              my
            </div>
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/**
 * Scene 4: 12.00s - 15.80s (228 frames)
 * Dark Finqube Dashboard enters centered, then pans left revealing "AI Powered / Finance / Manager"
 */
export const DarkDashboardScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const enter = spring({frame, fps, config: {damping: 15, stiffness: 120}});
  const slideProgress = spring({
    frame: Math.max(0, frame - 110),
    fps,
    config: {damping: 18, stiffness: 110},
  });

  const dashX = interpolate(slideProgress, [0, 1], [0, -210]);
  const rotY = interpolate(slideProgress, [0, 1], [-4, 6]);
  const textOpacity = interpolate(slideProgress, [0.15, 0.7], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const textX = interpolate(slideProgress, [0, 1], [60, 0]);

  return (
    <AbsoluteFill style={{fontFamily: FONT_FAMILY}}>
      <AmbientBg mode="light" seed={4} />

      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          perspective: 1200,
        }}
      >
        {/* Right-side text revealed as dashboard slides left */}
        <div
          style={{
            position: 'absolute',
            right: 26,
            top: '50%',
            transform: `translateY(-50%) translateX(${textX}px)`,
            opacity: textOpacity,
            fontSize: 36,
            fontWeight: 800,
            lineHeight: 1.18,
            letterSpacing: -1,
            color: COLORS.lightInk,
            textAlign: 'left',
          }}
        >
          <div>AI Powered</div>
          <div>Finance</div>
          <div>Manager</div>
        </div>

        {/* Dark Dashboard */}
        <div
          style={{
            transform: `translateX(${dashX}px) translateY(${(1 - enter) * 60}px) scale(${0.88 + enter * 0.12}) rotateY(${rotY}deg) rotateX(2deg)`,
            opacity: enter,
          }}
        >
          <DashboardUI theme="dark" width={620} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
