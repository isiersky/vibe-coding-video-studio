import React from 'react';
import { Composition } from 'remotion';
import { Documentary } from './Documentary';
import { DURATION_IN_FRAMES, FPS } from './data/storyboard';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Documentary"
      component={Documentary}
      durationInFrames={DURATION_IN_FRAMES}
      fps={FPS}
      width={1920}
      height={1080}
    />
  );
};
