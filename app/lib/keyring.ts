import {
  CanvasTexture, DirectionalLight, EquirectangularReflectionMapping, ExtrudeGeometry,
  Group, Mesh, MeshPhysicalMaterial, MeshStandardMaterial, OrthographicCamera, Path,
  Scene, Shape, SRGBColorSpace, TorusGeometry, Vector3, WebGLRenderer,
} from "three";
import { browser, heart, orbit } from "./charm-art";
import { lights, type Phase } from "./daylight";

// The camera and the link hit areas use the same 800 × 560 layout.
const width = 800;
const height = 560;
const circle = Math.PI * 2;

function texture(w: number, h: number, paint: (ctx: CanvasRenderingContext2D) => void) {
  const surface = document.createElement("canvas");
  surface.width = w;
  surface.height = h;
  const ink = surface.getContext("2d")!;
  paint(ink);
  const map = new CanvasTexture(surface);
  map.colorSpace = SRGBColorSpace;
  return map;
}

function studio() {
  const map = texture(1024, 512, (ctx) => {
    ctx.fillStyle = "#10131b";
    ctx.fillRect(0, 0, 1024, 512);
    ctx.fillStyle = "#acb6ce";
    ctx.fillRect(0, 0, 1024, 90);
    ctx.fillStyle = "#fef8f4";
    ctx.fillRect(22, 110, 320, 100);
    ctx.fillRect(427, 62, 142, 255);
    ctx.fillRect(920, 112, 70, 230);
    ctx.fillRect(100, 322, 510, 18);
    ctx.fillStyle = "#c2d3fc";
    ctx.fillRect(665, 98, 173, 109);
    ctx.fillRect(720, 345, 280, 69);
    ctx.fillStyle = "#e595a0";
    ctx.fillRect(240, 398, 245, 33);
  });
  map.mapping = EquirectangularReflectionMapping;
  return map;
}

function shapes() {
  const window = new Shape();
  window.moveTo(-93, -82);
  window.lineTo(93, -82);
  window.quadraticCurveTo(111, -82, 111, -64);
  window.lineTo(111, 64);
  window.quadraticCurveTo(111, 82, 93, 82);
  window.lineTo(-93, 82);
  window.quadraticCurveTo(-111, 82, -111, 64);
  window.lineTo(-111, -64);
  window.quadraticCurveTo(-111, -82, -93, -82);

  const locket = new Shape();
  locket.moveTo(0, 71);
  locket.bezierCurveTo(-48, 145, -146, 96, -113, 10);
  locket.bezierCurveTo(-100, -29, -36, -91, -5, -108);
  locket.quadraticCurveTo(0, -111, 5, -108);
  locket.bezierCurveTo(36, -91, 100, -29, 113, 10);
  locket.bezierCurveTo(146, 96, 48, 145, 0, 71);

  const planet = new Shape();
  planet.absarc(0, 0, 102, 0, circle, false);
  return [
    { outline: window, paint: browser, edge: 0xc9c7c2, center: [157, 288, -33], rotation: [.19, -.2, -.35], eye: [70, 54] },
    { outline: locket, paint: heart, edge: 0xce395c, center: [396, 411, 16], rotation: [-.14, -.15, .18], eye: [-37, 84] },
    { outline: planet, paint: orbit, edge: 0x313d65, center: [649, 322, 12], rotation: [.13, .27, .16], eye: [-21, 77] },
  ];
}

