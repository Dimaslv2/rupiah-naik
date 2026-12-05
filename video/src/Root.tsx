import React from 'react';
import {Composition} from 'remotion';
import {Intro, Outro} from './Logo';
import {Rupiah} from './Rupiah';
export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Intro" component={Intro} durationInFrames={150} fps={30} width={1920} height={1080} />
    <Composition id="Outro" component={Outro} durationInFrames={120} fps={30} width={1920} height={1080} />
    <Composition id="IntroVertical" component={Intro} durationInFrames={150} fps={30} width={1080} height={1920} />
    <Composition id="OutroVertical" component={Outro} durationInFrames={120} fps={30} width={1080} height={1920} />
    <Composition id="RupiahNaik" component={Rupiah} durationInFrames={900} fps={30} width={1080} height={1920} />
  </>
);
