export const palettes = {
  Ember: "#ff5332",
  Glacier: "#61dbff",
  Orchid: "#ba88ff",
  Acid: "#ceff57",
  Silver: "#f0f1fa",
};
export const shapes = ["Sphere", "Ring", "Knot"];
export const initial = {
  color: palettes.Ember,
  shape: 0,
  warp: 30,
  pixel: 2,
  speed: 60,
  stars: true,
};
export type Settings = typeof initial;
export function read(): Settings {
  try {
    const v = JSON.parse(localStorage.getItem("aether.v2") || "null");
    if (
      /^#[a-f0-9]{6}$/i.test(v.color) &&
      [0, 1, 2].includes(v.shape) &&
      typeof v.stars === "boolean" &&
      ["warp", "pixel", "speed"].every(
        (k, i) =>
          Number.isInteger(v[k]) &&
          v[k] >= (i === 1 ? 1 : 0) &&
          v[k] <= [65, 6, 150][i],
      )
    )
      return { ...initial, ...v };
  } catch {}
  return initial;
}
