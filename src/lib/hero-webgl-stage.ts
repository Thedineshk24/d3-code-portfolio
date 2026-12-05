import * as THREE from "three";
import type { HeroSchematicNodeSpec } from "@/types/portfolio";

export interface HeroWebGlPalette {
  readonly bg: string;
  readonly surface: string;
  readonly accent: string;
  readonly accentCyan: string;
  readonly text: string;
  readonly muted: string;
}

export interface HeroWebGlStageHandle {
  readonly canvas: HTMLCanvasElement;
  setPointer(nx: number, ny: number): void;
  setReducedMotion(value: boolean): void;
  setPalette(palette: HeroWebGlPalette): void;
  resize(width: number, height: number): void;
  start(): void;
  stop(): void;
  dispose(): void;
  renderStatic(): void;
}

function cssColor(hexOrCss: string, fallback: string): THREE.Color {
  try {
    return new THREE.Color(hexOrCss);
  } catch {
    return new THREE.Color(fallback);
  }
}

function roundedRectShape(width: number, height: number, radius: number) {
  const w = width / 2;
  const h = height / 2;
  const r = Math.min(radius, w, h);
  const shape = new THREE.Shape();
  shape.moveTo(-w + r, -h);
  shape.lineTo(w - r, -h);
  shape.quadraticCurveTo(w, -h, w, -h + r);
  shape.lineTo(w, h - r);
  shape.quadraticCurveTo(w, h, w - r, h);
  shape.lineTo(-w + r, h);
  shape.quadraticCurveTo(-w, h, -w, h - r);
  shape.lineTo(-w, -h + r);
  shape.quadraticCurveTo(-w, -h, -w + r, -h);
  return shape;
}

