import { useState, useEffect } from "react";
import { Pause, Play, Download, Shuffle, Maximize, Move3d } from "lucide-react";
import Scene from "./components/Scene";
import Overlay from "./components/Overlay";
import { read, initial, Settings, shapes, palettes } from "./types";
import "./style.css";
export default function App() {
  const [v, change] = useState(read),
    [paused, pause] = useState(
      matchMedia("(prefers-reduced-motion: reduce)").matches,
    ),
    [error, fail] = useState(false),
    [reset, rev] = useState(0),
    [msg, notify] = useState("");
  function set(p: Partial<Settings>) {
    change((old) => ({ ...old, ...p }));
  }
  useEffect(() => {
    try {
      localStorage.setItem("aether.v2", JSON.stringify(v));
    } catch {
      notify("Storage unavailable. Changes are temporary.");
    }
  }, [v]);
  function save() {
    document.querySelector("canvas")?.toBlob((blob) => {
      if (!blob) return notify("Export failed. Try a smaller window.");
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "Aether-" + shapes[v.shape] + ".png";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    });
  }
  const random = (max: number) => Math.floor(Math.random() * max);
  return (
    <>
      <header className="row">
        <img width="34" src="./mark.svg" alt="" />
        Aether <span>Studio</span>
        <button
          className="end"
          onClick={() =>
            set({
              shape: random(3),
              color: Object.values(palettes)[random(5)],
              pixel: 1 + random(4),
              warp: 10 + random(48),
            })
          }
        >
          <Shuffle size={17} />
          Remix
        </button>
        <button className="primary" disabled={error} onClick={save}>
          <Download size={17} />
          Export PNG
        </button>
      </header>
      <main>
        <section>
          {error ? (
            <p>WebGL 2 unavailable. Enable hardware acceleration and reload.</p>
          ) : (
            <Scene
              settings={v}
              paused={paused}
              reset={reset}
              fail={() => fail(true)}
            />
          )}
          <div className="caption">
            <small>FIG. 0{v.shape + 1} &nbsp; / &nbsp; BAYER 4 × 4</small>
            <h1>{shapes[v.shape]}</h1>
          </div>
          <div className="row tools">
            <button onClick={() => pause(!paused)}>
              {paused ? <Play size={16} /> : <Pause size={16} />}
              {paused ? "Play" : "Pause"}
            </button>
            <span className="row">
              <Move3d size={16} /> Drag to orbit
            </span>
            <button
              className="end"
              title="Toggle fullscreen"
              onClick={async () => {
                try {
                  if (document.fullscreenElement)
                    await document.exitFullscreen();
                  else
                    await document
                      .querySelector("section")!
                      .requestFullscreen();
                } catch {
                  notify("Fullscreen unavailable in this browser.");
                }
              }}
            >
              <Maximize size={17} />
            </button>
          </div>
        </section>
        <Overlay
          v={v}
          set={set}
          reset={() => {
            change(initial);
            rev(reset + 1);
          }}
        />
      </main>
      <footer className="row">
        By Shanmukh Sharma <span role="status">{msg}</span>
        <a className="end" href="https://github.com/0xSHSH/aether-ai">
          Source ↗
        </a>
      </footer>
    </>
  );
}
