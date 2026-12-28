import { useEffect, useRef } from "react";
import * as T from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { Settings } from "../types";
import { createModel } from "./HeroModel";
export default function Scene({
  settings,
  paused,
  fail,
  reset,
}: {
  settings: Settings;
  paused: boolean;
  fail: () => void;
  reset: number;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const update = useRef(() => {});
  useEffect(() => {
    const el = canvas.current!;
    let renderer: T.WebGLRenderer;
    try {
      renderer = new T.WebGLRenderer({
        canvas: el,
        preserveDrawingBuffer: true,
      });
    } catch {
      fail();
      return;
    }
    const scene = new T.Scene(),
      camera = new T.PerspectiveCamera(45, 1, 0.1, 100);
    renderer.setClearColor("#09090d");
    camera.position.z = 7.1;
    const controls = new OrbitControls(camera, el);
    controls.enablePan = false;
    controls.enableZoom = false;
    const model = createModel(),
      u = model.uniforms;
    scene.add(model.mesh);
    const coords = new Float32Array(3000);
    for (let i = 0; i < coords.length; i += 3) {
      const point = new T.Vector3().randomDirection().multiplyScalar(16);
      point.toArray(coords, i);
    }
    const stars = new T.Points(
      new T.BufferGeometry().setAttribute(
        "position",
        new T.BufferAttribute(coords, 3),
      ),
      new T.PointsMaterial({ color: "#777783", size: 0.045 }),
    );
    scene.add(stars);
    let current = settings,
      stopped = paused,
      frame = 0,
      last = performance.now(),
      time = 0,
      epoch = reset;
    function draw() {
      const now = performance.now();
      if (!stopped)
        time += (Math.min(0.05, (now - last) / 1000) * current.speed) / 60;
      last = now;
      model.mesh.rotation.set(0.38 + time * 0.1, time * 0.21, 0.12);
      u.uTime.value = time;
      u.uLightPos.value.set(
        5 * Math.cos(time * 0.4),
        5,
        4 + 2 * Math.sin(time * 0.4),
      );
      renderer.render(scene, camera);
      cancelAnimationFrame(frame);
      if (!stopped && current.speed) frame = requestAnimationFrame(draw);
    }
    function resize() {
      const w = el.clientWidth,
        h = el.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.position.z = 7.1 / Math.min(1, w / h);
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
      renderer.setSize(w, h, false);
      draw();
    }
    update.current = () => {
      const s = latest.current;
      current = s.settings;
      stopped = s.paused;
      if (epoch !== s.reset) {
        controls.reset();
        time = 0;
        epoch = s.reset;
      }
      model.mesh.geometry = model.geometries[current.shape];
      u.uColorPrimary.value.set(current.color).convertLinearToSRGB();
      u.uPixel.value = current.pixel;
      u.uWarp.value = current.warp / 100;
      stars.visible = current.stars;
      draw();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    controls.addEventListener("change", draw);
    el.addEventListener("webglcontextlost", fail);
    resize();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      controls.dispose();
      el.removeEventListener("webglcontextlost", fail);
      model.dispose();
      stars.geometry.dispose();
      stars.material.dispose();
      renderer.dispose();
    };
  }, []);
  const latest = useRef({ settings, paused, reset });
  useEffect(() => {
    latest.current = { settings, paused, reset };
    update.current();
  }, [settings, paused, reset]);
  return <canvas ref={canvas} aria-label="Dithered artwork, drag to orbit" />;
}
