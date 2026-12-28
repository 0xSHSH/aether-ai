import * as T from "three";
import { vertexShader, fragmentShader } from "../shaders/dither";
export function createModel() {
  const geometries = [
    new T.IcosahedronGeometry(1.8, 48),
    new T.TorusGeometry(1.45, 0.55, 80, 220),
    new T.TorusKnotGeometry(1.1, 0.36, 350, 48),
  ];
  const uniforms = {
    uTime: { value: 0 },
    uWarp: { value: 0.3 },
    uPixel: { value: 2 },
    uLightPos: { value: new T.Vector3(4, 5, 4) },
    uColorPrimary: { value: new T.Color() },
    uColorSecondary: { value: new T.Color("#101014").convertLinearToSRGB() },
  };
  const material = new T.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms,
  });
  const mesh = new T.Mesh(geometries[0], material);
  return {
    mesh,
    uniforms,
    geometries,
    dispose() {
      material.dispose();
      geometries.forEach((g) => g.dispose());
    },
  };
}
