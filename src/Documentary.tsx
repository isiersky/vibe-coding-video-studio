import React from 'react';
import { AbsoluteFill, Audio, staticFile } from 'remotion';
import { PaperBackdrop } from './components/PaperBackdrop';
import { Subtitles } from './components/Subtitles';
import { VisualNarrative } from './scenes/VisualNarrative';

export const Documentary: React.FC = () => {
  return (
    <AbsoluteFill>
      <Audio src={staticFile('audio/soundtrack.wav')} />
      <PaperBackdrop />
      <VisualNarrative />
      <Subtitles />
    </AbsoluteFill>
  );
};
