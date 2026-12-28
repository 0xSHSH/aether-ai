import { Settings, shapes, palettes } from "../types";
import { SlidersHorizontal, RotateCcw } from "lucide-react";
export default function Overlay({
  v,
  set,
  reset,
}: {
  v: Settings;
  set: (p: Partial<Settings>) => void;
  reset: () => void;
}) {
  return (
    <aside>
      <div className="row">
        <SlidersHorizontal size={18} /> <strong>Inspector</strong>
        <button className="end" onClick={reset} title="Reset scene">
          <RotateCcw size={16} /> Reset
        </button>
      </div>
      <h2>Geometry</h2>
      <div className="seg">
        {shapes.map((name, i) => (
          <button
            key={name}
            aria-pressed={i === v.shape}
            onClick={() => set({ shape: i })}
          >
            {name}
          </button>
        ))}
      </div>
      <h2>Ink color</h2>
      <div className="row colors">
        {Object.entries(palettes).map(([name, color]) => (
          <button
            key={name}
            title={name}
            aria-pressed={v.color === color}
            style={{ background: color }}
            onClick={() => set({ color })}
          />
        ))}
        <input
          aria-label="Custom color"
          type="color"
          value={v.color}
          onChange={(e) => set({ color: e.target.value })}
        />
      </div>
      {(["warp", "pixel", "speed"] as const).map((key, i) => (
        <label key={key}>
          {["Distortion", "Dither size", "Motion speed"][i]}
          <output>
            {v[key]}
            {i === 1 ? " px" : "%"}
          </output>
          <input
            type="range"
            min={i === 1 ? 1 : 0}
            max={[65, 6, 150][i]}
            value={v[key]}
            onChange={(e) => set({ [key]: +e.target.value })}
          />
        </label>
      ))}
      <label className="row">
        Star field
        <input
          className="end"
          type="checkbox"
          checked={v.stars}
          onChange={() => set({ stars: !v.stars })}
        />
      </label>
    </aside>
  );
}
