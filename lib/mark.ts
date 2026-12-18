/**
 * The Arichan mark: a condensed "A", extruded into a solid and drawn as a
 * line drawing. Edges that face the viewer are returned as `visible`; edges
 * behind the solid are returned as `hidden` so they can be drawn dashed, the
 * way a draughtsman marks hidden lines.
 *
 * Pure math, no DOM: the same projection renders the animated hero mark, the
 * favicon and the share image.
 */

type Vec2 = readonly [number, number];
type Vec3 = readonly [number, number, number];

const OUTLINE: readonly Vec2[] = [
  [0, 0],
  [0.36, 1],
  [0.64, 1],
  [1, 0],
  [0.78, 0],
  [0.665, 0.3],
  [0.335, 0.3],
  [0.22, 0],
];

const COUNTER: readonly Vec2[] = [
  [0.5, 0.82],
  [0.585, 0.44],
  [0.415, 0.44],
];

const DEPTH = 0.34;

type Edge = { a: number; b: number; normals: readonly Vec3[] };

function buildSolid() {
  const vertices: Vec3[] = [];
  const edges: Edge[] = [];

  const addLoop = (loop: readonly Vec2[], isCounter: boolean) => {
    const base = vertices.length;
    const n = loop.length;
    for (const [x, y] of loop) vertices.push([x - 0.5, y - 0.5, DEPTH / 2]);
    for (const [x, y] of loop) vertices.push([x - 0.5, y - 0.5, -DEPTH / 2]);

    // Both loops wind clockwise, so the side wall's outward normal is the
    // edge direction turned left (outline) or right (counter, which faces in).
    const wallNormal = (i: number): Vec3 => {
      const [x1, y1] = loop[i];
      const [x2, y2] = loop[(i + 1) % n];
      const dx = x2 - x1;
      const dy = y2 - y1;
      return isCounter ? [dy, -dx, 0] : [-dy, dx, 0];
    };

    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      const wall = wallNormal(i);
      edges.push({ a: base + i, b: base + j, normals: [[0, 0, 1], wall] });
      edges.push({ a: base + n + i, b: base + n + j, normals: [[0, 0, -1], wall] });
      edges.push({ a: base + i, b: base + n + i, normals: [wall, wallNormal((i - 1 + n) % n)] });
    }
  };

  addLoop(OUTLINE, false);
  addLoop(COUNTER, true);
  return { vertices, edges };
}

const SOLID = buildSolid();
const CAMERA_Z = 3.2;

function rotate([x, y, z]: Vec3, yaw: number, pitch: number): Vec3 {
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const x1 = x * cy + z * sy;
  const z1 = -x * sy + z * cy;
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);
  return [x1, y * cp - z1 * sp, y * sp + z1 * cp];
}

export type MarkPaths = { visible: string; hidden: string };

/**
 * Project the mark into a square of `size` units.
 * `yaw` turns it around the vertical axis, `pitch` tilts it toward the viewer.
 */
export function projectMark(yaw: number, pitch: number, size = 100): MarkPaths {
  const scale = size * 0.78;
  const rotated = SOLID.vertices.map((v) => rotate(v, yaw, pitch));
  const screen = rotated.map(([x, y, z]) => {
    const f = CAMERA_Z / (CAMERA_Z - z);
    return [size / 2 + x * f * scale, size / 2 - y * f * scale] as const;
  });

  let visible = "";
  let hidden = "";

  for (const edge of SOLID.edges) {
    const pa = rotated[edge.a];
    const pb = rotated[edge.b];
    const toCamera: Vec3 = [
      -(pa[0] + pb[0]) / 2,
      -(pa[1] + pb[1]) / 2,
      CAMERA_Z - (pa[2] + pb[2]) / 2,
    ];
    const facesViewer = edge.normals.some((n) => {
      const r = rotate(n, yaw, pitch);
      return r[0] * toCamera[0] + r[1] * toCamera[1] + r[2] * toCamera[2] > 1e-4;
    });

    const [ax, ay] = screen[edge.a];
    const [bx, by] = screen[edge.b];
    const segment = `M${ax.toFixed(2)} ${ay.toFixed(2)}L${bx.toFixed(2)} ${by.toFixed(2)}`;
    if (facesViewer) visible += segment;
    else hidden += segment;
  }

  return { visible, hidden };
}

/** The resting pose used wherever the mark is drawn still. */
export const MARK_REST = { yaw: -0.58, pitch: 0.16 } as const;
