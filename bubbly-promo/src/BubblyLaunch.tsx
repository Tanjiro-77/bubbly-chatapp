import React from "react";
import { AbsoluteFill, Sequence, Track } from "remotion";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Showcase } from "./scenes/Scene2Showcase";
import { Scene3Pillars } from "./scenes/Scene3Pillars";
import { Scene4Walkthrough } from "./scenes/Scene4Walkthrough";
import { Scene5Outro } from "./scenes/Scene5Outro";
import { BUBBLY_COLORS } from "./theme";

/**
 * 30-second (1800 frames @ 60fps) agency-grade Bubbly product launch composition
 * locked to a 120 BPM beat grid (major beats every 30 frames, half-beats every 15 frames).
 */
export const BubblyLaunch: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: BUBBLY_COLORS.neutral900 }}>
      <Track name="Scenes">
        <Sequence name="1 · Kinetic Hook (0–4s)" durationInFrames={240}>
          <Scene1Hook />
        </Sequence>
        <Sequence name="2 · 3D Depth Showcase (4–10s)" from={240} durationInFrames={360}>
          <Scene2Showcase />
        </Sequence>
        <Sequence name="3 · Speed Privacy Simplicity (10–15s)" from={600} durationInFrames={300}>
          <Scene3Pillars />
        </Sequence>
        <Sequence name="4 · Interactive Walkthrough (15–24s)" from={900} durationInFrames={540}>
          <Scene4Walkthrough />
        </Sequence>
        <Sequence name="5 · Climax & Logo Reveal (24–30s)" from={1440} durationInFrames={360}>
          <Scene5Outro />
        </Sequence>
      </Track>
    </AbsoluteFill>
  );
};
