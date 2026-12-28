/**
 * A power cord: Verlet rope for the motion, a tube mesh for the look.
 * The first two nodes follow the plug and the last two stay at the far end,
 * so the cord leaves both ends straight, the way stiff PVC does.
 */
import {
  BufferAttribute,
  BufferGeometry,
  type Color,
  DynamicDrawUsage,
  Mesh,
  MeshPhysicalMaterial,
  Vector3,
} from "three";

const NODES = 44;
const RINGS = 150;
const SIDES = 12;
const GRAVITY = -26;
const STEP = 1 / 120;
const ITERATIONS = 16;
const DAMPING = 0.985;
const FLOOR_GRIP = 0.3;

export interface CordOptions {
  color: Color;
  radius: number;
  /** Second colour of an earth wire, wound around the first. */
  stripe?: Color;
}

interface End {
  at: Vector3;
  /** Unit vector pointing out of the end, into the cord. */
  out: Vector3;
}

const cubic = (a: number, b: number, c: number, d: number, t: number) => {
  const s = 1 - t;
  return s * s * s * a + 3 * s * s * t * b + 3 * s * t * t * c + t * t * t * d;
};

const spline = (a: number, b: number, c: number, d: number, t: number) =>
  0.5 *
  (2 * b +
    (c - a) * t +
    (2 * a - 5 * b + 4 * c - d) * t * t +
    (3 * b - a - 3 * c + d) * t * t * t);

