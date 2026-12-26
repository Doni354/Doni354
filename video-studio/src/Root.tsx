import React from 'react';
import { Composition } from 'remotion';
import { PortfolioVideo } from './PortfolioVideo';
import { VIDEO_DURATION_FRAMES, VIDEO_FPS, VIDEO_HEIGHT, VIDEO_WIDTH } from './theme';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="PortfolioShowcase-9x16"
      component={PortfolioVideo}
      durationInFrames={VIDEO_DURATION_FRAMES}
      fps={VIDEO_FPS}
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
    />
  );
};

