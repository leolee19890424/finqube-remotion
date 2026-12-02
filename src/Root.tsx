import React from 'react';
import {Composition} from 'remotion';
import {FinqubeShowcase} from './FinqubeShowcase';
import {FPS, HEIGHT, TOTAL_FRAMES, WIDTH} from './theme';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="FinqubeShowcase"
      component={FinqubeShowcase}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
