/**
 * The hardware on the table: a Brazilian power strip ("filtro de linha") with
 * NBR 14136 sockets, the plugs that fit it, and the masking tape people write
 * their names on. One unit is about 3 cm.
 */
import {
  BoxGeometry,
  CanvasTexture,
  CircleGeometry,
  Color,
  CylinderGeometry,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Path,
  PlaneGeometry,
  Shape,
  ShapeGeometry,
  SphereGeometry,
  SRGBColorSpace,
} from "three";

export const SOCKETS = [-3.95, -2.3, -0.65, 1, 2.65];
export const STRIP = { depth: 2.3, height: 0.66, length: 10.9 };
export const CORD_RADIUS = 0.115;
/** Plug origin height when it is all the way in. */
export const SEATED = 0.3;
const RECESS = 0.4;
const PIN_SPREAD = 0.43;

/** The outline of the Brazilian socket, long axis on y, centred on `at`. */
const hexagon = <T extends Path>(
  path: T,
  long: number,
  short: number,
  at = 0
): T => {
  const flat = long - short * 0.62;
  path.moveTo(at + short, -flat);
  path.lineTo(at + short, flat);
  path.lineTo(at + short * 0.42, long);
  path.lineTo(at - short * 0.42, long);
  path.lineTo(at - short, flat);
  path.lineTo(at - short, -flat);
  path.lineTo(at - short * 0.42, -long);
  path.lineTo(at + short * 0.42, -long);
  path.closePath();
  return path;
};

const roundedRect = (width: number, height: number, radius: number) => {
  const shape = new Shape();
  const x = width / 2;
  const y = height / 2;
  shape.moveTo(-x + radius, -y);
  shape.lineTo(x - radius, -y);
  shape.absarc(x - radius, -y + radius, radius, -Math.PI / 2, 0, false);
  shape.lineTo(x, y - radius);
  shape.absarc(x - radius, y - radius, radius, 0, Math.PI / 2, false);
  shape.lineTo(-x + radius, y);
  shape.absarc(-x + radius, y - radius, radius, Math.PI / 2, Math.PI, false);
  shape.lineTo(-x, -y + radius);
  shape.absarc(-x + radius, -y + radius, radius, Math.PI, Math.PI * 1.5, false);
  return shape;
};

