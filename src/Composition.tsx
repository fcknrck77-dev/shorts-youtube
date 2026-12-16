import { AbsoluteFill, Composition, interpolate, useCurrentFrame } from "remotion";

export const MyComponent: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "black",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h1
        style={{
          color: "white",
          fontSize: 96,
          fontFamily: "sans-serif",
          opacity,
        }}
      >
        Hola mundo
      </h1>
    </AbsoluteFill>
  );
};

export const MyComposition = () => (
  <Composition
    id="MyComp"
    component={MyComponent}
    durationInFrames={900}
    fps={30}
    width={1080}
    height={1920}
  />
);
