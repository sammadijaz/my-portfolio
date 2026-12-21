// The hero planet. Loaded after the page is readable, drawn only while visible.
import {
  ACESFilmicToneMapping, AmbientLight, CubeCamera, DoubleSide, Group, HalfFloatType, Mesh, MeshBasicMaterial,
  PerspectiveCamera, RingGeometry, Scene, WebGLCubeRenderTarget, WebGLRenderer,
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { calm, gsap } from './motion';

/** Four soft round lights, reflected in the metal. Rendered once. */
function studio(renderer) {
  const scene = new Scene();
  const rig = new Group();
  rig.rotation.set(-Math.PI / 3, 4, 1);
  scene.add(rig);
  for (const [position, size] of [[[0, 5, -9], 10], [[0, 3, 1], 10], [[-5, -1, -1], 10], [[10, 1, 0], 16]]) {
    const light = new Mesh(new RingGeometry(0, 0.5, 64), new MeshBasicMaterial({ side: DoubleSide, toneMapped: false }));
    light.material.color.multiplyScalar(2);
    light.position.set(...position);
    light.scale.setScalar(size);
    rig.add(light);
    light.lookAt(0, 0, 0);
  }
  const target = new WebGLCubeRenderTarget(256, { type: HalfFloatType });
  new CubeCamera(0.1, 1000, target).update(renderer, scene);
  return target.texture;
}

export async function startPlanet(host) {
  const { scene: model } = await new GLTFLoader().loadAsync(`${import.meta.env.BASE_URL}models/planet.glb`);
  if (!host.isConnected) return () => {};

  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  host.append(renderer.domElement);

  const scene = new Scene();
  scene.environment = studio(renderer);
  scene.add(new AmbientLight(0xffffff, 0.5));
  const camera = new PerspectiveCamera(17.5, 1, 1, 20);
  camera.position.z = -10;
  camera.lookAt(0, 0, 0);
  const float = new Group();
  float.add(model);
  scene.add(float);

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = host;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    model.scale.setScalar(window.innerWidth <= 853 ? 0.5 : 1);
    draw();
  };
  const draw = () => {
    const t = (performance.now() / 1000 / 4) * 0.5;
    if (!calm) {
      float.rotation.set(Math.cos(t) / 8, Math.sin(t) / 8, Math.sin(t) / 20);
      float.position.y = Math.sin(t) / 10;
    }
    renderer.render(scene, camera);
  };

  const ring = model.getObjectByName('Ring');
  const intro = gsap.timeline()
    .from(model.position, { y: 5, duration: 3, ease: 'circ.out' })
    .from(model.rotation, { y: Math.PI, z: -Math.PI, duration: 10, ease: 'power1.inOut' }, '-=25%');
  if (ring) intro.from(ring.rotation, { x: 0.8, y: 0, z: 0, duration: 10, ease: 'power1.inOut' }, '<');
  if (calm) intro.progress(1);

  const sizes = new ResizeObserver(resize);
  sizes.observe(host);
  let running = false;
  const seen = new IntersectionObserver(([e]) => {
    if (calm || e.isIntersecting === running) return;
    running = e.isIntersecting;
    if (running) gsap.ticker.add(draw); else gsap.ticker.remove(draw);
  });
  seen.observe(host);

  return () => {
    seen.disconnect(); sizes.disconnect(); intro.kill(); gsap.ticker.remove(draw);
    renderer.dispose(); renderer.forceContextLoss(); renderer.domElement.remove();
  };
}