const paint = (
  width: number,
  height: number,
  draw: (context: CanvasRenderingContext2D) => void
) => {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (context) {
    draw(context);
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
};

export interface Strip {
  body: MeshPhysicalMaterial;
  group: Group;
  leds: MeshStandardMaterial[];
  mark: MeshBasicMaterial;
  rocker: Mesh<BoxGeometry, MeshPhysicalMaterial>;
}

export const buildStrip = (): Strip => {
  const group = new Group();
  const body = new MeshPhysicalMaterial({
    clearcoat: 0.3,
    clearcoatRoughness: 0.55,
    color: "#f4f3ee",
    roughness: 0.5,
  });

  const outline = roundedRect(STRIP.length - 0.16, STRIP.depth - 0.16, 0.5);
  for (const x of SOCKETS) {
    const hole = hexagon(new Path(), 0.86, 0.56, x);
    outline.holes.push(hole);
  }
  const shell = new Mesh(
    new ExtrudeGeometry(outline, {
      bevelEnabled: true,
      bevelSegments: 6,
      bevelSize: 0.08,
      bevelThickness: 0.08,
      curveSegments: 20,
      depth: STRIP.height - 0.16,
    }).rotateX(-Math.PI / 2),
    body
  );
  shell.position.y = 0.08;
  shell.castShadow = true;
  shell.receiveShadow = true;
  group.add(shell);

  const well = new MeshStandardMaterial({ color: "#d3d2cb", roughness: 0.75 });
  const hole = new MeshBasicMaterial({ color: "#16171a" });
  const leds: MeshStandardMaterial[] = [];
  for (const x of SOCKETS) {
    const floor = new Mesh(
      new ShapeGeometry(hexagon(new Shape(), 0.95, 0.65)).rotateX(-Math.PI / 2),
      well
    );
    floor.position.set(x, STRIP.height - RECESS, 0);
    floor.receiveShadow = true;
    group.add(floor);
    for (const [dx, dz] of [
      [0, -PIN_SPREAD],
      [0.13, 0],
      [0, PIN_SPREAD],
    ]) {
      const dot = new Mesh(
        new CircleGeometry(0.125, 24).rotateX(-Math.PI / 2),
        hole
      );
      dot.position.set(x + dx, STRIP.height - RECESS + 0.004, dz);
      group.add(dot);
    }
    const led = new MeshStandardMaterial({
      color: "#8d9189",
      emissive: new Color("#27d267"),
      emissiveIntensity: 0,
      roughness: 0.35,
    });
    const lens = new Mesh(new SphereGeometry(0.085, 20, 12), led);
    lens.scale.y = 0.55;
    lens.position.set(x + 0.825, STRIP.height, 0.78);
    group.add(lens);
    leds.push(led);
  }

  const bezel = new Mesh(
    new ExtrudeGeometry(roundedRect(0.92, 1.12, 0.12), {
      bevelSize: 0.03,
      bevelThickness: 0.03,
      depth: 0.03,
    }).rotateX(-Math.PI / 2),
    new MeshStandardMaterial({ color: "#26282b", roughness: 0.6 })
  );
  bezel.position.set(4.42, STRIP.height, -0.36);
  bezel.receiveShadow = true;
  group.add(bezel);
  const rocker = new Mesh(
    new BoxGeometry(0.74, 0.3, 0.94, 1, 1, 1),
    new MeshPhysicalMaterial({
      clearcoat: 0.6,
      color: "#d8251c",
      emissive: new Color("#ff2a12"),
      emissiveIntensity: 0.35,
      roughness: 0.3,
    })
  );
  rocker.position.set(4.42, STRIP.height + 0.05, -0.36);
  rocker.castShadow = true;
  group.add(rocker);

  const mark = new MeshBasicMaterial({
    map: paint(512, 160, (c) => {
      c.fillStyle = "#1b1d20";
      c.font = '750 118px "Archivo Variable", sans-serif';
      c.fontStretch = "expanded";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText("gambi", 256, 74);
    }),
    transparent: true,
  });
  const print = new Mesh(
    new PlaneGeometry(1.5, 0.47).rotateX(-Math.PI / 2),
    mark
  );
  print.position.set(4.36, STRIP.height + 0.006, 0.72);
  group.add(print);

  return { body, group, leds, mark, rocker };
};

/** Local axes: pins point down (-y), the cord leaves towards +z. */
export const buildPlug = (color: Color) => {
  const group = new Group();
  const rubber = new MeshPhysicalMaterial({
    clearcoat: 0.2,
    clearcoatRoughness: 0.6,
    color,
    roughness: 0.52,
  });
  const metal = new MeshStandardMaterial({
    color: "#d9d4c4",
    metalness: 1,
    roughness: 0.28,
  });

  const shell = new Mesh(
    new ExtrudeGeometry(hexagon(new Shape(), 0.7, 0.4), {
      bevelEnabled: true,
      bevelSegments: 5,
      bevelSize: 0.1,
      bevelThickness: 0.1,
      depth: 0.72,
    }).rotateX(-Math.PI / 2),
    rubber
  );
  shell.position.y = 0.1;
  group.add(shell);

  // Finger grip on top and the ribbed sleeve the cord comes out of.
  const grip = new Mesh(
    new ExtrudeGeometry(hexagon(new Shape(), 0.42, 0.15), {
      bevelSegments: 3,
      bevelSize: 0.05,
      bevelThickness: 0.05,
      depth: 0.05,
    }).rotateX(-Math.PI / 2),
    rubber
  );
  grip.position.y = 0.92;
  group.add(grip);
  for (let i = 0; i < 5; i++) {
    const rib = new Mesh(
      new CylinderGeometry(
        0.235 - i * 0.02,
        0.235 - i * 0.02,
        0.09,
        20
      ).rotateX(Math.PI / 2),
      rubber
    );
    rib.position.set(0, 0.52, 0.84 + i * 0.115);
    group.add(rib);
  }
  const sleeve = new Mesh(
    new CylinderGeometry(0.13, 0.18, 0.6, 20).rotateX(Math.PI / 2),
    rubber
  );
  sleeve.position.set(0, 0.52, 1.05);
  group.add(sleeve);

  for (const [x, z] of [
    [0, -PIN_SPREAD],
    [0.13, 0],
    [0, PIN_SPREAD],
  ]) {
    const pin = new Mesh(new CylinderGeometry(0.085, 0.085, 0.62, 16), metal);
    pin.position.set(x, -0.28, z);
    group.add(pin);
  }
  group.traverse((child) => {
    child.castShadow = true;
    child.receiveShadow = true;
  });
  return { group, rubber };
};

/** Where the cord starts, in plug space. */
export const CORD_EXIT = { y: 0.52, z: 1.34 };

/** A folded strip of masking tape with a name on it. */
export const buildTape = (name: string, tool: string, seed: number) => {
  const width = 580;
  const height = 270;
  const texture = paint(width, height, (c) => {
    c.beginPath();
    c.moveTo(0, 6);
    c.lineTo(width - 22, 4);
    // Torn end.
    const teeth = 9;
    for (let i = 0; i <= teeth; i++) {
      const jag = ((i * 37 + seed * 53) % 17) + (i % 2) * 12;
      c.lineTo(width - 30 + jag, 4 + ((height - 10) * i) / teeth);
    }
    c.lineTo(0, height - 4);
    c.closePath();
    c.fillStyle = "#fdfcf7";
    c.fill();
    c.clip();
    for (let i = 0; i < 90; i++) {
      const y = (i * 71 + seed * 13) % height;
      c.fillStyle = i % 2 ? "rgb(30 34 44 / 0.035)" : "rgb(255 255 255 / 0.4)";
      c.fillRect(0, y, width, 1 + (i % 3));
    }
    c.fillStyle = "#1c1c22";
    c.textBaseline = "middle";
    c.save();
    c.translate(84, 92);
    c.rotate(((seed % 3) - 1) * 0.018);
    c.font = '164px "Covered By Your Grace", cursive';
    c.fillText(name, 0, 6);
    c.restore();
    c.font = '650 60px "Archivo Variable", sans-serif';
    c.fillStyle = "#1c1c22";
    c.fillText(tool, 96, 208);
  });
  const material = new MeshStandardMaterial({
    alphaTest: 0.5,
    map: texture,
    roughness: 0.85,
    side: DoubleSide,
  });
  const geometry = new PlaneGeometry(1.74, 0.81, 12, 1);
  const position = geometry.getAttribute("position");
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i) + 0.87;
    position.setX(i, x);
    // The free end lifts a little off the table.
    position.setZ(i, 0.02 + (x / 1.74) ** 2 * 0.12);
  }
  geometry.computeVertexNormals();
  const flag = new Mesh(geometry.rotateX(-Math.PI / 2), material);
  flag.castShadow = true;
  flag.receiveShadow = true;
  const wrap = new Mesh(
    new CylinderGeometry(0.15, 0.15, 0.81, 18, 1, true).rotateX(Math.PI / 2),
    new MeshStandardMaterial({ color: "#fdfcf7", roughness: 0.85 })
  );
  wrap.castShadow = true;
  const group = new Group();
  group.add(flag, wrap);
  return group;
};

/** Folds the tape across the cord, or along it when the cord runs sideways. */
export const hangTape = (tape: Group, along: boolean) => {
  const [flag, wrap] = tape.children;
  if (along) {
    flag.position.set(-0.87, 0.02, 0.44);
    wrap.rotation.y = Math.PI / 2;
    wrap.scale.set(1, 1, 1.74 / 0.81);
    tape.scale.setScalar(1.3);
  } else {
    flag.position.set(0, 0, 0);
    wrap.rotation.y = 0;
    wrap.scale.set(1, 1, 1);
    tape.scale.setScalar(1);
  }
};
