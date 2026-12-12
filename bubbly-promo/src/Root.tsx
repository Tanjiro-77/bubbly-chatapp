import { Composition } from "remotion";
import { BubblyLaunch } from "./BubblyLaunch";
import { DeveloperOutro } from "./DeveloperOutro";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BubblyLaunch"
        component={BubblyLaunch}
        durationInFrames={1800}
        fps={60}
        width={1920}
        height={1080}
      />
      <Composition
        id="DeveloperOutro"
        component={DeveloperOutro}
        durationInFrames={360}
        fps={60}
        width={1920}
        height={1080}
      />
    </>
  );
};
