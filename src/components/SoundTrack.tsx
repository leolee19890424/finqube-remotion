import React from 'react';
import {Audio, interpolate, Sequence, staticFile} from 'remotion';
import {TOTAL_FRAMES} from '../theme';

type SfxKey =
  | 'pop'
  | 'pop-soft'
  | 'swoosh'
  | 'whoosh-light'
  | 'chime'
  | 'click';

interface SfxCue {
  from: number;
  sfx: SfxKey;
  volume?: number;
  playbackRate?: number;
  durationInFrames?: number;
}

const SFX_FILES: Record<SfxKey, string> = {
  pop: 'audio/pop.mp3',
  'pop-soft': 'audio/pop-soft.mp3',
  swoosh: 'audio/swoosh.mp3',
  'whoosh-light': 'audio/whoosh-light.mp3',
  chime: 'audio/chime.mp3',
  click: 'audio/click.mp3',
};

const DEFAULT_DURATION: Record<SfxKey, number> = {
  pop: 18,
  'pop-soft': 30,
  swoosh: 62,
  'whoosh-light': 125,
  chime: 24,
  click: 8,
};

/**
 * Frame-accurate sound design cues synced to all 12 scenes (60fps).
 * All audio files are CC0-licensed from Freesound.
 */
const SFX_CUES: SfxCue[] = [
  // Scene 1: Hook ("Are You a" -> "Freelancer" -> "Creator")
  {from: 0, sfx: 'pop', volume: 0.42, playbackRate: 0.96},
  {from: 9, sfx: 'pop', volume: 0.46, playbackRate: 1.04},
  {from: 18, sfx: 'pop', volume: 0.48, playbackRate: 1.12},
  {from: 54, sfx: 'swoosh', volume: 0.42},
  {from: 56, sfx: 'pop-soft', volume: 0.52},
  {from: 111, sfx: 'pop-soft', volume: 0.55, playbackRate: 1.06},

  // Scene 2: Pain ("Still Managing" -> "Finances" -> "through" -> XLS + Client bubbles)
  {from: 210, sfx: 'whoosh-light', volume: 0.55},
  {from: 212, sfx: 'pop', volume: 0.44},
  {from: 224, sfx: 'pop', volume: 0.48, playbackRate: 1.06},
  {from: 274, sfx: 'pop-soft', volume: 0.52},
  {from: 312, sfx: 'pop-soft', volume: 0.5, playbackRate: 0.95},
  {from: 352, sfx: 'click', volume: 0.35},
  {from: 365, sfx: 'chime', volume: 0.42, playbackRate: 0.96},
  {from: 374, sfx: 'click', volume: 0.32, playbackRate: 1.08},
  {from: 383, sfx: 'chime', volume: 0.44, playbackRate: 1.02},
  {from: 399, sfx: 'chime', volume: 0.46, playbackRate: 1.08},
  {from: 415, sfx: 'chime', volume: 0.48, playbackRate: 1.14},

  // Scene 3: Funnel ("Payments" -> "Expenses" -> "Where is my")
  {from: 480, sfx: 'swoosh', volume: 0.48},
  {from: 482, sfx: 'pop-soft', volume: 0.48},
  {from: 576, sfx: 'pop-soft', volume: 0.5, playbackRate: 1.05},
  {from: 648, sfx: 'pop', volume: 0.42, playbackRate: 0.98},
  {from: 658, sfx: 'pop', volume: 0.44, playbackRate: 1.04},
  {from: 668, sfx: 'pop', volume: 0.46, playbackRate: 1.12},

  // Scene 4: Dark Dashboard + "AI Powered Finance Manager"
  {from: 720, sfx: 'whoosh-light', volume: 0.58},
  {from: 830, sfx: 'swoosh', volume: 0.5},

  // Scene 5: "Built For" persona orbit
  {from: 948, sfx: 'whoosh-light', volume: 0.52},
  {from: 956, sfx: 'pop', volume: 0.34, playbackRate: 1.0},
  {from: 966, sfx: 'pop', volume: 0.34, playbackRate: 1.08},
  {from: 976, sfx: 'pop', volume: 0.34, playbackRate: 1.15},
  {from: 988, sfx: 'pop', volume: 0.32, playbackRate: 1.22},

  // Scene 6: 3D Feature Cards showcase
  {from: 1140, sfx: 'swoosh', volume: 0.5},
  {from: 1144, sfx: 'pop-soft', volume: 0.48},
  {from: 1240, sfx: 'swoosh', volume: 0.5, playbackRate: 1.05},
  {from: 1244, sfx: 'pop-soft', volume: 0.48},
  {from: 1315, sfx: 'swoosh', volume: 0.48, playbackRate: 0.95},
  {from: 1385, sfx: 'whoosh-light', volume: 0.56},
  {from: 1392, sfx: 'chime', volume: 0.44},

  // Scene 7: "Simple" + Light Dashboard + "Workspace"
  {from: 1500, sfx: 'whoosh-light', volume: 0.52},
  {from: 1508, sfx: 'pop', volume: 0.46},
  {from: 1534, sfx: 'pop', volume: 0.5, playbackRate: 1.08},

  // Scene 8: "The Best Part?"
  {from: 1650, sfx: 'swoosh', volume: 0.48},
  {from: 1656, sfx: 'pop', volume: 0.44, playbackRate: 0.98},
  {from: 1666, sfx: 'pop', volume: 0.46, playbackRate: 1.05},
  {from: 1676, sfx: 'pop', volume: 0.5, playbackRate: 1.14},

  // Scene 9: "Completely FREE!! to Start" -> "Until You Wanna Upgrade"
  {from: 1740, sfx: 'pop', volume: 0.44},
  {from: 1752, sfx: 'pop-soft', volume: 0.54},
  {from: 1754, sfx: 'chime', volume: 0.48, playbackRate: 1.08},
  {from: 1766, sfx: 'pop', volume: 0.46, playbackRate: 1.04},
  {from: 1836, sfx: 'pop-soft', volume: 0.46},
  {from: 1848, sfx: 'pop', volume: 0.44, playbackRate: 1.05},
  {from: 1860, sfx: 'pop-soft', volume: 0.5, playbackRate: 1.1},

  // Scene 10: Pricing ("That too at" -> "no monthly Subscription" -> "$14.90")
  {from: 1920, sfx: 'whoosh-light', volume: 0.54},
  {from: 1986, sfx: 'pop', volume: 0.44, playbackRate: 0.96},
  {from: 2000, sfx: 'pop', volume: 0.46, playbackRate: 1.04},
  {from: 2016, sfx: 'pop', volume: 0.5, playbackRate: 1.12},
  {from: 2082, sfx: 'whoosh-light', volume: 0.55},
  {from: 2088, sfx: 'chime', volume: 0.55, playbackRate: 1.05},
  {from: 2155, sfx: 'click', volume: 0.52},

  // Scene 11: "∞ Lifetime Access"
  {from: 2190, sfx: 'swoosh', volume: 0.5},
  {from: 2194, sfx: 'chime', volume: 0.5, playbackRate: 1.12},

  // Scene 12: "Join the Waitlist" + "Join Now" CTA
  {from: 2320, sfx: 'whoosh-light', volume: 0.56},
  {from: 2372, sfx: 'pop-soft', volume: 0.52},
  {from: 2374, sfx: 'chime', volume: 0.56},
];

export const SoundTrack: React.FC = () => {
  return (
    <>
      {/* Upbeat minimal electronic BGM bed with smooth fade-in and fade-out */}
      <Audio
        src={staticFile('audio/bgm-city.mp3')}
        volume={(f) =>
          interpolate(
            f,
            [0, 45, TOTAL_FRAMES - 120, TOTAL_FRAMES],
            [0, 0.22, 0.22, 0],
            {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
          )
        }
      />

      {/* Frame-synced UI & transition SFX */}
      {SFX_CUES.map((cue, idx) => (
        <Sequence
          key={`${cue.sfx}-${cue.from}-${idx}`}
          from={cue.from}
          durationInFrames={cue.durationInFrames ?? DEFAULT_DURATION[cue.sfx]}
        >
          <Audio
            src={staticFile(SFX_FILES[cue.sfx])}
            volume={cue.volume ?? 0.5}
            playbackRate={cue.playbackRate ?? 1}
          />
        </Sequence>
      ))}
    </>
  );
};
