# Anany Pathak — 3D Game Developer Portfolio

Interactive Three.js portfolio showcasing **Paper Plane Adventure** (with real `.glb` 3D models from Godot 4.8) alongside Unreal Engine 5, Unity, and Android projects.

## Features
- Real-time Three.js WebGL scene loading 11 lightweight `.glb` models (~168 KB total)
- Scroll-driven camera choreography + toggleable 360° Free Orbit Hangar
- Switch live between **Fighter Jet** (`jet_air.glb`) and **Folded Paper Plane**
- Real-time Hangar Paint swatches & 6 smooth Biome Sky presets
- Zero-dependency Web Audio **SFX** for missile launch, barrel-roll dodge, craft switching, paint pops, biome shifts, and UI ticks (with mute toggle saved in `localStorage`)
- Compressed 9:16 mobile promo trailer (`assets/media/promo-30s.mp4`) + scannable Google Play QR code
- Zero build step — ready for GitHub Pages (`AnanyPathak.github.io`)

## Deploy to GitHub Pages (`AnanyPathak/AnanyPathak.github.io`)
1. Back up your old `AnanyPathak.github.io` branch if you want to keep it.
2. Copy the contents of this folder (`index.html`, `style.css`, `main.js`, `sfx.js`, `.nojekyll`, `assets/`) into the root of your `AnanyPathak.github.io` repo.
3. Commit and push:
   ```bash
   git add .
   git commit -m "Upgrade portfolio to interactive Three.js 3D showcase"
   git push origin main
   ```
4. Wait ~1 minute and visit `https://ananypathak.github.io/`.

## Local Preview
```bash
python -m http.server 8765
```
Open `http://localhost:8765/`.

## How to Customize
- **Add/edit projects:** edit the `PROJECTS` array at the top of `main.js`.
- **Change biome colors:** edit `BIOMES` in `main.js`.
- **Toggle or tune sound effects:** edit `sfx.js`.
