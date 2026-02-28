import React, { JSX, useState } from "react";
import { roundedRect } from "./helpers/rounded-rectangle";

type Props = {
  readonly width: number;
  readonly height: number;
  readonly radius: number;
  readonly curveSegments: number;
  readonly depth: number;
} & Omit<JSX.IntrinsicElements["mesh"], "args">;

export const RoundedBox: React.FC<Props> = ({
  width,
  height,
  radius,
  curveSegments,
  children,
  depth,
  ...otherProps
}) => {
  const [shape] = useState(() => roundedRect({ width, height, radius }));

  const [params] = useState(() => ({
    depth,
    bevelEnabled: true,
    bevelSize: 0,
    bevelThickness: 0,
    curveSegments,
  }));

  return (
    <mesh {...otherProps}>
      <extrudeGeometry attach="geometry" args={[shape, params]} />
      {children}
    </mesh>
  );
};
