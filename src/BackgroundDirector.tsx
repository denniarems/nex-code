import React from "react";
import { useCurrentFrame } from "remotion";
import { PerspectiveCamera } from "@react-three/drei";
import { Scene01Background } from "./scenes/Scene01Background";
import { Scene02Background } from "./scenes/Scene02Background";
import { Scene03Background } from "./scenes/Scene03Background";
import { Scene04Background } from "./scenes/Scene04Background";
import { Scene09Background } from "./scenes/Scene09Background";
import { Scene10Background } from "./scenes/Scene10Background";
import { Scene11Background } from "./scenes/Scene11Background";
import { Scene12Background } from "./scenes/Scene12Background";
import { Scene13Background } from "./scenes/Scene13Background";
import { Scene14Background } from "./scenes/Scene14Background";

const SCENE_DURATION = 450;
const TRANSITION_DURATION = 60;

// Net frames each scene occupies in the TransitionSeries timeline.
// TransitionSeries overlaps scenes by TRANSITION_DURATION, so each scene
// starts SCENE_DURATION - TRANSITION_DURATION frames after the previous one.
const NET_SCENE_OFFSET = SCENE_DURATION - TRANSITION_DURATION; // 390

/**
 * BackgroundDirector renders the active 3D background scene
 * based on the current frame position.  It lives inside the
 * single global <ThreeCanvas> in MainComposition.
 *
 * Instead of using <Sequence> (which can interfere with R3F's
 * custom reconciler), we use useCurrentFrame() directly.
 */
export const BackgroundDirector: React.FC = () => {
  const frame = useCurrentFrame();

  // Determine which scene is active based on frame position.
  // Scenes overlap during transitions, but we always pick the dominant one.
  const sceneIndex = Math.min(9, Math.max(0, Math.floor(frame / NET_SCENE_OFFSET)));

  return (
    <>
      {/* Default camera – individual scenes can override with makeDefault */}
      <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={45} />

      {/* Always-on ambient light so scenes are never pitch black */}
      <ambientLight intensity={0.5} color={0xffffff} />

      {sceneIndex === 0 && <Scene01Background />}
      {sceneIndex === 1 && <Scene02Background />}
      {sceneIndex === 2 && <Scene03Background />}
      {sceneIndex === 3 && <Scene04Background />}
      {sceneIndex === 4 && <Scene09Background />}
      {sceneIndex === 5 && <Scene10Background />}
      {sceneIndex === 6 && <Scene11Background />}
      {sceneIndex === 7 && <Scene12Background />}
      {sceneIndex === 8 && <Scene13Background />}
      {sceneIndex === 9 && <Scene14Background />}
    </>
  );
};
