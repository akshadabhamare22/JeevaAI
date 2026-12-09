import { prefersReducedMotion } from '../hooks/useReducedMotion';

// 3D "voice core": a pulsing point-sphere, three spinning rings and ten orbiting orbs.
// Loads three.js lazily; resolves to a stop() function, or null if WebGL isn't available.
export async function startVoiceCore(canvas) {
  const css = (n) => getComputedStyle(canvas).getPropertyValue(n).trim();
  let THREE;
  try { THREE = await import('three'); } catch { return null; }
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true }); } catch { return null; }

  const still = prefersReducedMotion();
  const size = () => canvas.parentNode.clientWidth || 500;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(size(), size(), false);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 50);
  camera.position.z = 8.4;
  const group = new THREE.Group();
  scene.add(group);

  const sphere = new THREE.SphereGeometry(1.6, 64, 48);
  const base = sphere.attributes.position.array.slice();
  const pointMat = new THREE.PointsMaterial({ size: 0.035, color: css('--c'), transparent: true, opacity: 0.9 });
  group.add(new THREE.Points(sphere, pointMat));

  const rings = [], ringMats = [], ringGeos = [];
  for (let q = 0; q < 3; q++) {
    const m = new THREE.MeshBasicMaterial({ color: css(q === 1 ? '--e' : '--c'), transparent: true, opacity: 0.7 });
    const geo = new THREE.TorusGeometry(2 + q * 0.45, 0.012, 8, 160);
    const ring = new THREE.Mesh(geo, m);
    ring.rotation.set(1.2 + q * 0.6, q * 0.8, 0);
    group.add(ring); rings.push(ring); ringMats.push(m); ringGeos.push(geo);
  }
  const orbGeo = new THREE.SphereGeometry(0.08, 16, 16);
  const orbMat = new THREE.MeshBasicMaterial({ color: css('--e') });
  const orbs = Array.from({ length: 10 }, () => { const o = new THREE.Mesh(orbGeo, orbMat); group.add(o); return o; });

  let mx = 0, my = 0, T = 0, raf = 0, visible = true, frame = 0;
  const onMove = (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; };
  const onResize = () => renderer.setSize(size(), size(), false);
  addEventListener('pointermove', onMove);
  addEventListener('resize', onResize);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
  io.observe(canvas);

  function loop() {
    raf = requestAnimationFrame(loop);
    if (!visible) return;
    if (!still) T += 0.016;
    const p = sphere.attributes.position.array;
    for (let j = 0; j < p.length; j += 3) {
      const x = base[j], y = base[j + 1], z = base[j + 2];
      const d = 1 + 0.14 * Math.sin(x * 3 + T * 2.2) * Math.cos(y * 3 - T * 1.6) + 0.08 * Math.sin(z * 5 + T * 3);
      p[j] = x * d; p[j + 1] = y * d; p[j + 2] = z * d;
    }
    sphere.attributes.position.needsUpdate = true;
    rings.forEach((r, k) => { if (!still) r.rotation.z += 0.004 * (k + 1) * (k % 2 ? -1 : 1); });
    orbs.forEach((o, k) => { const a = T * 0.8 + k * 0.628; o.position.set(Math.cos(a) * 2.45, Math.sin(a * 2) * 0.5, Math.sin(a) * 2.45); });
    group.rotation.y = T * 0.2 + mx * 1.4;
    group.rotation.x += (my * 0.9 - group.rotation.x) * 0.05;
    if (++frame % 60 === 0) { // keep colours in sync with the light/dark theme
      pointMat.color.set(css('--c'));
      ringMats.forEach((m, k) => m.color.set(css(k === 1 ? '--e' : '--c')));
      orbMat.color.set(css('--e'));
    }
    renderer.render(scene, camera);
  }
  loop();

  return () => {
    cancelAnimationFrame(raf); io.disconnect();
    removeEventListener('pointermove', onMove); removeEventListener('resize', onResize);
    sphere.dispose(); pointMat.dispose(); orbGeo.dispose(); orbMat.dispose();
    ringGeos.forEach((g) => g.dispose()); ringMats.forEach((m) => m.dispose());
    renderer.dispose();
  };
}
