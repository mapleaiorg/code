import type { SVGProps } from "react";

const MAPLE_BRAND_RED = "#ed1c24";

/** The MapleAI symbol (assets/brand/mapleai-symbol.svg). Its geometry and color are fixed by the brand. */
export function MapleCodeMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} viewBox="0.44 0.8 52.52 52.53" xmlns="http://www.w3.org/2000/svg">
      <g fill={MAPLE_BRAND_RED} fillRule="evenodd">
        <polygon points="20.49 33.29 .44 53.33 8.06 20.86 20.49 33.29" />
        <polygon points="20.49 33.27 40.54 53.31 52.96 .8 20.49 33.27" />
      </g>
    </svg>
  );
}
