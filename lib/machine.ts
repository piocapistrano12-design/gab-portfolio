import * as T from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { ramp } from './scroll';

export type Tag = { t: string; x: number; y: number; a: number; c?: string };

const CYAN = 0x22d3ee, GREEN = 0x34d399, RED = 0xff5f57;
type V3 = [number, number, number];

/** A PC, a small network and a server rack, drawn from code (no model files).
 *  `draw(progress, time)` poses everything for one scroll position; `turn` is the visitor's drag. */
export function createMachine(canvas: HTMLCanvasElement, small: boolean) {
  const gl = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  /* No graphics card: the browser draws in software, so use fewer pixels, no shadows and a plain light instead of reflections. Otherwise the page freezes for seconds. */
  const info = gl.getContext().getExtension('WEBGL_debug_renderer_info'), soft = !!info && /swiftshader|llvmpipe|software|basic render/i.test(gl.getContext().getParameter(info.UNMASKED_RENDERER_WEBGL));
  gl.toneMapping = T.ACESFilmicToneMapping; gl.toneMappingExposure = 1.15;
  gl.shadowMap.enabled = !small && !soft; gl.shadowMap.type = T.PCFShadowMap;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, 0.1, 60);
  let env: T.WebGLRenderTarget | null = null;
  if (soft) scene.add(new T.HemisphereLight(0xffffff, 0x8090b0, 2.4));
  else { const pm = new T.PMREMGenerator(gl), room = new RoomEnvironment(); env = pm.fromScene(room, 0.04); scene.environment = env.texture; scene.environmentIntensity = 0.6; pm.dispose(); room.dispose(); }

  const key = new T.DirectionalLight(0xffffff, 2.6); key.position.set(3.5, 6, 5); key.castShadow = !small && !soft;
  key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -0.0008; key.shadow.normalBias = 0.02;
  Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -3, near: 1, far: 18 });
  const rim = new T.DirectionalLight(0x7fe9ff, 2.2); rim.position.set(-5, 3, -4);
  const inside = new T.PointLight(CYAN, 5, 3.4, 1.6); inside.position.set(0.35, 1.55, 0.15);
  scene.add(key, rim, inside);

  /* materials */
  const std = (color: number, roughness: number, metalness: number, more: T.MeshStandardMaterialParameters = {}) => new T.MeshStandardMaterial({ color, roughness, metalness, ...more });
  const shell = std(0x222c49, 0.42, 0.75), dark = std(0x11172a, 0.55, 0.5), black = std(0x0b0f1c, 0.7, 0.2), steel = std(0xaab6d6, 0.3, 0.95), white = std(0xe4eaff, 0.45, 0.15);
  const glow = (c: number, i = 1) => new T.MeshStandardMaterial({ color: 0x05070f, emissive: c, emissiveIntensity: i, roughness: 1, envMapIntensity: 0, toneMapped: false }); // no tone mapping: keeps the exact cyan
  const led = glow(CYAN), ledG = glow(GREEN), badLed = glow(CYAN);
  const glass = new T.MeshStandardMaterial({ color: 0x9fdcf0, transparent: true, opacity: 0.13, roughness: 0.04, metalness: 0.2, envMapIntensity: 2.6, depthWrite: false });

  /* helpers */
  const mesh = (g: T.BufferGeometry, m: T.Material, p: V3 = [0, 0, 0], parent?: T.Object3D) => { const o = new T.Mesh(g, m); o.position.set(...p); o.castShadow = o.receiveShadow = true; parent?.add(o); return o; };
  const box = (w: number, h: number, d: number, m: T.Material, p: V3, parent: T.Object3D, r = 0.02) => mesh(r ? new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.1, h / 2.1, d / 2.1)) : new T.BoxGeometry(w, h, d), m, p, parent);
  const group = (p: V3 = [0, 0, 0], parent: T.Object3D = scene) => { const g = new T.Group(); g.position.set(...p); parent.add(g); return g; };

  const haloTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d')!, g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(34,211,238,.25)'); g.addColorStop(0.5, 'rgba(34,211,238,.42)'); g.addColorStop(1, 'rgba(34,211,238,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new T.CanvasTexture(c); })();
  const halo = new T.MeshBasicMaterial({ map: haloTex, transparent: true, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false }), haloG = new T.PlaneGeometry(1.15, 1.15);

  /* fan: faces +z; its rotor is kept so it can spin */
  const rotors: T.Object3D[] = [];
  const blade = (() => { const s = new T.Shape(); s.moveTo(0.05, -0.02); s.quadraticCurveTo(0.17, -0.09, 0.27, 0.0); s.quadraticCurveTo(0.26, 0.09, 0.2, 0.13); s.quadraticCurveTo(0.12, 0.05, 0.05, 0.05); return new T.ExtrudeGeometry(s, { depth: 0.012, bevelEnabled: false, curveSegments: 6 }); })();
  const ringG = new T.TorusGeometry(0.29, 0.016, 8, 48), hubG = new T.CylinderGeometry(0.075, 0.075, 0.05, 24).rotateX(Math.PI / 2);
  const fan = (parent: T.Object3D, p: V3, s = 1, lit: T.Material = led, frame = true) => {
    const f = group(p, parent); f.scale.setScalar(s);
    if (frame) { const o = new T.Shape(); o.moveTo(-0.33, -0.33); o.lineTo(0.33, -0.33); o.lineTo(0.33, 0.33); o.lineTo(-0.33, 0.33); const h = new T.Path(); h.absarc(0, 0, 0.3, 0, Math.PI * 2, true); o.holes.push(h); mesh(new T.ExtrudeGeometry(o, { depth: 0.07, bevelEnabled: false, curveSegments: 24 }), black, [0, 0, -0.035], f); }
    mesh(ringG, lit, [0, 0, 0.035], f).castShadow = false;
    if (lit === led) f.add(new T.Mesh(haloG, halo));
    const r = group([0, 0, 0], f); mesh(hubG, dark, [0, 0, 0.005], r);
    const bl = new T.InstancedMesh(blade, dark, 7), m = new T.Matrix4(), e = new T.Euler();
    for (let i = 0; i < 7; i++) { e.set(0.42, 0, (i / 7) * Math.PI * 2, 'ZYX'); m.makeRotationFromEuler(e); bl.setMatrixAt(i, m); }
    r.add(bl); rotors.push(r); return f;
  };

  /* motherboard picture: traces, pads and slots drawn once on a canvas */
  const boardTex = (() => {
    const c = document.createElement('canvas'); c.width = 512; c.height = 560; const x = c.getContext('2d')!;
    x.fillStyle = '#10182c'; x.fillRect(0, 0, 512, 560); x.lineWidth = 2;
    let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 90; i++) { x.strokeStyle = `rgba(${rnd() > 0.8 ? '34,211,238,.5' : '86,110,170,.45'})`; let px = rnd() * 512, py = rnd() * 560; x.beginPath(); x.moveTo(px, py); for (let k = 0; k < 3; k++) { const l = 20 + rnd() * 80, d = Math.floor(rnd() * 8) * Math.PI / 4; px += Math.cos(d) * l; py += Math.sin(d) * l; x.lineTo(px, py); } x.stroke(); x.fillStyle = 'rgba(163,190,240,.55)'; x.beginPath(); x.arc(px, py, 3, 0, 7); x.fill(); }
    x.fillStyle = '#080c18'; for (const y of [330, 430, 480]) x.fillRect(40, y, 330, 16);
    x.fillStyle = '#c3cffb'; x.font = '600 20px Sora, sans-serif'; x.fillText('GAB-01', 392, 540);
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
  })();

  /* ---- the PC: 2.3 long (x), 2.3 tall (y), 1.05 wide (z), glass on +z ---- */
  const pc = group();
  box(2.3, 0.07, 1.05, shell, [0, 0.12, 0], pc); box(2.3, 0.07, 1.05, shell, [0, 2.36, 0], pc);
  box(0.06, 2.24, 1.05, shell, [-1.12, 1.24, 0], pc); box(2.24, 2.24, 0.05, dark, [0, 1.24, -0.5], pc);
  for (const z of [-0.47, 0.47]) box(0.07, 2.24, 0.09, shell, [1.11, 1.24, z], pc); // open front with a mesh of thin bars
  { const bars = new T.InstancedMesh(new T.BoxGeometry(0.02, 0.022, 0.86), dark, 34), m = new T.Matrix4(); for (let i = 0; i < 34; i++) { m.makeTranslation(1.125, 0.2 + i * 0.0635, 0); bars.setMatrixAt(i, m); } pc.add(bars); }
  for (const x of [-0.85, 0.85]) for (const z of [-0.38, 0.38]) mesh(new T.CylinderGeometry(0.06, 0.05, 0.09, 20), black, [x, 0.045, z], pc);
  box(2.18, 0.5, 0.92, dark, [0, 0.41, -0.02], pc, 0.015); // power supply shroud
  box(0.9, 0.012, 0.012, led, [0.45, 0.66, 0.44], pc, 0);
  for (const y of [1.0, 1.68]) fan(pc, [0.96, y, 0], 1).rotation.y = Math.PI / 2;
  fan(pc, [-1.04, 1.9, 0], 0.92).rotation.y = Math.PI / 2;

  /* parts that lift out: home position, then where they float when the PC is apart */
  type Part = { o: T.Group; home: T.Vector3; out: T.Vector3; rot: T.Euler; tag: string; at: V3; late: number };
  const parts: Part[] = [];
  const part = (home: V3, out: V3, rot: V3, tag: string, at: V3, late: number) => { const o = group(home, pc); parts.push({ o, home: new T.Vector3(...home), out: new T.Vector3(...out), rot: new T.Euler(...rot), tag, at, late }); return o; };

  const door = part([0, 1.24, 0.53], [0.2, 1.24, 2.5], [0, 0, 0], '', [0, 0, 0], 0);
  box(2.24, 2.2, 0.025, glass, [0, 0, 0], door, 0).castShadow = false;

  const board = part([-0.28, 1.5, -0.42], [-0.28, 1.55, 0.1], [0, 0, 0], 'Motherboard', [0.42, -0.24, 0.05], 0.3);
  const bm = std(0xffffff, 0.6, 0.25, { map: boardTex });
  mesh(new T.BoxGeometry(1.4, 1.52, 0.035), [dark, dark, dark, dark, bm, dark] as unknown as T.Material, [0, 0, 0], board);
  box(0.2, 0.62, 0.13, steel, [-0.55, 0.32, 0.08], board); box(0.62, 0.14, 0.13, steel, [-0.1, 0.66, 0.08], board);
  box(0.34, 0.3, 0.05, dark, [0.42, -0.45, 0.04], board, 0.03); box(0.16, 0.012, 0.01, led, [0.42, -0.45, 0.07], board, 0);

  const cpu = part([-0.32, 1.72, -0.12], [-0.55, 2.35, 1.35], [0, 0.35, 0], 'CPU and cooler', [0, 0.44, 0.2], 0.1);
  { const n = 22, fins = new T.InstancedMesh(new T.BoxGeometry(0.44, 0.012, 0.34), steel, n), m = new T.Matrix4(); for (let i = 0; i < n; i++) { m.makeTranslation(-0.03, -0.3 + i * 0.029, 0); fins.setMatrixAt(i, m); } fins.castShadow = true; cpu.add(fins);
    for (const x of [-0.16, 0, 0.12]) for (const z of [-0.1, 0.1]) mesh(new T.CylinderGeometry(0.016, 0.016, 0.72, 10), std(0xd98b5f, 0.3, 0.9), [x, -0.02, z], cpu);
    fan(cpu, [0, 0, 0.2], 0.92); }

  const ram: T.Group[] = [];
  const ramG = (parent: T.Group, m: T.Material) => { box(0.035, 0.62, 0.2, dark, [0, 0, 0], parent, 0.008); box(0.037, 0.6, 0.035, m, [0, 0, 0.11], parent, 0.01); };
  [0.08, 0.16, 0.24, 0.32].forEach((x, i) => {
    const r = part([x, 1.74, -0.27], [0.5 + i * 0.2, 2.35 + i * 0.03, 1.15], [0, -0.4, 0], i === 3 ? 'RAM' : '', [0, 0.36, 0.1], 0.15 + i * 0.04);
    ramG(r, i === 2 ? badLed : led); ram.push(r);
  });

  const gpu = part([-0.25, 1.02, 0.02], [-0.35, 0.95, 1.75], [-1.15, 0, 0], 'Graphics card', [-0.5, 0.05, 0.42], 0.05);
  box(1.42, 0.06, 0.72, black, [0, 0.07, 0], gpu, 0.01); box(1.4, 0.13, 0.7, shell, [0, -0.03, 0], gpu, 0.05); box(0.95, 0.03, 0.015, led, [-0.05, 0, 0.352], gpu, 0);
  { const fins = new T.InstancedMesh(new T.BoxGeometry(0.012, 0.09, 0.6), steel, 40), m = new T.Matrix4(); for (let i = 0; i < 40; i++) { m.makeTranslation(-0.62 + i * 0.032, -0.09, 0); fins.setMatrixAt(i, m); } gpu.add(fins); }
  for (const x of [-0.44, 0.02, 0.48]) { const f = fan(gpu, [x, -0.13, 0], 0.72, led, false); f.rotation.x = Math.PI / 2; }

  const ssd = part([-0.1, 1.22, -0.36], [0.85, 1.7, 1.55], [0, -0.5, 0.1], 'SSD', [0, 0.1, 0.05], 0.2);
  box(0.5, 0.13, 0.03, black, [0, 0, 0], ssd, 0.008); box(0.24, 0.09, 0.012, white, [-0.08, 0, 0.018], ssd, 0.004); box(0.08, 0.08, 0.015, steel, [0.15, 0, 0.018], ssd, 0.004);

  const psu = part([-0.6, 0.41, 0], [1.45, 0.42, 1.2], [0, -0.45, 0], 'Power supply', [0.1, 0.28, 0.35], 0.1);
  box(0.85, 0.44, 0.84, dark, [0, 0, 0], psu, 0.025); fan(psu, [0, 0, 0.43], 0.62, ledG);

  /* a few cables inside, gone while the parts are out */
  const wires = group([0, 0, 0], pc);
  const tube = (pts: V3[], r: number, m: T.Material, parent: T.Object3D) => { const c = new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))); const o = mesh(new T.TubeGeometry(c, 40, r, 8), m, [0, 0, 0], parent); return { c, o }; };
  for (let i = 0; i < 4; i++) tube([[0.52, 1.6 - i * 0.05, -0.38], [0.66, 1.55 - i * 0.05, -0.2], [0.68, 1.1, -0.2 + i * 0.03], [0.62, 0.64, -0.2 + i * 0.05]], 0.016, i % 2 ? black : white, wires);
  for (let i = 0; i < 3; i++) tube([[0.2 + i * 0.05, 1.04, 0.3], [0.42 + i * 0.04, 1.2, 0.42], [0.62 + i * 0.03, 0.95, 0.36], [0.56 + i * 0.04, 0.64, 0.25]], 0.016, i % 2 ? white : black, wires);

  /* ---- the network: a switch, a router and two more desks ---- */
  const net = group();
  const sw = group([2.35, 0.13, 1.5], net);
  box(1.5, 0.24, 0.6, shell, [0, 0, 0], sw, 0.03);
  for (let i = 0; i < 8; i++) { box(0.11, 0.1, 0.03, black, [-0.55 + i * 0.145, -0.02, 0.295], sw, 0); box(0.035, 0.014, 0.012, i % 3 ? ledG : led, [-0.55 + i * 0.145, 0.055, 0.302], sw, 0); }
  const router = group([3.75, 0.12, 0.35], net);
  box(0.95, 0.14, 0.62, white, [0, 0, 0], router, 0.05); box(0.3, 0.012, 0.012, led, [0, 0.02, 0.312], router, 0);
  for (const x of [-0.38, 0, 0.38]) { const a = mesh(new T.CapsuleGeometry(0.028, 0.6, 4, 10), white, [x, 0.36, -0.27], router); a.rotation.z = -x * 0.5; }
  const waves = [0, 1, 2].map(() => { const w = new T.Mesh(new T.TorusGeometry(1, 0.012, 6, 48, Math.PI * 0.6), new T.MeshBasicMaterial({ color: CYAN, transparent: true })); w.position.set(3.75, 0.75, 0.1); w.rotation.z = Math.PI * 0.2; net.add(w); return w; });
  const screenTex = (kind: number) => { const c = document.createElement('canvas'); c.width = 320; c.height = 190; const x = c.getContext('2d')!; x.fillStyle = '#0d1220'; x.fillRect(0, 0, 320, 190); x.fillStyle = '#22d3ee'; x.fillRect(18, 18, 90, 10);
    if (kind) { for (let i = 0; i < 6; i++) { x.fillStyle = i % 2 ? '#34d399' : '#8aa3ff'; x.fillRect(18 + (i % 3) * 14, 48 + i * 20, 110 + ((i * 53) % 130), 8); } }
    else { for (let i = 0; i < 6; i++) { x.fillStyle = i === 1 ? '#22d3ee' : '#2b3a66'; x.fillRect(18 + (i % 3) * 98, 46 + Math.floor(i / 3) * 68, 86, 56); } }
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; };
  const desk = (p: V3, ry: number, kind: number) => {
    const d = group(p, net); d.rotation.y = ry;
    box(1.62, 0.98, 0.06, black, [0, 0.95, 0], d, 0.03);
    const t = screenTex(kind); mesh(new T.PlaneGeometry(1.52, 0.88), new T.MeshStandardMaterial({ color: 0x000000, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 1.05, roughness: 0.35 }), [0, 0.95, 0.032], d);
    box(0.1, 0.5, 0.06, shell, [0, 0.32, -0.05], d); box(0.62, 0.04, 0.4, shell, [0, 0.05, 0], d); box(1.1, 0.05, 0.34, dark, [0, 0.04, 0.62], d, 0.02);
    return d;
  };
  const deskL = desk([-1.75, 0, 1.75], 0.5, 0); desk([4.75, 0, 2.0], -0.5, 1);
  const cable = std(0x4d6bd0, 0.5, 0.1);
  const lines = [
    tube([[1.0, 0.3, -0.35], [1.35, 0.1, 0.1], [1.55, 0.04, 1.3], [1.75, 0.03, 2.05], [1.8, 0.12, 1.86]], 0.03, cable, net),
    tube([[-1.75, 0.1, 1.7], [-1.1, 0.04, 2.5], [0.3, 0.03, 2.55], [1.7, 0.03, 2.4], [2.0, 0.12, 1.86]], 0.03, cable, net),
    tube([[4.75, 0.1, 1.9], [4.2, 0.04, 2.7], [3.4, 0.03, 2.6], [2.8, 0.12, 1.86]], 0.03, cable, net),
    tube([[3.75, 0.1, 0.1], [3.4, 0.05, 1.2], [3.1, 0.04, 2.1], [2.62, 0.12, 1.86]], 0.03, cable, net),
  ];

  /* ---- the server rack ---- */
  const rack = group([1.95, 0, -1.5], net);
  for (const x of [-0.72, 0.72]) for (const z of [-0.45, 0.45]) box(0.08, 3.3, 0.08, shell, [x, 1.7, z], rack);
  box(1.56, 0.09, 1.02, shell, [0, 0.06, 0], rack); box(1.56, 0.09, 1.02, shell, [0, 3.36, 0], rack); box(1.44, 3.2, 0.04, black, [0, 1.7, -0.46], rack, 0);
  const lamps: T.Mesh[] = [];
  const units = Array.from({ length: 7 }, (_, i) => {
    const u = group([0, 0.36 + i * 0.44, 0], rack); box(1.34, 0.37, 0.9, dark, [0, 0, 0], u, 0.02);
    for (let k = 0; k < 6; k++) box(0.135, 0.27, 0.03, shell, [-0.54 + k * 0.155, 0, 0.45], u, 0.01);
    for (let k = 0; k < 4; k++) lamps.push(box(0.035, 0.035, 0.02, k % 2 ? ledG : led, [0.43 + (k % 2) * 0.09, -0.06 + Math.floor(k / 2) * 0.12, 0.455], u, 0));
    return u;
  });
  lines.push(tube([[1.95, 0.25, -0.95], [2.0, 0.05, -0.3], [2.3, 0.05, 0.5], [2.35, 0.14, 1.2]], 0.03, cable, net));
  const pulseG = new T.SphereGeometry(0.062, 14, 14), pulseM = new T.MeshBasicMaterial({ color: 0x9ff3ff });
  const pulses = lines.flatMap((l, i) => [0, 1].map(k => { const o = new T.Mesh(pulseG, pulseM); net.add(o); return { o, c: l.c, off: k * 0.5 + i * 0.17, dir: k ? 1 : -1 }; }));

  /* soft shadows on the ground, so nothing floats */
  const blob = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d')!, g = x.createRadialGradient(64, 64, 4, 64, 64, 64); g.addColorStop(0, 'rgba(3,6,16,.85)'); g.addColorStop(0.55, 'rgba(3,6,16,.4)'); g.addColorStop(1, 'rgba(3,6,16,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new T.CanvasTexture(c); })();
  const ground = (w: number, d: number, p: V3, parent: T.Object3D) => { const o = new T.Mesh(new T.PlaneGeometry(w, d), new T.MeshBasicMaterial({ map: blob, transparent: true, depthWrite: false })); o.rotation.x = -Math.PI / 2; o.position.set(...p); o.renderOrder = -1; parent.add(o); };
  ground(3.6, 2.2, [0, 0.005, 0], scene); ground(2.4, 1.4, [2.35, 0.006, 1.5], net); ground(1.7, 1.3, [3.75, 0.007, 0.35], net); ground(2.4, 1.9, [0, 0.006, 0.1], deskL); ground(2.4, 1.9, [4.75, 0.006, 2.1], net); ground(2.6, 2, [1.95, 0.004, -1.5], net);

  /* camera: target, distance, side angle, height angle for each stop */
  const tall = { v: false };
  const shots = [[0, 1.22, 0, 7.4, 0.62, 0.2], [0.2, 1.35, 0.6, 9.4, 0.42, 0.18], [1.5, 0.8, 0.8, 15.6, 0.12, 0.38], [1.75, 1.5, -0.4, 12.6, -0.3, 0.2], [0.05, 1.5, 0.1, 6.4, 0.3, 0.16], [0, 1.22, 0, 7.4, -0.42, 0.2]];
  const at = [0, 0.16, 0.42, 0.64, 0.83, 1], hold = [0.05, 0.28, 0.52, 0.73, 0.95, 1];
  const shot = (p: number) => { let i = 0; while (i < 5 && p > hold[i]) i++; if (i === 0) return shots[0]; const k = ramp(p, hold[i - 1], Math.max(at[i], hold[i - 1] + 0.05)); return shots[i - 1].map((v, j) => v + (shots[i][j] - v) * k); };

  const v = new T.Vector3(), look = new T.Vector3(), q = new T.Quaternion(), qr = new T.Quaternion();
  let W = 1, H = 1, spin = 0, last = 0;
  const cCy = new T.Color(CYAN), cRed = new T.Color(RED), cGr = new T.Color(GREEN);

  return {
    resize(w: number, h: number) { W = w; H = h; tall.v = w / h < 1; gl.setPixelRatio(soft ? 0.5 : Math.min(devicePixelRatio || 1, small ? 1.6 : 1.75)); gl.setSize(w, h, false); cam.aspect = w / h; cam.setViewOffset(w, h, tall.v ? 0 : -w * 0.15, 0, w, h); /* room for the words on the left */ },
    draw(p: number, time: number, turn: number): Tag[] {
      const dt = Math.min(0.05, last ? time - last : 0.016); last = time;
      const apart = ramp(p, 0.06, 0.2) * (1 - ramp(p, 0.29, 0.38)), n = ramp(p, 0.33, 0.44) * (1 - ramp(p, 0.75, 0.83)), srv = ramp(p, 0.54, 0.64), fix = ramp(p, 0.77, 0.83);
      const bad = ramp(p, 0.79, 0.82) * (1 - ramp(p, 0.925, 0.94)), good = ramp(p, 0.925, 0.945) * (1 - ramp(p, 0.97, 1)), pull = ramp(p, 0.84, 0.87) * (1 - ramp(p, 0.9, 0.925));

      parts.forEach((a, i) => {
        const k = ramp(apart, a.late * 0.6, a.late * 0.6 + 0.7), only = i === 0 ? Math.max(k, fix * (1 - ramp(p, 0.95, 0.99))) : k;
        a.o.position.lerpVectors(a.home, a.out, only);
        qr.setFromEuler(a.rot); a.o.quaternion.copy(q.identity()).slerp(qr, only);
        if (k > 0) a.o.position.y += Math.sin(time * 1.1 + i * 1.7) * 0.02 * k;
      });
      glass.opacity = 0.13 * (1 - 0.6 * Math.max(apart, fix));
      wires.visible = apart < 0.02;
      ram[2].position.x += pull * 0.62; ram[2].position.z += pull * 1.15; ram[2].position.y += pull * 0.22; ram[2].rotation.y += pull * -0.5;
      badLed.emissive.copy(cCy).lerp(cRed, bad).lerp(cGr, good); badLed.emissiveIntensity = bad > 0.5 ? 0.75 + Math.sin(time * 9) * 0.35 : 1;
      const power = 1 - bad * 0.93; led.emissiveIntensity = 0.15 + 0.85 * power; halo.opacity = power; inside.intensity = 5 * power * (1 - apart * 0.5); inside.color.copy(cCy).lerp(cRed, bad * 0.7).lerp(cGr, good * 0.5); if (bad > 0.5) inside.intensity = 1.6;
      spin += dt * 9 * power; rotors.forEach((r, i) => { r.rotation.z = spin * (i % 2 ? 1 : 1.2); });

      net.visible = n > 0.001; net.scale.setScalar(Math.max(0.001, 0.86 + 0.14 * n));
      net.position.y = -(1 - n) * 4.5; rack.visible = srv > 0.001;
      units.forEach((u, i) => { u.position.z = (1 - ramp(srv, 0.25 + i * 0.07, 0.6 + i * 0.06)) * 2.6; u.visible = srv > 0.2 + i * 0.07; });
      rack.position.y = -(1 - ramp(srv, 0, 0.5)) * 4; deskL.scale.setScalar(Math.max(0.001, 1 - ramp(srv, 0, 0.5))); // makes room for the rack
      lines.forEach((l, i) => { const k = i === 4 ? ramp(srv, 0.8, 1) : ramp(n, 0.7, 1) * (i === 1 ? 1 - ramp(srv, 0, 0.3) : 1), g = l.o.geometry; g.setDrawRange(0, Math.floor((g.index!.count * k) / 48) * 48); }); // cables grow out ring by ring
      pulses.forEach(({ o, c, off, dir }, i) => { const on = i > 7 ? srv > 0.98 : n > 0.98 && (srv < 0.01 || (i !== 2 && i !== 3)); o.visible = on; if (on) { const t = (((time * 0.32 + off) % 1) + 1) % 1; c.getPoint(dir > 0 ? t : 1 - t, o.position); } });
      waves.forEach((w, i) => { const t = (time * 0.45 + i / 3) % 1; w.scale.setScalar(0.25 + t * 0.95); (w.material as T.MeshBasicMaterial).opacity = (1 - t) * 0.8 * n; });
      lamps.forEach((l, i) => { l.visible = Math.sin(time * (3 + (i % 5)) + i * 2.1) > -0.55; });

      const [tx, ty, tz, d0, a0, h0] = shot(p), d = d0 * (tall.v ? (W / H < 0.75 ? 1.42 : 1.15) : 1), a = a0 + turn + Math.sin(time * 0.35) * 0.035;
      look.set(tx, ty, tz); cam.position.set(tx + Math.sin(a) * Math.cos(h0) * d, ty + Math.sin(h0) * d, tz + Math.cos(a) * Math.cos(h0) * d); cam.lookAt(look);
      gl.render(scene, cam);

      const tags: Tag[] = [], put = (o: T.Object3D, off: V3, t: string, al: number, c?: string) => { v.set(...off); o.localToWorld(v); v.project(cam); tags.push({ t, x: (v.x * 0.5 + 0.5) * W, y: (-v.y * 0.5 + 0.5) * H, a: al, c }); };
      parts.forEach(x => { if (x.tag) put(x.o, x.at, x.tag, ramp(apart, 0.8, 1)); });
      const showNet = ramp(n, 0.85, 1);
      put(sw, [0, 0.2, 0], 'Switch', showNet); put(router, [0.1, 0.8, 0], 'Router and Wi-Fi', showNet * (1 - srv)); put(rack, [0, 3.5, 0], 'Server', ramp(srv, 0.85, 1) * showNet);
      put(ram[2], [0, 0.4, 0.1], good > 0.5 ? 'Repaired' : 'Faulty RAM', Math.max(bad, good), good > 0.5 ? '#34d399' : '#ff8a84');
      return tags;
    },
    dispose() {
      scene.traverse(o => { const m = o as T.Mesh; m.geometry?.dispose(); ([] as T.Material[]).concat(m.material ?? []).forEach(x => { const s = x as T.MeshStandardMaterial; s.map?.dispose(); s.emissiveMap?.dispose(); x.dispose(); }); });
      env?.dispose(); gl.dispose(); gl.forceContextLoss();
    },
  };
}
