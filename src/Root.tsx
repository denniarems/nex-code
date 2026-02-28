import React from 'react';
import { Composition } from "remotion";
import { MainComposition, mainCalculateMetadata } from "./layout/MainComposition";
import { loadBrandFonts } from "./fonts";

// Initialize typography
loadBrandFonts();

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="NexusAIPitch"
        component={MainComposition}
        fps={30}
        durationInFrames={8100}
        width={1920}
        height={1080}
        defaultProps={{
          sceneDurations: [],
        }}
        calculateMetadata={mainCalculateMetadata}
      />
    </>
  );
};
