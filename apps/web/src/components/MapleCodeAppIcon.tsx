// The production icon, as GitHub shows the Maple Code app, whatever this build's channel.
import appIconUrl from "../../../../assets/prod/maple-code-web-apple-touch-180.png";

export function MapleCodeAppIcon(props: { readonly className?: string }) {
  return <img src={appIconUrl} alt="" className={props.className} />;
}
