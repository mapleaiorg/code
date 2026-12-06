import type { ColorValue } from "react-native";
import Svg, { G, Polygon } from "react-native-svg";

const MAPLE_BRAND_RED = "#ed1c24";

/** The MapleAI symbol (assets/brand/mapleai-symbol.svg). Its geometry and color are fixed by the brand. */
export function MapleCodeMark(props: {
  readonly height: number;
  readonly color?: ColorValue;
  readonly colorClassName?: string;
}) {
  const aspectRatio = 52.52 / 52.53;
  return (
    <Svg
      accessibilityLabel="Maple Code"
      height={props.height}
      width={props.height * aspectRatio}
      viewBox="0.44 0.8 52.52 52.53"
    >
      <G fill={MAPLE_BRAND_RED} fillRule="evenodd">
        <Polygon points="20.49 33.29 .44 53.33 8.06 20.86 20.49 33.29" />
        <Polygon points="20.49 33.27 40.54 53.31 52.96 .8 20.49 33.27" />
      </G>
    </Svg>
  );
}
