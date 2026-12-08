import { Composition, registerRoot } from "remotion";
import {
  BleachersCodeMV916,
  MV_DURATION,
  MV_FPS,
} from "./BleachersCodeMV916";
import { MV_HEIGHT, MV_WIDTH } from "./theme";

const SingleBleachersRoot: React.FC = () => (
  <Composition
    id="BleachersCodeMV916"
    component={BleachersCodeMV916}
    durationInFrames={MV_DURATION}
    fps={MV_FPS}
    width={MV_WIDTH}
    height={MV_HEIGHT}
    defaultProps={{ sfx: true }}
  />
);

registerRoot(SingleBleachersRoot);
