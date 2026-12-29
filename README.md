<img src="public/mark.svg" width="58" alt="">

# Aether Studio

**A browser-based dither playground by Shanmukh Sharma**

Shape a moving 3D sculpture, choose a single ink color and export a still as a PNG. Everything renders locally with Three.js and WebGL 2. No account, AI service or API key is needed.

[Download the built studio](https://github.com/0xSHSH/aether-ai/releases/download/v2.0.0/Aether.zip) · [Release and checksum](https://github.com/0xSHSH/aether-ai/releases/tag/v2.0.0) · [Build checks](https://github.com/0xSHSH/aether-ai/actions)

<p><img width="76%" src="screens/1400.png" alt="Desktop studio with Ember sphere"> <img width="20%" src="screens/390.png" alt="Glacier knot on mobile"></p>

## Make your first print

1. Select **Knot** and choose the blue Glacier swatch. Drag the sculpture to frame it.
2. Set distortion to 20% and dither size to 3 pixels. Try the same view with the star field turned off.
3. Pause the motion and press **Export PNG**. The file contains the canvas at its current resolution, without the interface. For a larger export, enlarge the browser window before saving.
4. Choose **Remix** to shuffle the shape, ink, dither and distortion. **Reset** restores the default settings and camera.

The browser remembers inspector settings on this origin. Orbit angle and animation time reset on reload. Reduced-motion preferences start the scene paused.

## Run the release

Extract Aether.zip. From inside the folder containing index.html, run the following command and visit [localhost](http://localhost:8000).

~~~sh
python -m http.server 8000 --bind 127.0.0.1
~~~

The built files can also be served by any static web host. Opening index.html directly can block JavaScript modules. If WebGL is unavailable, enable graphics acceleration in a current browser and reload.

## Develop and test

Use Node.js 24 and npm.

~~~sh
npm ci
npm run dev
~~~

Run npm run build for TypeScript checks and a production build in dist/. Start npm run preview -- --host 127.0.0.1 and in a second terminal run the following.

~~~sh
python -m pip install playwright pillow
python -m playwright install chromium
python browser.py
~~~

The Chromium checks cover two viewport sizes, reduced motion, PNG downloads, stored shape selection and reset. The screenshots above are captured from the production preview.

## How it works

- **Geometry** — A sphere, torus or torus knot supplies the vertices. Simplex noise moves them along their normals.
- **Ink** — The fragment shader compares light intensity with a repeating 4 × 4 Bayer matrix. Enlarging the cells makes the dot pattern more visible.
- **Motion** — Three.js updates rotation, displacement and lighting. Pausing stops the animation loop while keeping manual orbit controls active.

The original Aether AI concept page is available in [repository history](https://github.com/0xSHSH/aether-ai/tree/a63bad75738662f2bf40338c524725ae91f8e591).


---

If you found this repository useful, you can support [Shanmukh Sharma’s open-source work](https://buymeacoffee.com/shanmukhsharma).

[![Buy me a coffee](https://img.shields.io/badge/Buy_me_a_coffee-FFDD00?style=flat-square&logo=buymeacoffee&logoColor=000000)](https://buymeacoffee.com/shanmukhsharma)
