import type { Tile } from "./tiles";

export function TileView({ tile }: { tile: Tile }) {
  if (tile.kind === "img") return <img src={tile.src} alt="" loading="lazy" decoding="async" />;
  return (
    <div className={`tile-text h-full w-full tone-${tile.tone}`}>
      <em />
      <span>{tile.a}</span>
      {tile.b ? <b>{tile.b}</b> : null}
      <i />
    </div>
  );
}