export function mountKeyring(canvas: HTMLCanvasElement, context: WebGL2RenderingContext) {
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  const camera = new OrthographicCamera(0, width, 0, -height, .1, 1500);
  camera.position.z = 800;
  const scene = new Scene();
  const env = studio();
  scene.environment = env;
  const metal = new MeshStandardMaterial({
    color: 0xe4e6ef, metalness: 1, roughness: .17, envMapIntensity: 1.9,
  });
  const key = new DirectionalLight(0xfff8f5, 2.45);
  key.position.set(-3, 4, 6);
  const rim = new DirectionalLight(0xb2c8ff, 2.4);
  rim.position.set(5, 3, -3);
  scene.add(key, rim);

  const ring = new Group();
  ring.position.set(402, -133, 6);
  ring.rotation.set(-.47, -.21, -.24);
  const radius = 111;
  const wire = new TorusGeometry(radius, 7.5, 24, 160);
  for (const depth of [-7, 7]) {
    const coil = new Mesh(wire, metal);
    coil.position.z = depth;
    ring.add(coil);
  }
  scene.add(ring);

  const link = new TorusGeometry(14, 3.9, 12, 40);
  const eyelet = new TorusGeometry(10, 3.2, 12, 40);
  const charms = shapes().map(({ outline, paint, edge, center, rotation, eye }) => {
    const pivot = new Group();
    const body = new Group();
    const depth = 12;
    const bevel = 5;
    const face = depth + bevel;
    body.position.set(-eye[0], -eye[1], -face);
    pivot.rotation.set(rotation[0], rotation[1], rotation[2]);
    const hole = new Vector3(eye[0], eye[1], face).applyEuler(pivot.rotation);
    pivot.position.set(center[0], -center[1], center[2]).add(hole);
    pivot.add(body);
    scene.add(pivot);

    const cutout = new Path();
    cutout.absarc(eye[0], eye[1], 8, 0, circle, true);
    outline.holes.push(cutout);
    const geometry = new ExtrudeGeometry(outline, {
      depth, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 6, curveSegments: 56,
    });
    const { position, normal, uv } = geometry.attributes;
    for (let i = 0; i < uv.count; i++) {
      const x = position.getX(i);
      const y = position.getY(i);
      uv.setXY(i, .5 + x / 256, .5 + y / 256);
      // A gently domed enamel face catches the studio light as the tag tilts.
      if (normal.getZ(i) > .999) normal.setXYZ(i, x / 700, y / 700, 1);
    }
    const map = texture(768, 768, (ctx) => {
      ctx.translate(384, 384);
      ctx.scale(3, 3);
      paint(ctx);
    });
    const enamel = new MeshPhysicalMaterial({
      map, roughness: .28, specularIntensity: .18, clearcoat: .32, clearcoatRoughness: .14,
      envMapIntensity: .7,
    });
    const rim = new MeshPhysicalMaterial({
      color: edge, roughness: .25, clearcoat: 1, clearcoatRoughness: .12,
    });
    body.add(new Mesh(geometry, [enamel, rim]));
    const washer = new Mesh(eyelet, metal);
    washer.position.set(eye[0], eye[1], face);
    body.add(washer);

    const end = pivot.position;
    const radial = ring.worldToLocal(end.clone());
    radial.z = 0;
    const start = ring.localToWorld(radial.setLength(radius));
    const direction = end.clone().sub(start);
    const length = direction.length();
    const count = Math.max(2, Math.round(length / 29));
    for (let i = 0; i < count; i++) {
      const loop = new Mesh(link, metal);
      loop.position.lerpVectors(start, end, (i + .5) / count);
      loop.rotation.set(
        (count - i) % 2 ? 1.19 : -.44,
        -Math.asin(direction.z / length),
        Math.atan2(direction.y, direction.x),
        "ZYX",
      );
      loop.scale.x = length / count / 20;
      scene.add(loop);
    }
    return { pivot, rotation, map, geometry, enamel, rim };
  });

  let frame = 0;
  let renderedWidth = 0;
  const draw = () => renderer.render(scene, camera);
  const resize = () => {
    const w = Math.min(1600, Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2)));
    if (!w || w === renderedWidth) return;
    renderedWidth = w;
    renderer.setSize(w, Math.round(w * height / width), false);
    draw();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  return {
    setLight(phase: Phase) {
      const light = lights[phase];
      key.color.setHex(phase === "day" ? 0xfff8f5 : light.key);
      key.position.set(light.x * .75, light.y * .8, 6);
      key.intensity = light.strength * .875;
      rim.color.setHex(phase === "day" ? 0xb2c8ff : light.rim);
      rim.position.x = -Math.sign(light.x) * 5;
      metal.color.setHex(light.metal);
      draw();
    },
    highlight(index: number, animate: boolean) {
      cancelAnimationFrame(frame);
      const start = performance.now();
      const from = charms.map(({ pivot }) => pivot.rotation.clone());
      function update(now: number) {
        const elapsed = Math.max(0, now - start);
        const t = animate ? Math.min(1, elapsed / 220) : 1;
        const mix = 1 - (1 - t) ** 3;
        const swing = animate ? Math.min(1, elapsed / 500) : 1;
        const settle = 1 - Math.cos(swing * 3 * Math.PI) * (1 - swing) ** 3;
        charms.forEach(({ pivot, rotation }, i) => {
          const [x, y, z] = rotation;
          const lift = index === i;
          pivot.rotation.set(
            from[i].x + (x - (lift ? .33 : 0) - from[i].x) * mix,
            from[i].y + (y + (lift ? .2 : 0) - from[i].y) * mix,
            from[i].z + (z + (lift ? .12 : 0) - from[i].z) * settle,
          );
        });
        draw();
        if (swing < 1) frame = requestAnimationFrame(update);
      }
      if (animate) frame = requestAnimationFrame(update);
      else update(start);
    },
    dispose() {
      observer.disconnect();
      cancelAnimationFrame(frame);
      for (const { geometry, enamel, rim, map } of charms) {
        geometry.dispose();
        enamel.dispose();
        rim.dispose();
        map.dispose();
      }
      wire.dispose();
      link.dispose();
      eyelet.dispose();
      metal.dispose();
      env.dispose();
      renderer.dispose();
    },
  };
}
