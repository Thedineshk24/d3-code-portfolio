import * as THREE from "three";
import type { HeroSchematicNodeSpec } from "@/types/portfolio";

export interface HeroWebGlPalette {
  readonly wall: string;
  readonly floor: string;
  readonly accent: string;
  readonly accentCyan: string;
  readonly surface: string;
  readonly text: string;
}

export interface HeroWebGlStageHandle {
  readonly canvas: HTMLCanvasElement;
  setPointer(nx: number, ny: number): void;
  setScrollProgress(progress: number): void;
  setReducedMotion(value: boolean): void;
  setPalette(palette: HeroWebGlPalette): void;
  resize(width: number, height: number): void;
  start(): void;
  stop(): void;
  dispose(): void;
  renderStatic(): void;
}

function color(value: string, fallback: string): THREE.Color {
  try {
    return new THREE.Color(value);
  } catch {
    return new THREE.Color(fallback);
  }
}

function makeNoiseTexture(size = 256, intensity = 0.12): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return new THREE.CanvasTexture(canvas);
  }
  const image = ctx.createImageData(size, size);
  for (let i = 0; i < image.data.length; i += 4) {
    const n = 220 + Math.floor((Math.random() - 0.5) * 255 * intensity);
    image.data[i] = n;
    image.data[i + 1] = n;
    image.data[i + 2] = n;
    image.data[i + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.needsUpdate = true;
  return texture;
}

function makeUiPanelTexture(accentHex: string, cyanHex: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 360;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#2a2238";
  ctx.fillRect(0, 0, 512, 360);
  ctx.fillStyle = "#3a314d";
  ctx.fillRect(0, 0, 512, 42);
  ctx.fillStyle = accentHex;
  ctx.beginPath();
  ctx.arc(28, 21, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = cyanHex;
  ctx.beginPath();
  ctx.arc(48, 21, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#4a425c";
  ctx.fillRect(72, 16, 120, 10);
  ctx.fillStyle = "#2c243c";
  ctx.fillRect(24, 70, 140, 250);
  ctx.fillStyle = "#352c48";
  for (let i = 0; i < 6; i += 1) {
    ctx.fillRect(40, 92 + i * 34, 108, 18);
  }
  ctx.fillStyle = "#2a2238";
  ctx.fillRect(180, 70, 308, 160);
  ctx.strokeStyle = cyanHex;
  ctx.globalAlpha = 0.55;
  ctx.lineWidth = 2;
  ctx.strokeRect(196, 90, 276, 120);
  ctx.globalAlpha = 1;
  ctx.fillStyle = accentHex;
  ctx.globalAlpha = 0.35;
  ctx.fillRect(210, 110, 90, 14);
  ctx.fillRect(210, 136, 160, 10);
  ctx.fillRect(210, 158, 120, 10);
  ctx.globalAlpha = 1;
  ctx.fillStyle = "#2a2238";
  ctx.fillRect(180, 250, 148, 70);
  ctx.fillRect(340, 250, 148, 70);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function roundedPlane(width: number, height: number, radius: number) {
  const shape = new THREE.Shape();
  const w = width / 2;
  const h = height / 2;
  const r = Math.min(radius, w, h);
  shape.moveTo(-w + r, -h);
  shape.lineTo(w - r, -h);
  shape.quadraticCurveTo(w, -h, w, -h + r);
  shape.lineTo(w, h - r);
  shape.quadraticCurveTo(w, h, w - r, h);
  shape.lineTo(-w + r, h);
  shape.quadraticCurveTo(-w, h, -w, h - r);
  shape.lineTo(-w, -h + r);
  shape.quadraticCurveTo(-w, -h, -w + r, -h);
  return new THREE.ShapeGeometry(shape);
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
    alpha: false,
    powerPreference: "high-performance",
  });
  renderer.setClearColor(color(palette.wall, "#1a1030"), 1);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
  camera.position.set(0, 1.35, 8.6);

  const root = new THREE.Group();
  scene.add(root);

  const ambient = new THREE.AmbientLight(0xffffff, 0.55);
  scene.add(ambient);
  const key = new THREE.DirectionalLight(0xfff2e8, 1.15);
  key.position.set(-3.5, 5.5, 4);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0x8fd9ff, 0.35);
  fill.position.set(4, 2, 2);
  scene.add(fill);
  const lampLight = new THREE.PointLight(color(palette.accent, "#ff4db8"), 1.4, 8, 2);
  lampLight.position.set(2.6, 2.1, 1.2);
  scene.add(lampLight);

  const noise = makeNoiseTexture(256, 0.18);

  const wallMat = new THREE.MeshStandardMaterial({
    color: color(palette.wall, "#1a1030"),
    roughness: 0.92,
    metalness: 0.02,
    map: noise.clone(),
  });
  wallMat.map!.repeat.set(4, 3);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(22, 12), wallMat);
  wall.position.set(0, 2.2, -2.8);
  root.add(wall);

  const floorMat = new THREE.MeshStandardMaterial({
    color: color(palette.floor, "#ddd4c6"),
    roughness: 0.86,
    metalness: 0.0,
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(22, 14), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, -1.55, 1.2);
  root.add(floor);

  function shadowDisc(x: number, z: number, scale = 1) {
    const mat = new THREE.MeshBasicMaterial({
      color: 0x000000,
      transparent: true,
      opacity: 0.09,
    });
    const mesh = new THREE.Mesh(new THREE.CircleGeometry(0.55 * scale, 32), mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, -1.52, z);
    root.add(mesh);
  }

  const panelGroup = new THREE.Group();
  panelGroup.position.set(-2.55, -0.45, 0.55);
  root.add(panelGroup);
  shadowDisc(-2.55, 0.6, 1.35);

  const panelTexture = makeUiPanelTexture(
    `#${color(palette.accent, "#ff4db8").getHexString()}`,
    `#${color(palette.accentCyan, "#36f9f6").getHexString()}`,
  );

  const panelSpecs = [
    { y: 0.95, z: 0.05, rotY: -0.22, scale: 1.05, opacity: 0.98 },
    { y: 0.35, z: 0.28, rotY: -0.08, scale: 0.94, opacity: 0.9 },
    { y: -0.2, z: 0.5, rotY: 0.1, scale: 0.84, opacity: 0.82 },
  ];
  for (const spec of panelSpecs) {
    const geo = roundedPlane(1.7 * spec.scale, 1.15 * spec.scale, 0.08);
    const mat = new THREE.MeshStandardMaterial({
      map: panelTexture,
      roughness: 0.45,
      metalness: 0.05,
      transparent: true,
      opacity: spec.opacity,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(0, spec.y, spec.z);
    mesh.rotation.y = spec.rotY;
    mesh.rotation.x = -0.08;
    panelGroup.add(mesh);

    const rim = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.PlaneGeometry(1.68 * spec.scale, 1.13 * spec.scale)),
      new THREE.LineBasicMaterial({
        color: color(palette.accentCyan, "#36f9f6"),
        transparent: true,
        opacity: 0.28,
      }),
    );
    rim.position.copy(mesh.position);
    rim.position.z += 0.01;
    rim.rotation.copy(mesh.rotation);
    panelGroup.add(rim);
  }

  const sculpture = new THREE.Group();
  sculpture.position.set(0.15, -0.55, 1.05);
  sculpture.scale.setScalar(0.82);
  root.add(sculpture);
  shadowDisc(0.15, 1.05, 0.95);

  const pedestal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.72, 0.82, 0.16, 48),
    new THREE.MeshStandardMaterial({
      color: color(palette.surface, "#2a2238"),
      roughness: 0.55,
      metalness: 0.15,
    }),
  );
  pedestal.position.set(0, -1.35, 0);
  sculpture.add(pedestal);

  const nodePositions = [
    new THREE.Vector3(0, 0.35, 0),
    new THREE.Vector3(-0.72, 0.95, 0.12),
    new THREE.Vector3(0.74, 0.92, 0.08),
    new THREE.Vector3(-0.68, -0.25, 0.18),
    new THREE.Vector3(0.7, -0.22, 0.15),
  ];
  const nodeMats: THREE.MeshStandardMaterial[] = [];
  nodes.slice(0, 5).forEach((_, index) => {
    const isCore = index === 0;
    const mat = new THREE.MeshStandardMaterial({
      color: color(
        isCore ? palette.accent : palette.accentCyan,
        isCore ? "#ff4db8" : "#36f9f6",
      ),
      roughness: 0.28,
      metalness: 0.35,
      emissive: color(
        isCore ? palette.accent : palette.accentCyan,
        isCore ? "#ff4db8" : "#36f9f6",
      ),
      emissiveIntensity: isCore ? 0.35 : 0.18,
    });
    nodeMats.push(mat);
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(isCore ? 0.11 : 0.075, 24, 24),
      mat,
    );
    mesh.position.copy(nodePositions[index]!);
    sculpture.add(mesh);

    const halo = new THREE.Mesh(
      new THREE.RingGeometry(isCore ? 0.16 : 0.11, isCore ? 0.185 : 0.13, 32),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.14,
        side: THREE.DoubleSide,
      }),
    );
    halo.position.copy(nodePositions[index]!);
    halo.position.z += 0.02;
    sculpture.add(halo);
  });

  const edgePairs: Array<[number, number]> = [
    [0, 1],
    [0, 2],
    [0, 3],
    [0, 4],
    [1, 2],
    [3, 4],
  ];
  const lineMat = new THREE.LineBasicMaterial({
    color: color(palette.accentCyan, "#36f9f6"),
    transparent: true,
    opacity: 0.55,
  });
  for (const [a, b] of edgePairs) {
    const geom = new THREE.BufferGeometry().setFromPoints([
      nodePositions[a]!,
      nodePositions[b]!,
    ]);
    sculpture.add(new THREE.Line(geom, lineMat));
  }

  const lamp = new THREE.Group();
  lamp.position.set(2.7, -0.35, 0.75);
  root.add(lamp);
  shadowDisc(2.7, 0.75, 0.85);

  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.035, 0.045, 2.35, 16),
    new THREE.MeshStandardMaterial({
      color: "#cfc6b8",
      roughness: 0.4,
      metalness: 0.5,
    }),
  );
  stem.position.y = -0.25;
  lamp.add(stem);

  const shadeMat = new THREE.MeshStandardMaterial({
    color: color(palette.accent, "#ff4db8"),
    roughness: 0.35,
    metalness: 0.1,
    emissive: color(palette.accent, "#ff4db8"),
    emissiveIntensity: 0.45,
    side: THREE.DoubleSide,
  });
  const shade = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.52, 32, 1, true), shadeMat);
  shade.position.y = 1.05;
  shade.rotation.x = Math.PI;
  lamp.add(shade);

  const bulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.09, 16, 16),
    new THREE.MeshBasicMaterial({
      color: color(palette.accent, "#ff4db8"),
      transparent: true,
      opacity: 0.85,
    }),
  );
  bulb.position.y = 0.82;
  lamp.add(bulb);

  const grainOverlay = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.MeshBasicMaterial({
      map: makeNoiseTexture(128, 0.55),
      transparent: true,
      opacity: 0.045,
      depthTest: false,
    }),
  );
  grainOverlay.frustumCulled = false;
  camera.add(grainOverlay);
  grainOverlay.position.z = -0.75;
  scene.add(camera);

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let scroll = 0;
  let scrollTarget = 0;
  let reducedMotion = false;
  let running = false;
  let raf = 0;
  let startMs = 0;
  let lastMs = 0;
  const wallBase = color(palette.wall, "#1a1030");

  function applyPalette(next: HeroWebGlPalette) {
    palette = next;
    wallBase.copy(color(next.wall, "#1a1030"));
    renderer.setClearColor(wallBase, 1);
    wallMat.color.copy(wallBase);
    floorMat.color = color(next.floor, "#ddd4c6");
    shadeMat.color = color(next.accent, "#ff4db8");
    shadeMat.emissive = color(next.accent, "#ff4db8");
    lampLight.color = color(next.accent, "#ff4db8");
    lineMat.color = color(next.accentCyan, "#36f9f6");
    nodeMats.forEach((mat, index) => {
      const hex = index === 0 ? next.accent : next.accentCyan;
      mat.color = color(hex, index === 0 ? "#ff4db8" : "#36f9f6");
      mat.emissive = color(hex, index === 0 ? "#ff4db8" : "#36f9f6");
    });
  }

  function renderFrame(nowMs: number) {
    const dt = Math.min(Math.max((nowMs - lastMs) / 1000, 0), 0.033);
    lastMs = nowMs;
    const time = startMs === 0 ? 0 : (nowMs - startMs) / 1000;

    if (!reducedMotion) {
      pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 3.8);
      pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 3.8);
      scroll += (scrollTarget - scroll) * Math.min(1, dt * 3.2);

      const dive = scroll * 1.35;
      camera.position.x = pointer.x * 0.45;
      camera.position.y = 1.35 - dive * 0.45 + pointer.y * 0.18;
      camera.position.z = 8.6 - dive * 2.2;
      camera.lookAt(pointer.x * 0.2, 0.55 + scroll * 0.15, 0);

      root.rotation.y = pointer.x * 0.06;
      panelGroup.position.y = -0.05 + Math.sin(time * 0.6) * 0.03;
      panelGroup.rotation.y = -0.08 + pointer.x * 0.04;
      sculpture.rotation.y = Math.sin(time * 0.35) * 0.1 + pointer.x * 0.05;
      lamp.rotation.z = Math.sin(time * 0.45) * 0.03;
      bulb.scale.setScalar(1 + Math.sin(time * 2.1) * 0.08);
      lampLight.intensity = 1.25 + Math.sin(time * 2.1) * 0.2;

      wallMat.color.copy(wallBase).lerp(color(palette.accent, "#ff4db8"), scroll * 0.12);
    } else {
      camera.position.set(0, 1.35, 8.6);
      camera.lookAt(0, 0.55, 0);
      root.rotation.set(0, 0, 0);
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
    setScrollProgress(progress) {
      scrollTarget = THREE.MathUtils.clamp(progress, 0, 1);
    },
    setReducedMotion(value) {
      reducedMotion = value;
      if (value) {
        pointer.x = 0;
        pointer.y = 0;
        pointer.tx = 0;
        pointer.ty = 0;
        scroll = 0;
        scrollTarget = 0;
      }
    },
    setPalette(next) {
      applyPalette(next);
    },
    resize(width, height) {
      renderer.setSize(Math.max(1, width), Math.max(1, height), false);
      camera.aspect = Math.max(1, width) / Math.max(1, height);
      camera.updateProjectionMatrix();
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
        if (
          obj instanceof THREE.Mesh ||
          obj instanceof THREE.LineSegments ||
          obj instanceof THREE.Line
        ) {
          obj.geometry.dispose();
          const material = obj.material;
          const mats = Array.isArray(material) ? material : [material];
          for (const mat of mats) {
            if ("map" in mat && mat.map) {
              mat.map.dispose();
            }
            mat.dispose();
          }
        }
      });
      noise.dispose();
      panelTexture.dispose();
      renderer.dispose();
    },
  };
}

export function readHeroWebGlPalette(
  root: HTMLElement = document.documentElement,
): HeroWebGlPalette {
  const styles = getComputedStyle(root);
  const read = (name: string, fallback: string) =>
    styles.getPropertyValue(name).trim() || fallback;

  // Systems Studio world: bold flat wall + bone floor (method from human-md, own palette).
  return {
    wall: read("--bg", "#1a1030"),
    floor: "#ddd4c6",
    accent: read("--accent", "#ff4db8"),
    accentCyan: read("--accent-cyan", "#36f9f6"),
    surface: read("--surface", "#2a2238"),
    text: read("--text", "#f5f2ff"),
  };
}
