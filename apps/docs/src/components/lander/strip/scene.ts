/**
 * Puts the strip on the table: camera, light, cords, and what a hand can do
 * to them. It knows nothing about the story; `hero.ts` tells it which plug
 * goes in and where a request is travelling.
 */
import {
  CanvasTexture,
  Color,
  DirectionalLight,
  type Group,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  NeutralToneMapping,
  PerspectiveCamera,
  Plane,
  PlaneGeometry,
  PMREMGenerator,
  Quaternion,
  Raycaster,
  Scene,
  ShadowMaterial,
  Vector2,
  Vector3,
  VSMShadowMap,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import {
  buildPlug,
  buildStrip,
  buildTape,
  CORD_EXIT,
  CORD_RADIUS,
  hangTape,
  SEATED,
  SOCKETS,
  STRIP,
} from "./parts";
import { Cord } from "./rope";

export interface Guest {
  color: string;
  colorDark?: string;
  name: string;
  tool: string;
}

export interface StripSceneOptions {
  canvas: HTMLCanvasElement;
  /** Fixed framing, for rendering a still. */
  frame?: { span: number; x: number; y: number };
  guests: Guest[];
  /** Page rectangle the app's cord runs into, relative to the canvas. */
  appPort: () => { side: "bottom" | "top"; x: number; y: number };
  onChange: (guest: number, pluggedIn: boolean) => void;
  /** Drawing stopped for good: a render threw, or the GPU took the context. */
  onFail: () => void;
  /** The visitor's hand is on this plug. */
  onHand: (guest: number) => void;
  onPower: (on: boolean) => void;
  /** Plugs jump to their place instead of travelling. */
  quiet: boolean;
}

interface Move {
  duration: number;
  ease: (t: number) => number;
  position: Vector3;
  turn: Quaternion;
}

/** A pointer that is down on something, from press to release. */
interface Press {
  at: Vector3;
  id: number;
  moved: boolean;
  target: number | "rocker";
  x: number;
  y: number;
}

interface PlugState {
  cord: Cord;
  from: { position: Vector3; turn: Quaternion };
  group: Group;
  moves: Move[];
  pulse: { from: number; start: number; to: number } | null;
  rubber: { color: Color };
  socket: number | null;
  spent: number;
  tape: Group;
}

const UPRIGHT = new Quaternion();
const LYING = new Quaternion().setFromAxisAngle(
  new Vector3(0, 0, 1),
  Math.PI / 2
);
/** 52rem, where Hero.astro stacks the app under the strip. */
const NARROW_PX = 832;
const LIFT = 1.9;
const REST_Z = 3.1;
const PULSE_MS = 480;
/** A finger that travels further than this, in pixels, is not tapping. */
const TAP_SLOP = 10;
const TAPE_AT = 0.2;
const TAPE_AT_NARROW = 0.33;

const smooth = (t: number) => t * t * (3 - 2 * t);
const easeOut = (t: number) => 1 - (1 - t) ** 3;
/** Resistance, then the click. */
const click = (t: number) =>
  t < 0.62
    ? 0.36 * (t / 0.62) ** 0.7
    : 0.36 + 0.64 * easeOut((t - 0.62) / 0.38);

const blobShadow = () => {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 160;
  const context = canvas.getContext("2d");
  if (context) {
    context.filter = "blur(18px)";
    context.fillStyle = "#000";
    context.beginPath();
    context.roundRect(44, 40, 424, 80, 26);
    context.fill();
  }
  return new CanvasTexture(canvas);
};

export class StripScene {
  private readonly options: StripSceneOptions;
  private readonly renderer: WebGLRenderer;
  private readonly scene = new Scene();
  private readonly camera = new PerspectiveCamera(20, 1, 1, 120);
  private readonly strip = buildStrip();
  private readonly plugs: PlugState[] = [];
  private readonly appCord: Cord;
  private readonly sun = new DirectionalLight("#fffaf0", 2.6);
  private readonly sky = new HemisphereLight("#ffffff", "#b9bdc4", 0.55);
  private readonly ground = new ShadowMaterial({ opacity: 0.26 });
  private readonly contact: MeshBasicMaterial;
  private readonly ray = new Raycaster();
  private readonly floor = new Plane(new Vector3(0, 1, 0), 0);
  private readonly pointer = new Vector2();
  private appPulse: PlugState["pulse"] = null;
  private press: Press | null = null;
  private readonly hands = new AbortController();
  private failed = false;
  private hovered: number | null = null;
  private width = 1;
  private height = 1;
  private narrow = false;
  private dark = false;
  private powered = true;
  private rockerAngle = 0.12;
  private last = 0;
  private quietFor = 0;
  private frame = 0;
  private visible = true;
  private readonly busy = new Set<number>();

  constructor(options: StripSceneOptions) {
    this.options = options;
    this.renderer = new WebGLRenderer({
      alpha: true,
      antialias: true,
      canvas: options.canvas,
      powerPreference: "high-performance",
    });
    this.renderer.toneMapping = NeutralToneMapping;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = VSMShadowMap;

    const environment = new PMREMGenerator(this.renderer);
    this.scene.environment = environment.fromScene(
      new RoomEnvironment(),
      0.04
    ).texture;
    environment.dispose();

    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.radius = 7;
    this.sun.shadow.blurSamples = 18;
    this.sun.shadow.bias = -0.0004;
    Object.assign(this.sun.shadow.camera, {
      bottom: -20,
      far: 60,
      left: -26,
      near: 1,
      right: 26,
      top: 20,
    });
    this.scene.add(this.sun, this.sun.target, this.sky, this.strip.group);

    const table = new Mesh(
      new PlaneGeometry(120, 120).rotateX(-Math.PI / 2),
      this.ground
    );
    table.receiveShadow = true;
    this.contact = new MeshBasicMaterial({
      depthWrite: false,
      map: blobShadow(),
      opacity: 0.4,
      transparent: true,
    });
    const contact = new Mesh(
      new PlaneGeometry(STRIP.length * 1.2, STRIP.depth * 2).rotateX(
        -Math.PI / 2
      ),
      this.contact
    );
    contact.position.y = 0.004;
    this.scene.add(table, contact);

    options.guests.forEach((guest, index) => {
      const color = new Color(guest.color);
      const plug = buildPlug(color);
      const cord = new Cord({ color, radius: CORD_RADIUS });
      const tape = buildTape(guest.name, guest.tool, index + 1);
      const position = this.restingPlace(index);
      plug.group.position.copy(position);
      plug.group.quaternion.copy(LYING);
      plug.group.traverse((child) => {
        child.userData.guest = index;
      });
      tape.traverse((child) => {
        child.userData.guest = index;
      });
      this.scene.add(plug.group, cord.mesh, tape);
      this.plugs.push({
        cord,
        from: { position: position.clone(), turn: LYING.clone() },
        group: plug.group,
        moves: [],
        pulse: null,
        rubber: plug.rubber,
        socket: null,
        spent: 0,
        tape,
      });
    });

    this.appCord = new Cord({
      color: new Color("#1f8a3f"),
      radius: CORD_RADIUS * 1.25,
      stripe: new Color("#f6cf1c"),
    });
    this.scene.add(this.appCord.mesh);

    this.listen();
    this.resize();
  }

  // ---------- public ----------

  setTheme(dark: boolean) {
    this.dark = dark;
    this.renderer.toneMappingExposure = dark ? 0.8 : 0.84;
    this.scene.environmentIntensity = dark ? 0.3 : 0.5;
    this.sun.intensity = dark ? 1.5 : 2.5;
    this.sun.color.set(dark ? "#dfe8ff" : "#fff8ec");
    this.sky.intensity = dark ? 0.25 : 0.55;
    this.ground.opacity = dark ? 0.55 : 0.24;
    this.contact.opacity = dark ? 0.75 : 0.42;
    this.strip.body.color.set(dark ? "#e3e2dc" : "#f4f3ee");
    this.options.guests.forEach((guest, index) => {
      const color = dark && guest.colorDark ? guest.colorDark : guest.color;
      this.plugs[index].rubber.color.set(color);
      this.plugs[index].cord.mesh.material.color.set(color);
    });
    this.wake();
  }

  /** Puts everyone in their socket at once, with no animation. */
  settle() {
    this.plugs.forEach((plug, index) => {
      plug.moves = [];
      plug.socket = index;
      plug.group.position.set(SOCKETS[index], SEATED, 0);
      plug.group.quaternion.copy(UPRIGHT);
    });
    this.layCords();
    this.wake();
  }

  plug(guest: number, socket = this.freeSocket(guest)) {
    if (socket === null) {
      return;
    }
    const plug = this.plugs[guest];
    plug.socket = socket;
    const x = SOCKETS[socket];
    if (this.options.quiet) {
      this.jump(plug, new Vector3(x, SEATED, 0), UPRIGHT);
      this.options.onChange(guest, true);
      return;
    }
    this.run(plug, [
      {
        duration: 420,
        ease: smooth,
        position: new Vector3(x, LIFT, 0.15),
        turn: UPRIGHT,
      },
      {
        duration: 300,
        ease: click,
        position: new Vector3(x, SEATED, 0),
        turn: UPRIGHT,
      },
    ]);
  }

  unplug(guest: number, place = this.restingPlace(guest)) {
    const plug = this.plugs[guest];
    const { position } = plug.group;
    if (plug.socket !== null) {
      plug.socket = null;
      this.options.onChange(guest, false);
    }
    if (this.options.quiet) {
      this.jump(plug, place, LYING);
      return;
    }
    this.run(plug, [
      {
        duration: 260,
        ease: easeOut,
        position: new Vector3(position.x, LIFT, position.z + 0.2),
        turn: UPRIGHT,
      },
      { duration: 460, ease: smooth, position: place, turn: LYING },
    ]);
  }

  isPowered() {
    return this.powered;
  }

  /** In a socket, or on its way there, whether or not the strip is on. */
  isSeated(guest: number) {
    return this.plugs[guest].socket !== null;
  }

  isPlugged(guest: number) {
    return this.powered && this.isSeated(guest);
  }

  setBusy(guest: number, busy: boolean) {
    if (busy) {
      this.busy.add(guest);
    } else {
      this.busy.delete(guest);
    }
    this.wake();
  }

  /** Sends a light down a person's cord, away from the strip or back to it. */
  pulse(guest: number, outward: boolean): Promise<void> {
    this.plugs[guest].pulse = this.newPulse(outward);
    this.wake();
    return new Promise((resolve) => setTimeout(resolve, PULSE_MS));
  }

  /** The same on the app's cord. `outward` runs from the strip to the app. */
  pulseApp(outward: boolean): Promise<void> {
    this.appPulse = this.newPulse(outward);
    this.wake();
    return new Promise((resolve) => setTimeout(resolve, PULSE_MS));
  }

  setVisible(visible: boolean) {
    this.visible = visible;
    if (visible) {
      this.wake();
    }
  }

  // ---------- layout ----------

  /** Fits the page again, moving no more than what changed. */
  fit() {
    const { clientWidth, clientHeight } = this.options.canvas;
    if (clientWidth !== this.width || clientHeight !== this.height) {
      this.resize();
    } else if (this.appEnd().distanceTo(this.appCord.far.at) > 0.001) {
      this.layAppCord();
      this.wake();
    }
  }

  resize = () => {
    const { clientWidth, clientHeight } = this.options.canvas;
    if (clientWidth === 0) {
      return;
    }
    this.width = clientWidth;
    this.height = clientHeight;
    this.narrow = clientWidth <= NARROW_PX;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(clientWidth, clientHeight, false);

    // `span` is how many units fit across the canvas.
    const span = this.options.frame?.span ?? this.span();
    const { camera } = this;
    camera.aspect = clientWidth / clientHeight;
    const tangent = Math.tan((camera.fov * Math.PI) / 360) * camera.aspect;
    const distance = span / 2 / tangent;
    const pitch = this.narrow ? 0.98 : 0.86;
    const yaw = this.narrow ? 1.35 : -0.17;
    const reach = Math.cos(pitch) * distance;
    camera.position.set(
      Math.sin(yaw) * reach,
      Math.sin(pitch) * distance,
      Math.cos(yaw) * reach
    );
    camera.lookAt(0, 0.3, 0);
    // Slide the picture, not the camera, so the perspective stays put.
    const [x, y] = this.focus();
    camera.setViewOffset(
      clientWidth,
      clientHeight,
      (0.5 - x) * clientWidth,
      (0.5 - y) * clientHeight,
      clientWidth,
      clientHeight
    );
    camera.updateMatrixWorld();

    const light = new Vector3(-0.42, 1, -0.5).applyAxisAngle(
      new Vector3(0, 1, 0),
      this.narrow ? yaw : 0
    );
    for (const { tape } of this.plugs) {
      hangTape(tape, this.narrow);
    }
    this.sun.position.copy(light.multiplyScalar(22));
    this.layCords();
    this.wake();
  };

  private span() {
    if (this.narrow) {
      return this.width / 41.5;
    }
    const scale = this.width >= 1100 ? 63 : 52;
    return Math.min(Math.max(15.5, this.width / scale), 25);
  }

  /** Where the middle of the strip sits on the canvas, from 0 to 1. */
  private focus(): [number, number] {
    const { frame } = this.options;
    if (frame) {
      return [frame.x, frame.y];
    }
    if (this.narrow) {
      return [this.width < 520 ? 0.7 : 0.55, 0.47];
    }
    return this.width >= 1100 ? [0.4, 0.76] : [0.42, 0.78];
  }

  private restingPlace(guest: number) {
    return new Vector3(SOCKETS[guest] + 0.35, 0.42, REST_Z + (guest % 2) * 0.5);
  }

  private freeSocket(guest: number): number | null {
    const taken = new Set(this.plugs.map((plug) => plug.socket));
    if (!taken.has(guest)) {
      return guest;
    }
    const free = SOCKETS.findIndex((_, index) => !taken.has(index));
    return free === -1 ? null : free;
  }

  /** The point on the table under a canvas pixel. */
  private tableAt(x: number, y: number, height = 0) {
    this.pointer.set((x / this.width) * 2 - 1, 1 - (y / this.height) * 2);
    this.ray.setFromCamera(this.pointer, this.camera);
    this.floor.constant = -height;
    return (
      this.ray.ray.intersectPlane(this.floor, new Vector3()) ?? new Vector3()
    );
  }

  /** Where the app's cord meets the app, on the table. */
  private appEnd() {
    const port = this.options.appPort();
    return this.tableAt(port.x, port.y).setY(CORD_RADIUS);
  }

  private layAppCord() {
    const { near, far } = this.appCord;
    near.at.set(STRIP.length / 2 - 0.05, 0.33, 0);
    near.out.set(1, 0, 0);
    far.at.copy(this.appEnd());
    // The last stretch meets the app's edge at a right angle.
    const port = this.options.appPort();
    const before = this.tableAt(
      port.x,
      port.y + (port.side === "bottom" ? 60 : -60)
    );
    far.out.copy(before.sub(far.at).setY(0).normalize());
    this.appCord.lay(0.62, 1.02);
    for (let i = 0; i < 40; i++) {
      this.appCord.simulate(1 / 60);
    }
  }

  private layCords() {
    const { width, height } = this;
    this.plugs.forEach((plug, index) => {
      this.follow(plug);
      const far = this.narrow
        ? this.tableAt(-width * 0.3, height * (0.12 + index * 0.17))
        : this.tableAt(width * (0.06 + index * 0.17), height * 1.18);
      far.y = CORD_RADIUS;
      plug.cord.far.at.copy(far);
      plug.cord.far.out.set(this.narrow ? 0 : 0.12, 0, -1).normalize();
      if (this.narrow) {
        plug.cord.far.out.set(0, 0, -1);
      }
      plug.cord.lay(0.42, 1.03);
      for (let i = 0; i < 40; i++) {
        plug.cord.simulate(1 / 60);
      }
    });

    this.layAppCord();
    this.quietFor = 0;
  }

  // ---------- hands ----------

  private listen() {
    const { canvas } = this.options;
    const { signal } = this.hands;
    canvas.addEventListener("pointermove", this.onMove, { signal });
    canvas.addEventListener("pointerdown", this.onDown, { signal });
    canvas.addEventListener("pointerup", this.onUp, { signal });
    canvas.addEventListener("pointercancel", this.onCancel, { signal });
    canvas.addEventListener("pointerleave", () => this.hover(null), { signal });
    canvas.addEventListener("webglcontextlost", this.fail, { signal });
  }

  private pick(event: PointerEvent): number | "rocker" | null {
    const box = this.options.canvas.getBoundingClientRect();
    this.tableAt(event.clientX - box.left, event.clientY - box.top);
    const targets = [
      this.strip.rocker,
      ...this.plugs.flatMap((plug) => [plug.group, plug.tape]),
    ];
    const [hit] = this.ray.intersectObjects(targets, true);
    if (!hit) {
      return null;
    }
    return hit.object === this.strip.rocker
      ? "rocker"
      : (hit.object.userData.guest as number);
  }

  /** Where the pointer is, on the plane a carried plug moves in. */
  private carryPoint(event: PointerEvent) {
    const box = this.options.canvas.getBoundingClientRect();
    return this.tableAt(
      event.clientX - box.left,
      event.clientY - box.top,
      LIFT * 0.8
    );
  }

  private readonly onMove = (event: PointerEvent) => {
    const { press } = this;
    if (!press) {
      const target = this.pick(event);
      this.options.canvas.style.cursor = target === null ? "" : "grab";
      this.hover(typeof target === "number" ? target : null);
      return;
    }
    if (press.id !== event.pointerId) {
      return;
    }
    if (event.pointerType === "touch") {
      const travel = Math.hypot(
        event.clientX - press.x,
        event.clientY - press.y
      );
      if (travel > TAP_SLOP) {
        this.press = null;
      }
      return;
    }
    if (press.target !== "rocker") {
      this.drag(press, press.target, this.carryPoint(event));
    }
  };

  private drag(press: Press, guest: number, at: Vector3) {
    if (!press.moved && at.distanceTo(press.at) < 0.35) {
      return;
    }
    const plug = this.plugs[guest];
    if (!press.moved) {
      press.moved = true;
      this.options.canvas.style.cursor = "grabbing";
      if (plug.socket !== null) {
        plug.socket = null;
        this.options.onChange(guest, false);
      }
    }
    this.run(plug, [
      {
        duration: 90,
        ease: easeOut,
        position: new Vector3(at.x, LIFT, at.z - 0.2),
        turn: UPRIGHT,
      },
    ]);
  }

  private readonly onDown = (event: PointerEvent) => {
    // One hand at a time, with the main button. On a Mac, control-click is
    // the secondary button.
    if (this.press || event.button !== 0 || !event.isPrimary || event.ctrlKey) {
      return;
    }
    const target = this.pick(event);
    if (target === null) {
      return;
    }
    this.press = {
      at: this.carryPoint(event),
      id: event.pointerId,
      moved: false,
      target,
      x: event.clientX,
      y: event.clientY,
    };
    // A finger may still turn out to be scrolling; a mouse means it.
    if (event.pointerType !== "touch") {
      this.options.canvas.setPointerCapture(event.pointerId);
      if (target !== "rocker") {
        this.options.onHand(target);
      }
    }
  };

  /** The browser took the pointer over, to scroll: nothing was meant. */
  private readonly onCancel = (event: PointerEvent) => {
    const { press } = this;
    if (press?.id !== event.pointerId) {
      return;
    }
    this.press = null;
    if (press.moved && press.target !== "rocker") {
      this.drop(press.target);
    }
  };

  private readonly onUp = (event: PointerEvent) => {
    const { press } = this;
    if (press?.id !== event.pointerId) {
      return;
    }
    this.press = null;
    this.options.canvas.style.cursor = "";
    if (press.target === "rocker") {
      if (this.pick(event) === "rocker") {
        this.setPower(!this.powered);
      }
      return;
    }
    if (press.moved) {
      this.drop(press.target);
      return;
    }
    this.options.onHand(press.target);
    this.toggle(press.target);
  };

  /** Lets go of a carried plug: into the socket under it, or on the table. */
  private drop(guest: number) {
    const plug = this.plugs[guest];
    const { x, z } = plug.moves[0]?.position ?? plug.group.position;
    const taken = new Set(this.plugs.map((other) => other.socket));
    const socket = SOCKETS.findIndex(
      (at, index) => !taken.has(index) && Math.hypot(at - x, z) < 1.25
    );
    if (socket >= 0) {
      this.plug(guest, socket);
      return;
    }
    const onStrip = Math.abs(z) < 2.4 && Math.abs(x) < STRIP.length / 2 + 0.6;
    this.run(plug, [
      {
        duration: 420,
        ease: smooth,
        position: new Vector3(x, 0.42, onStrip ? REST_Z : z),
        turn: LYING,
      },
    ]);
  }

  toggle(guest: number) {
    if (this.plugs[guest].socket === null) {
      this.plug(guest);
    } else {
      this.unplug(guest);
    }
  }

  setPower(on: boolean) {
    this.powered = on;
    this.options.onPower(on);
    this.wake();
  }

  private hover(guest: number | null) {
    if (this.hovered !== guest) {
      this.hovered = guest;
      this.wake();
    }
  }

  // ---------- motion ----------

  private newPulse(outward: boolean) {
    return {
      from: outward ? 0 : 1,
      start: performance.now(),
      to: outward ? 1 : 0,
    };
  }

  private run(plug: PlugState, moves: Move[]) {
    plug.from.position.copy(plug.group.position);
    plug.from.turn.copy(plug.group.quaternion);
    plug.moves = moves;
    plug.spent = 0;
    this.wake();
  }

  private jump(plug: PlugState, position: Vector3, turn: Quaternion) {
    plug.moves = [];
    plug.group.position.copy(position);
    plug.group.quaternion.copy(turn);
    this.wake();
  }

  private advance(plug: PlugState, index: number, milliseconds: number) {
    const [move] = plug.moves;
    if (!move) {
      return;
    }
    plug.spent += milliseconds;
    const t = move.ease(Math.min(plug.spent / move.duration, 1));
    plug.group.position.lerpVectors(plug.from.position, move.position, t);
    plug.group.quaternion.slerpQuaternions(plug.from.turn, move.turn, t);
    if (plug.spent >= move.duration) {
      plug.moves.shift();
      plug.spent = 0;
      plug.from.position.copy(plug.group.position);
      plug.from.turn.copy(plug.group.quaternion);
      if (plug.moves.length === 0 && plug.socket !== null) {
        this.options.onChange(index, true);
      }
    }
  }

  private follow(plug: PlugState) {
    const { near } = plug.cord;
    near.at
      .set(0, CORD_EXIT.y, CORD_EXIT.z)
      .applyQuaternion(plug.group.quaternion)
      .add(plug.group.position);
    near.out.set(0, 0, 1).applyQuaternion(plug.group.quaternion);
  }

  private placeTape(plug: PlugState, lifted: boolean) {
    const spot = this.narrow ? TAPE_AT_NARROW : TAPE_AT;
    const at = plug.cord.pointAt(spot, new Vector3());
    const ahead = plug.cord.pointAt(spot + 0.02, new Vector3()).sub(at);
    const along = Math.atan2(ahead.x, ahead.z);
    plug.tape.position.copy(at);
    plug.tape.position.y += lifted ? 0.1 : 0;
    // Follow the cord a little, but keep the name readable.
    const facing = this.narrow ? 1.35 : -0.17;
    // On a phone the cords run sideways, so the tape hangs along them.
    const straight = this.narrow ? facing - Math.PI / 2 : facing;
    const lean = Math.max(-0.35, Math.min(0.35, along - straight)) * 0.6;
    plug.tape.rotation.set(0, facing + lean, 0);
    plug.tape.rotateX(this.narrow ? 0.12 : 0.3);
  }

  private pulseAt(cord: Cord, pulse: PlugState["pulse"], now: number) {
    if (!pulse) {
      return null;
    }
    const t = (now - pulse.start) / PULSE_MS;
    if (t >= 1) {
      cord.setPulse(null, 0);
      return null;
    }
    const at = pulse.from + (pulse.to - pulse.from) * smooth(t);
    cord.setPulse(at, this.dark ? 2.4 : 1.1);
    return pulse;
  }

  private lights(now: number) {
    const lit = new Map<number, number>();
    this.plugs.forEach((plug, index) => {
      if (plug.socket !== null && plug.moves.length === 0) {
        const blink = this.busy.has(index)
          ? 0.35 + 0.65 * Math.abs(Math.sin(now / 130))
          : 1;
        lit.set(plug.socket, blink);
      }
    });
    this.strip.leds.forEach((led, socket) => {
      const level = this.powered ? (lit.get(socket) ?? 0) : 0;
      led.emissiveIntensity = level * (this.dark ? 3.2 : 1.7);
      led.color.set(level > 0 ? "#1d9c4c" : "#8d9189");
    });
    const { rocker } = this.strip;
    const goal = this.powered ? 0.12 : -0.12;
    this.rockerAngle += (goal - this.rockerAngle) * 0.35;
    rocker.rotation.x = this.rockerAngle;
    let glow = 0.02;
    if (this.powered) {
      glow = this.dark ? 1.1 : 0.4;
    }
    rocker.material.emissiveIntensity = glow;
  }

  private readonly fail = () => {
    if (this.failed) {
      return;
    }
    this.failed = true;
    cancelAnimationFrame(this.frame);
    this.hands.abort();
    this.renderer.dispose();
    this.options.onFail();
  };

  wake() {
    this.quietFor = 0;
    if (this.frame === 0 && this.visible && !this.failed) {
      this.last = performance.now();
      this.frame = requestAnimationFrame(this.tick);
    }
  }

  private readonly tick = (now: number) => {
    this.frame = 0;
    try {
      this.draw(now);
    } catch (error) {
      console.error(error);
      this.fail();
    }
  };

  private draw(now: number) {
    const elapsed = Math.min(now - this.last, 50);
    this.last = now;
    let fastest = 0;
    this.plugs.forEach((plug, index) => {
      this.advance(plug, index, elapsed);
      this.follow(plug);
      fastest = Math.max(fastest, plug.cord.simulate(elapsed / 1000));
      plug.cord.draw();
      plug.pulse = this.pulseAt(plug.cord, plug.pulse, now);
      this.placeTape(plug, this.hovered === index);
      if (plug.moves.length > 0 || plug.pulse) {
        fastest = 1;
      }
    });
    fastest = Math.max(fastest, this.appCord.simulate(elapsed / 1000));
    this.appCord.draw();
    this.appPulse = this.pulseAt(this.appCord, this.appPulse, now);
    this.lights(now);
    this.renderer.render(this.scene, this.camera);

    const moving =
      fastest > 0.0004 || this.appPulse !== null || this.busy.size > 0;
    this.quietFor = moving ? 0 : this.quietFor + 1;
    // Nothing moves, nothing renders.
    if (this.visible && this.quietFor < 40) {
      this.frame = requestAnimationFrame(this.tick);
    }
  }
}