const cordMaterial = ({ color, stripe }: CordOptions) => {
  const uniforms = {
    uGlow: { value: 0 },
    uPulse: { value: -1 },
    uStripe: { value: stripe ?? color },
    uTurns: { value: 0 },
  };
  const material = new MeshPhysicalMaterial({
    clearcoat: 0.25,
    clearcoatRoughness: 0.5,
    color,
    roughness: 0.48,
  });
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        "#include <common>\nattribute vec2 along;\nvarying vec2 vAlong;\nuniform float uPulse;"
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        vAlong = along;
        float swell = exp(-pow((along.x - uPulse) / 0.028, 2.0));
        transformed += normal * swell * 0.075;`
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        "#include <common>\nvarying vec2 vAlong;\nuniform float uPulse;\nuniform float uGlow;\nuniform float uTurns;\nuniform vec3 uStripe;"
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        if (uTurns > 0.0) {
          float wind = fract(vAlong.x * uTurns + vAlong.y);
          float edge = fwidth(vAlong.x * uTurns) + 0.02;
          float band = smoothstep(0.0, edge, wind) - smoothstep(0.36, 0.36 + edge, wind);
          diffuseColor.rgb = mix(diffuseColor.rgb, uStripe, band);
        }`
      )
      .replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>
        float lit = exp(-pow((vAlong.x - uPulse) / 0.03, 2.0));
        totalEmissiveRadiance += (diffuseColor.rgb * 0.55 + vec3(0.5, 0.46, 0.3)) * lit * uGlow;`
      );
  };
  return { material, uniforms };
};

export class Cord {
  readonly mesh: Mesh<BufferGeometry, MeshPhysicalMaterial>;
  readonly near: End = { at: new Vector3(), out: new Vector3(0, 0, 1) };
  readonly far: End = { at: new Vector3(), out: new Vector3(0, 0, -1) };
  private readonly uniforms: ReturnType<typeof cordMaterial>["uniforms"];
  private readonly radius: number;
  private readonly now = new Float32Array(NODES * 3);
  private readonly was = new Float32Array(NODES * 3);
  private readonly positions: BufferAttribute;
  private readonly normals: BufferAttribute;
  private baseLink = 0.3;
  private link = 0.3;
  private debt = 0;
  private readonly striped: boolean;

  constructor(options: CordOptions) {
    this.radius = options.radius;
    this.striped = options.stripe !== undefined;
    const { material, uniforms } = cordMaterial(options);
    this.uniforms = uniforms;

    const count = (RINGS + 1) * (SIDES + 1);
    const along = new Float32Array(count * 2);
    const index: number[] = [];
    for (let ring = 0; ring <= RINGS; ring++) {
      for (let side = 0; side <= SIDES; side++) {
        const v = ring * (SIDES + 1) + side;
        along[v * 2] = ring / RINGS;
        along[v * 2 + 1] = side / SIDES;
        if (ring < RINGS && side < SIDES) {
          const next = v + SIDES + 1;
          index.push(v, v + 1, next, next, v + 1, next + 1);
        }
      }
    }
    const geometry = new BufferGeometry();
    this.positions = new BufferAttribute(new Float32Array(count * 3), 3);
    this.normals = new BufferAttribute(new Float32Array(count * 3), 3);
    this.positions.setUsage(DynamicDrawUsage);
    this.normals.setUsage(DynamicDrawUsage);
    geometry.setAttribute("position", this.positions);
    geometry.setAttribute("normal", this.normals);
    geometry.setAttribute("along", new BufferAttribute(along, 2));
    geometry.setIndex(index);

    this.mesh = new Mesh(geometry, material);
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;
    this.mesh.frustumCulled = false;
  }

  /** Where the travelling light is: 0 at the plug, 1 at the far end. */
  setPulse(at: number | null, glow: number) {
    this.uniforms.uPulse.value = at ?? -1;
    this.uniforms.uGlow.value = at === null ? 0 : glow;
  }

  /** Lays the cord on the floor along a curve between its two ends. */
  lay(bend: number, slack: number) {
    const { at: a, out: outA } = this.near;
    const { at: d, out: outD } = this.far;
    const reach = a.distanceTo(d) * bend;
    const b = a.clone().addScaledVector(outA, reach);
    const c = d.clone().addScaledVector(outD, reach);
    let length = 0;
    for (let i = 0; i < NODES; i++) {
      const t = i / (NODES - 1);
      const k = i * 3;
      this.now[k] = cubic(a.x, b.x, c.x, d.x, t);
      this.now[k + 1] = Math.max(
        this.radius,
        a.y * (1 - t * 6) + this.radius * t * 6
      );
      this.now[k + 2] = cubic(a.z, b.z, c.z, d.z, t);
      if (i > 0) {
        length += Math.hypot(
          this.now[k] - this.now[k - 3],
          this.now[k + 1] - this.now[k - 2],
          this.now[k + 2] - this.now[k - 1]
        );
      }
    }
    this.baseLink = (length / (NODES - 1)) * slack;
    // About one turn of the stripe every half unit, however long the cord is.
    this.uniforms.uTurns.value = this.striped ? Math.round(length * 1.9) : 0;
    this.link = this.baseLink;
    this.was.set(this.now);
  }

  /** Advances the rope. Returns how far the fastest node moved. */
  simulate(delta: number): number {
    this.debt = Math.min(this.debt + delta, STEP * 6);
    let fastest = 0;
    while (this.debt >= STEP) {
      this.debt -= STEP;
      fastest = Math.max(fastest, this.step());
    }
    return fastest;
  }

  private step(): number {
    const { now, was, radius } = this;
    // A cord pulled too far feeds in from outside the frame.
    const needed = (this.near.at.distanceTo(this.far.at) * 1.04) / (NODES - 1);
    this.link += (Math.max(this.baseLink, needed) - this.link) * 0.06;

    let fastest = 0;
    for (let i = 2; i < NODES - 2; i++) {
      const k = i * 3;
      const grounded = now[k + 1] <= radius * 1.05;
      const keep = grounded ? DAMPING * (1 - FLOOR_GRIP) : DAMPING;
      for (let axis = 0; axis < 3; axis++) {
        const p = now[k + axis];
        const moved = (p - was[k + axis]) * keep;
        was[k + axis] = p;
        now[k + axis] = p + moved + (axis === 1 ? GRAVITY * STEP * STEP : 0);
        if (axis !== 1) {
          fastest = Math.max(fastest, Math.abs(moved));
        }
      }
    }
    for (let round = 0; round < ITERATIONS; round++) {
      this.pinEnds();
      for (let i = 0; i < NODES - 1; i++) {
        this.solve(i, i + 1, this.link, 0.5, false);
      }
      for (let i = 0; i < NODES - 3; i++) {
        this.solve(i, i + 3, this.link * 2.92, 0.12, true);
      }
      for (let i = 2; i < NODES - 2; i++) {
        now[i * 3 + 1] = Math.max(radius, now[i * 3 + 1]);
      }
    }
    this.pinEnds();
    return fastest;
  }

  private pinEnds() {
    this.pin(0, this.near.at, this.near.out, 0);
    this.pin(1, this.near.at, this.near.out, this.link);
    this.pin(NODES - 1, this.far.at, this.far.out, 0);
    this.pin(NODES - 2, this.far.at, this.far.out, this.link);
  }

  private pin(node: number, at: Vector3, out: Vector3, distance: number) {
    const k = node * 3;
    this.now[k] = at.x + out.x * distance;
    this.now[k + 1] = at.y + out.y * distance;
    this.now[k + 2] = at.z + out.z * distance;
  }

  /** Pulls two nodes to `rest` apart; `pushOnly` leaves long gaps alone. */
  private solve(
    i: number,
    j: number,
    rest: number,
    stiffness: number,
    pushOnly: boolean
  ) {
    const { now } = this;
    const a = i * 3;
    const b = j * 3;
    const dx = now[b] - now[a];
    const dy = now[b + 1] - now[a + 1];
    const dz = now[b + 2] - now[a + 2];
    const distance = Math.hypot(dx, dy, dz) || 1e-6;
    if (pushOnly && distance >= rest) {
      return;
    }
    const push = ((distance - rest) / distance) * stiffness;
    now[a] += dx * push;
    now[a + 1] += dy * push;
    now[a + 2] += dz * push;
    now[b] -= dx * push;
    now[b + 1] -= dy * push;
    now[b + 2] -= dz * push;
  }

  /** Point on the cord at `t` (0 to 1), written into `target`. */
  pointAt(t: number, target: Vector3): Vector3 {
    const { now } = this;
    const x = Math.min(Math.max(t, 0), 1) * (NODES - 1);
    const i = Math.min(Math.floor(x), NODES - 2);
    const f = x - i;
    const p0 = Math.max(i - 1, 0) * 3;
    const p1 = i * 3;
    const p2 = (i + 1) * 3;
    const p3 = Math.min(i + 2, NODES - 1) * 3;
    return target.set(
      spline(now[p0], now[p1], now[p2], now[p3], f),
      spline(now[p0 + 1], now[p1 + 1], now[p2 + 1], now[p3 + 1], f),
      spline(now[p0 + 2], now[p1 + 2], now[p2 + 2], now[p3 + 2], f)
    );
  }

  /** Rebuilds the tube around the current nodes. */
  draw() {
    const point = new Vector3();
    const ahead = new Vector3();
    const tangent = new Vector3();
    const side = new Vector3(0, 1, 0);
    const up = new Vector3();
    const spot = this.positions.array as Float32Array;
    const normal = this.normals.array as Float32Array;
    this.pointAt(0, point);
    for (let ring = 0; ring <= RINGS; ring++) {
      if (ring < RINGS) {
        this.pointAt((ring + 1) / RINGS, ahead);
        tangent.subVectors(ahead, point).normalize();
      }
      // Carry the frame along the cord so the tube never twists.
      side.addScaledVector(tangent, -side.dot(tangent)).normalize();
      up.crossVectors(tangent, side);
      for (let s = 0; s <= SIDES; s++) {
        const angle = (s / SIDES) * Math.PI * 2;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const k = (ring * (SIDES + 1) + s) * 3;
        normal[k] = side.x * cos + up.x * sin;
        normal[k + 1] = side.y * cos + up.y * sin;
        normal[k + 2] = side.z * cos + up.z * sin;
        spot[k] = point.x + normal[k] * this.radius;
        spot[k + 1] = point.y + normal[k + 1] * this.radius;
        spot[k + 2] = point.z + normal[k + 2] * this.radius;
      }
      point.copy(ahead);
    }
    this.positions.needsUpdate = true;
    this.normals.needsUpdate = true;
  }
}