function makeUiCard(
  width: number,
  height: number,
  fill: THREE.Color,
  edge: THREE.Color,
  opacity = 0.92,
) {
  const group = new THREE.Group();
  const geom = new THREE.ShapeGeometry(roundedRectShape(width, height, 0.08));
  const mat = new THREE.MeshBasicMaterial({
    color: fill,
    transparent: true,
    opacity,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(geom, mat);
  group.add(mesh);

  const edgeGeom = new THREE.EdgesGeometry(
    new THREE.PlaneGeometry(width * 0.96, height * 0.92),
  );
  const edgeMat = new THREE.LineBasicMaterial({
    color: edge,
    transparent: true,
    opacity: 0.55,
  });
  const edges = new THREE.LineSegments(edgeGeom, edgeMat);
  edges.position.z = 0.01;
  group.add(edges);
  return group;
}

export function createHeroWebGlStage(params: {
  canvas: HTMLCanvasElement;
  nodes: readonly HeroSchematicNodeSpec[];
  palette: HeroWebGlPalette;
}): HeroWebGlStageHandle {
  const { canvas, nodes } = params;
  let palette = params.palette;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 40);
  camera.position.set(0.55, 0.4, 6.8);

  const root = new THREE.Group();
  // Bias the stage to the right so Quiet type can own the left half.
  root.position.set(1.85, 0.1, 0);
  scene.add(root);

  const room = new THREE.Group();
  root.add(room);

  const wallMat = new THREE.MeshBasicMaterial({
    color: cssColor(palette.bg, "#121018"),
    transparent: true,
    opacity: 0.96,
  });
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(14, 8), wallMat);
  wall.position.set(0, 0.6, -2.4);
  room.add(wall);

  const floorMat = new THREE.MeshBasicMaterial({
    color: cssColor(palette.surface, "#1a1624"),
    transparent: true,
    opacity: 0.9,
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 8), floorMat);
  floor.rotation.x = -Math.PI / 2.15;
  floor.position.set(0, -1.55, 0.2);
  room.add(floor);

  // Soft vignette plane
  const vignette = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 10),
    new THREE.MeshBasicMaterial({
      color: 0x000000,
      transparent: true,
      opacity: 0.18,
    }),
  );
  vignette.position.z = -2.35;
  room.add(vignette);

  // Design-system totem — stacked UI frames
  const totem = new THREE.Group();
  totem.position.set(-0.85, -0.15, 0.15);
  root.add(totem);
  totem.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      const mat = obj.material as THREE.MeshBasicMaterial;
      if (mat.opacity !== undefined) {
        mat.opacity = Math.min(mat.opacity, 0.55);
      }
    }
  });

  const cardFill = cssColor(palette.surface, "#1f1934");
  const cardEdge = cssColor(palette.accentCyan, "#36f9f6");
  const stackSizes = [
    { w: 1.35, h: 0.85, y: 0.95, z: 0.05, rot: -0.08 },
    { w: 1.2, h: 0.72, y: 0.25, z: 0.18, rot: 0.04 },
    { w: 1.05, h: 0.62, y: -0.35, z: 0.32, rot: -0.03 },
    { w: 0.9, h: 0.5, y: -0.85, z: 0.45, rot: 0.06 },
  ];
  for (const size of stackSizes) {
    const card = makeUiCard(size.w, size.h, cardFill, cardEdge, 0.88);
    card.position.set(0, size.y, size.z);
    card.rotation.y = size.rot;
    card.rotation.x = -0.12;
    totem.add(card);
  }

  // Accent lamp
  const lamp = new THREE.Group();
  lamp.position.set(1.85, -0.05, 0.35);
  root.add(lamp);

  const stemMat = new THREE.MeshBasicMaterial({
    color: cssColor(palette.muted, "#8479ad"),
    transparent: true,
    opacity: 0.75,
  });
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 1.8, 10), stemMat);
  stem.position.y = -0.2;
  lamp.add(stem);

  const shadeMat = new THREE.MeshBasicMaterial({
    color: cssColor(palette.accent, "#ff7edb"),
    transparent: true,
    opacity: 0.92,
  });
  const shade = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.42, 18, 1, true), shadeMat);
  shade.position.y = 0.75;
  shade.rotation.x = Math.PI;
  lamp.add(shade);

  const glow = new THREE.Mesh(
    new THREE.SphereGeometry(0.12, 12, 12),
    new THREE.MeshBasicMaterial({
      color: cssColor(palette.accent, "#ff7edb"),
      transparent: true,
      opacity: 0.35,
    }),
  );
  glow.position.y = 0.55;
  lamp.add(glow);

  // Wire schematic sculpture from skill nodes
  const sculpture = new THREE.Group();
  sculpture.position.set(0.05, 0.05, 0.55);
  root.add(sculpture);

  const nodeMeshes: THREE.Mesh[] = [];
  const nodePositions: THREE.Vector3[] = [];
  const layout = [
    new THREE.Vector3(0, 0.15, 0),
    new THREE.Vector3(-0.85, 0.7, 0.15),
    new THREE.Vector3(0.85, 0.7, 0.1),
    new THREE.Vector3(-0.75, -0.55, 0.2),
    new THREE.Vector3(0.8, -0.5, 0.18),
  ];

  const activeNodes = nodes.slice(0, 5);
  activeNodes.forEach((node, index) => {
    const pos = layout[index] ?? new THREE.Vector3(0, 0, 0);
    nodePositions.push(pos.clone());
    const isCore = index === 0;
    const geo = new THREE.SphereGeometry(isCore ? 0.09 : 0.065, 16, 16);
    const mat = new THREE.MeshBasicMaterial({
      color: cssColor(
        isCore ? palette.accent : palette.accentCyan,
        isCore ? "#ff7edb" : "#36f9f6",
      ),
      transparent: true,
      opacity: 0.95,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(pos);
    mesh.userData.nodeId = node.id;
    sculpture.add(mesh);
    nodeMeshes.push(mesh);

    // Soft ring
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(isCore ? 0.14 : 0.1, isCore ? 0.16 : 0.12, 24),
      new THREE.MeshBasicMaterial({
        color: cssColor(palette.text, "#f5f2ff"),
        transparent: true,
        opacity: 0.18,
        side: THREE.DoubleSide,
      }),
    );
    ring.position.copy(pos);
    ring.position.z += 0.01;
    sculpture.add(ring);
  });

  const lineMat = new THREE.LineBasicMaterial({
    color: cssColor(palette.accentCyan, "#36f9f6"),
    transparent: true,
    opacity: 0.45,
  });
  const edgePairs: Array<[number, number]> = [
    [0, 1],
    [0, 2],
    [0, 3],
    [0, 4],
    [1, 2],
    [3, 4],
  ];
  for (const [a, b] of edgePairs) {
    if (!nodePositions[a] || !nodePositions[b]) continue;
    const points = [nodePositions[a], nodePositions[b]];
    const geom = new THREE.BufferGeometry().setFromPoints(points);
    sculpture.add(new THREE.Line(geom, lineMat));
  }

  // Pedestal under sculpture
  const pedestal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 0.62, 0.12, 24),
    new THREE.MeshBasicMaterial({
      color: cssColor(palette.surface, "#1f1934"),
      transparent: true,
      opacity: 0.85,
    }),
  );
  pedestal.position.set(0.05, -1.05, 0.55);
  root.add(pedestal);

  // Pointer parallax state
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let reducedMotion = false;
  let raf = 0;
  let running = false;
  let width = 1;
  let height = 1;
  let startMs = 0;
  let lastMs = 0;

  function applyPalette(next: HeroWebGlPalette) {
    palette = next;
    wallMat.color = cssColor(next.bg, "#121018");
    floorMat.color = cssColor(next.surface, "#1a1624");
    stemMat.color = cssColor(next.muted, "#8479ad");
    shadeMat.color = cssColor(next.accent, "#ff7edb");
    glow.material = new THREE.MeshBasicMaterial({
      color: cssColor(next.accent, "#ff7edb"),
      transparent: true,
      opacity: 0.35,
    });
    lineMat.color = cssColor(next.accentCyan, "#36f9f6");
    nodeMeshes.forEach((mesh, index) => {
      const mat = mesh.material as THREE.MeshBasicMaterial;
      mat.color = cssColor(
        index === 0 ? next.accent : next.accentCyan,
        index === 0 ? "#ff7edb" : "#36f9f6",
      );
    });
  }

  function renderFrame(nowMs: number) {
    const dt = Math.min(Math.max((nowMs - lastMs) / 1000, 0), 0.033);
    lastMs = nowMs;
    const time = startMs === 0 ? 0 : (nowMs - startMs) / 1000;
    if (!reducedMotion) {
      pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 4.2);
      pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 4.2);

      root.rotation.y = pointer.x * 0.1;
      root.rotation.x = pointer.y * 0.05;
      camera.position.x = 0.55 + pointer.x * 0.28;
      camera.position.y = 0.4 + pointer.y * 0.16;
      camera.lookAt(1.0, 0.15, 0);

      totem.position.y = -0.2 + Math.sin(time * 0.7) * 0.025;
      sculpture.rotation.y = Math.sin(time * 0.35) * 0.06;
      lamp.rotation.z = Math.sin(time * 0.5) * 0.025;
      glow.scale.setScalar(1 + Math.sin(time * 2.2) * 0.06);
    } else {
      root.rotation.set(0, 0, 0);
      camera.position.set(0.55, 0.4, 6.8);
      camera.lookAt(1.0, 0.15, 0);
    }

    renderer.render(scene, camera);
  }

  function loop(nowMs: number) {
    if (!running) return;
    renderFrame(nowMs);
    raf = window.requestAnimationFrame(loop);
  }

  return {
    canvas,
    setPointer(nx, ny) {
      pointer.tx = THREE.MathUtils.clamp(nx, -1, 1);
      pointer.ty = THREE.MathUtils.clamp(ny, -1, 1);
    },
    setReducedMotion(value) {
      reducedMotion = value;
      if (value) {
        pointer.x = 0;
        pointer.y = 0;
        pointer.tx = 0;
        pointer.ty = 0;
      }
    },
    setPalette(next) {
      applyPalette(next);
    },
    resize(nextWidth, nextHeight) {
      width = Math.max(1, nextWidth);
      height = Math.max(1, nextHeight);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      const isCompact = width < 820;
      // On narrow screens, float the stage into the empty upper band above copy.
      root.position.set(isCompact ? 0.55 : 1.85, isCompact ? 0.95 : 0.1, 0);
      root.scale.setScalar(isCompact ? 0.86 : 1);
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Line) {
          const material = obj.material;
          const mats = Array.isArray(material) ? material : [material];
          for (const mat of mats) {
            if ("opacity" in mat && typeof mat.opacity === "number") {
              mat.userData.baseOpacity ??= mat.opacity;
              mat.opacity = isCompact
                ? mat.userData.baseOpacity * 0.7
                : mat.userData.baseOpacity;
              mat.transparent = true;
            }
          }
        }
      });

      renderFrame(performance.now());
    },
    start() {
      if (running) return;
      running = true;
      const now = performance.now();
      startMs = now;
      lastMs = now;
      raf = window.requestAnimationFrame(loop);
    },
    stop() {
      running = false;
      window.cancelAnimationFrame(raf);
    },
    renderStatic() {
      renderFrame(performance.now());
    },
    dispose() {
      this.stop();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Line) {
          obj.geometry.dispose();
          const material = obj.material;
          if (Array.isArray(material)) {
            material.forEach((m) => m.dispose());
          } else {
            material.dispose();
          }
        }
      });
      renderer.dispose();
    },
  };
}

export function readHeroWebGlPalette(root: HTMLElement = document.documentElement): HeroWebGlPalette {
  const styles = getComputedStyle(root);
  const read = (name: string, fallback: string) =>
    styles.getPropertyValue(name).trim() || fallback;

  return {
    bg: read("--bg", "#121018"),
    surface: read("--surface", "#1f1934"),
    accent: read("--accent", "#ff7edb"),
    accentCyan: read("--accent-cyan", "#36f9f6"),
    text: read("--text", "#f5f2ff"),
    muted: read("--text-subtle", "#8479ad"),
  };
}
