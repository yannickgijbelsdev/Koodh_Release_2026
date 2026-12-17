/**
 * Line drawings in isometric view, built from boxes: [x, y, z, width, depth, height].
 * Each line draws itself when the drawing appears (key changes).
 */
type Box = [number, number, number, number, number, number];
const scenes: Record<string, Box[]> = {
  radio: [[0, 0, 0, 7, 3.4, 1.7], [1, .3, 1.7, 2.4, .2, 1.7], [3.8, .3, 1.7, 2.1, .2, 1.5], [1.2, 1.5, 1.7, 2.8, 1.3, .32], [5.3, 2.2, 1.7, .22, .22, 1.9], [5, 1.9, 3.6, .8, .8, .55]],
  frames: [[0, 0, 0, 7.5, 4.6, .4], [1, .3, .4, 5.4, .3, 3.2], [3.3, 3.5, .4, .16, .16, 1.7], [2.85, 3.1, 2.1, 1.1, .85, .7], [.4, 3.2, .4, 1.4, 1, .9]],
  campaigns: [[0, 0, 0, 4.4, 3.2, .28], [.4, .3, .28, 4.4, 3.2, .28], [.8, .6, .56, 4.4, 3.2, .28], [1.2, .9, .84, 4.4, 3.2, .28], [5.6, .6, 0, 1.6, 1.6, 2.6]],
  websites: [[0, 0, 0, 7, 5.2, .3], [.4, .4, .3, 6.2, .8, .3], [.4, 1.6, .3, 3.9, 2.2, .7], [4.7, 1.6, .3, 1.9, 1, .5], [4.7, 2.9, .3, 1.9, .9, .9], [.4, 4.2, .3, 6.2, .6, .2]],
  m365: [0, 1, 2, 3].map((i): Box => [0, 0, i * .78, 2.6, 2.2, .66]).concat([0, 1, 2].map((i): Box => [3.4, .6, i * .78, 2.6, 2.2, .66]), [[6.4, 2.6, 0, .9, .9, 3.6]]),
};
const C = Math.cos(Math.PI / 6);
const pt = (x: number, y: number, z: number) => [(x - y) * C, (x + y) * .5 - z];

export default function Iso({ scene, className }: { scene: string; className?: string }) {
  const boxes = [...(scenes[scene] ?? scenes.websites)].sort((a, b) => a[0] + a[1] + a[2] - (b[0] + b[1] + b[2]));
  const faces = boxes.flatMap(([x, y, z, w, d, h]) => {
    const t = z + h;
    return [
      [[x + w, y, z], [x + w, y + d, z], [x + w, y + d, t], [x + w, y, t]],
      [[x, y + d, z], [x + w, y + d, z], [x + w, y + d, t], [x, y + d, t]],
      [[x, y, t], [x + w, y, t], [x + w, y + d, t], [x, y + d, t]],
    ].map((f) => f.map(([a, b, c]) => pt(a, b, c)));
  });
  const all = faces.flat();
  const [minX, minY] = [Math.min(...all.map((p) => p[0])), Math.min(...all.map((p) => p[1]))];
  const [w, h] = [Math.max(...all.map((p) => p[0])) - minX, Math.max(...all.map((p) => p[1])) - minY];
  const s = 100 / Math.max(w, h);
  return (
    <svg className={`iso ${className ?? ""}`} viewBox={`-2 -2 ${w * s + 4} ${h * s + 4}`} aria-hidden="true">
      {faces.map((f, i) => <path key={i} pathLength={1} style={{ ["--i" as string]: i }} d={"M" + f.map(([a, b]) => `${((a - minX) * s).toFixed(1)} ${((b - minY) * s).toFixed(1)}`).join("L") + "Z"} />)}
    </svg>
  );
}
