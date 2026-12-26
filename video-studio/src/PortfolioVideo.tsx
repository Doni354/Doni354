import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { Scene1Hook } from './scenes/Scene1Hook';
import { Scene2LiveSite } from './scenes/Scene2LiveSite';
import { Scene3VeLinkedGold } from './scenes/Scene3VeLinkedGold';
import { Scene4FullStack } from './scenes/Scene4FullStack';
import { Scene5IoTHardware } from './scenes/Scene5IoTHardware';
import { Scene6BentoWall } from './scenes/Scene6BentoWall';
import { Scene7Outro } from './scenes/Scene7Outro';
import { SCENE_RANGES } from './theme';

export const PortfolioVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#F5F4EF' }}>
      <Audio src={staticFile('audio/master_track.wav')} volume={1} />

      <Sequence from={SCENE_RANGES.hook.from} durationInFrames={SCENE_RANGES.hook.duration}>
        <Scene1Hook />
      </Sequence>

      <Sequence from={SCENE_RANGES.liveSite.from} durationInFrames={SCENE_RANGES.liveSite.duration}>
        <Scene2LiveSite />
      </Sequence>

      <Sequence from={SCENE_RANGES.velinked.from} durationInFrames={SCENE_RANGES.velinked.duration}>
        <Scene3VeLinkedGold />
      </Sequence>

      <Sequence from={SCENE_RANGES.fullStack.from} durationInFrames={SCENE_RANGES.fullStack.duration}>
        <Scene4FullStack />
      </Sequence>

      <Sequence from={SCENE_RANGES.iot.from} durationInFrames={SCENE_RANGES.iot.duration}>
        <Scene5IoTHardware />
      </Sequence>

      <Sequence from={SCENE_RANGES.bentoWall.from} durationInFrames={SCENE_RANGES.bentoWall.duration}>
        <Scene6BentoWall />
      </Sequence>

      <Sequence from={SCENE_RANGES.outro.from} durationInFrames={SCENE_RANGES.outro.duration}>
        <Scene7Outro />
      </Sequence>
    </AbsoluteFill>
  );
};

