import {
  DirectionalLight,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  SRGBColorSpace,
  Texture,
  WebGLRenderer,
  type Object3D,
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { lights, type Phase } from "./daylight";

function release(model: Object3D) {
  model.traverse((node) => {
    if (!(node instanceof Mesh)) return;
    node.geometry.dispose();
    const materials = Array.isArray(node.material) ? node.material : [node.material];
    for (const material of materials) {
      for (const value of Object.values(material)) {
        if (value instanceof Texture) {
          value.dispose();
          value.image?.close?.();
        }
      }
      material.dispose();
    }
  });
}

function signature(image: HTMLImageElement) {
  const map = new Texture(image);
  map.colorSpace = SRGBColorSpace;
  map.needsUpdate = true;
  const geometry = new PlaneGeometry(1.1, .55, 24, 11);
  // Centreline depths sampled every .05 units down the back of MyAT’s jacket.
  const seam = [.769, .81, .847, .881, .914, .945, .977, 1.005, 1.03, 1.047, 1.054, 1.046];
  const vertices = geometry.attributes.position;
  for (let i = 0; i < vertices.count; i++) {
    const x = vertices.getX(i);
    vertices.setZ(i, seam[Math.floor(i / 25)] + .021 - .41 * x ** 2 - .54 * x ** 4);
  }
  geometry.computeVertexNormals();
  const fabric = new MeshStandardMaterial({
    map, roughness: 1, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: .18,
  });
  const tag = new Mesh(geometry, fabric);
  tag.rotation.y = Math.PI;
  tag.position.y = -.785;
  return tag;
}

export async function mountPlush(
  canvas: HTMLCanvasElement,
  context: WebGL2RenderingContext,
  signal: AbortSignal,
  onTagVisible: (visible: boolean) => void,
) {
  signal.throwIfAborted();
  const response = await fetch("/kasane_teto_plush.glb", { signal });
  if (!response.ok) throw new Error("The plush is unavailable");
  const { scene: model } = await new GLTFLoader().parseAsync(await response.arrayBuffer(), "/");
  if (signal.aborted) {
    release(model);
    return;
  }
  signal.addEventListener("abort", () => release(model), { once: true });

  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  const scene = new Scene();
  // A few stray hair vertices sit well above the tuft, so frame the visible plush.
  model.position.set(.114, -.1, -2.24);
  model.traverse((node) => {
    if (node instanceof Mesh) {
      node.castShadow = true;
      node.receiveShadow = true;
    }
  });
  scene.add(model);

  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  const key = new DirectionalLight(0xfff5ef, 2.8);
  key.position.set(-4, 5, 5);
  key.castShadow = true;
  key.shadow.normalBias = .025;
  key.shadow.radius = 4;
  key.shadow.intensity = .55;
  const rim = new DirectionalLight(0xffc8d6, 4.6);
  rim.position.set(3, 4, -4);
  const fill = new DirectionalLight(0xdee7ff, .75);
  fill.position.set(4, 0, 4);
  const sky = new HemisphereLight(0xfffaff, 0xe5c8d9, .95);
  scene.add(key, rim, fill, sky);

  const camera = new PerspectiveCamera(27.5, 1, .1, 100);
  let angle = 0;
  let frame = 0;
  let tagged = false;
  let visible = false;

  const label = new Image();
  label.src = "/images/signature.webp";
  label.decode().then(() => {
    if (signal.aborted) return;
    const tag = signature(label);
    scene.add(tag);
    signal.addEventListener("abort", () => release(tag), { once: true });
    tagged = true;
    if (Math.cos(angle - .24) < 0 && !frame) frame = requestAnimationFrame(draw);
  }).catch(() => { /* The turn controls work without the label. */ });

  function draw() {
    frame = 0;
    camera.position.setFromSphericalCoords(11, Math.PI / 2 + .035, angle - .24);
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
    const showing = tagged && Math.cos(angle - .24) < -.78;
    if (showing !== visible) {
      visible = showing;
      onTagVisible(showing);
    }
  }

  function resize() {
    const size = Math.min(1600, Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2)));
    if (!size || canvas.width === size) return;
    renderer.setSize(size, size, false);
    cancelAnimationFrame(frame);
    draw();
  }

  const observer = new ResizeObserver(resize);
  signal.addEventListener("abort", () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    key.shadow.dispose();
    renderer.dispose();
  }, { once: true });
  resize();
  observer.observe(canvas);

  return {
    setLight(phase: Phase) {
      const light = lights[phase];
      key.color.setHex(light.key);
      key.position.set(light.x, light.y, 5);
      key.intensity = light.strength;
      rim.color.setHex(light.rim);
      rim.position.x = -Math.sign(light.x) * 3;
      rim.intensity = phase === "night" ? 3.1 : 4.6;
      fill.color.setHex(light.fill);
      fill.position.x = -Math.sign(light.x) * 4;
      sky.intensity = phase === "night" ? .69 : .95;
      renderer.shadowMap.needsUpdate = true;
      if (!frame) frame = requestAnimationFrame(draw);
    },
    rotate(delta: number) {
      angle = (angle - delta) % (Math.PI * 2);
      if (!frame) frame = requestAnimationFrame(draw);
    },
    reset() {
      angle = 0;
      if (!frame) frame = requestAnimationFrame(draw);
    },
  };
}
