import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {SoundTrack} from './components/SoundTrack';
import {
  DarkDashboardScene,
  FunnelScene,
  HookScene,
  PainScene,
} from './scenes/ScenesPart1';
import {
  BestPartScene,
  BuiltForScene,
  FeatureCardsScene,
  SimpleWorkspaceScene,
} from './scenes/ScenesPart2';
import {
  FreeUpgradeScene,
  LifetimeScene,
  PricingScene,
  WaitlistScene,
} from './scenes/ScenesPart3';
import {SCENES} from './theme';

export const FinqubeShowcase: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: '#FAFFF5'}}>
      <SoundTrack />
      <Sequence from={SCENES.hook.from} durationInFrames={SCENES.hook.duration}>
        <HookScene />
      </Sequence>

      <Sequence from={SCENES.pain.from} durationInFrames={SCENES.pain.duration}>
        <PainScene />
      </Sequence>

      <Sequence
        from={SCENES.funnel.from}
        durationInFrames={SCENES.funnel.duration}
      >
        <FunnelScene />
      </Sequence>

      <Sequence
        from={SCENES.darkDash.from}
        durationInFrames={SCENES.darkDash.duration}
      >
        <DarkDashboardScene />
      </Sequence>

      <Sequence
        from={SCENES.builtFor.from}
        durationInFrames={SCENES.builtFor.duration}
      >
        <BuiltForScene />
      </Sequence>

      <Sequence
        from={SCENES.features.from}
        durationInFrames={SCENES.features.duration}
      >
        <FeatureCardsScene />
      </Sequence>

      <Sequence
        from={SCENES.simpleWorkspace.from}
        durationInFrames={SCENES.simpleWorkspace.duration}
      >
        <SimpleWorkspaceScene />
      </Sequence>

      <Sequence
        from={SCENES.bestPart.from}
        durationInFrames={SCENES.bestPart.duration}
      >
        <BestPartScene />
      </Sequence>

      <Sequence
        from={SCENES.freeUpgrade.from}
        durationInFrames={SCENES.freeUpgrade.duration}
      >
        <FreeUpgradeScene />
      </Sequence>

      <Sequence
        from={SCENES.pricing.from}
        durationInFrames={SCENES.pricing.duration}
      >
        <PricingScene />
      </Sequence>

      <Sequence
        from={SCENES.lifetime.from}
        durationInFrames={SCENES.lifetime.duration}
      >
        <LifetimeScene />
      </Sequence>

      <Sequence
        from={SCENES.waitlist.from}
        durationInFrames={SCENES.waitlist.duration}
      >
        <WaitlistScene />
      </Sequence>
    </AbsoluteFill>
  );
};
