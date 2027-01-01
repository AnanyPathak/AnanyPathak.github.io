import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { sfx } from "./sfx.js";

const IS_MOBILE = window.matchMedia("(max-width: 768px)").matches;
const REDUCE_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ============================================================================
// EDIT THIS LIST ANYTIME TO UPDATE YOUR PORTFOLIO PROJECTS
// ============================================================================
const PROJECTS = [
  {
    title: "Paper Plane Adventure",
    category: "godot",
    badge: "Flagship • Android",
    year: "2026–27",
    featured: true,
    desc: "3D air-combat & racing game built in Godot 4.8: fighter jet with wing missiles, 2-min Enemy Air Force raids, Strike Missions, Classic paper world, 6 biomes & LAN/IP multiplayer.",
    tags: ["Godot 4.8", "GDScript", "3D Mobile", "Multiplayer"],
    cta: "Google Play ↗",
    url: "https://play.google.com/store/apps/details?id=com.ananypathak.paperplaneadventure",
  },
  {
    title: "Jetstrike Arena",
    category: "godot",
    badge: "Flagship • Multiplayer",
    year: "2026–27",
    featured: true,
    desc: "Lightweight 3D jetpack arena shooter (1v1 DM & 2v2/4v4 TDM) in Godot 4.8 with ENet server-authoritative netcode, client prediction, lag compensation, 7 weapons, 4 abilities & 5 arenas.",
    tags: ["Godot 4.8", "ENet PvP", "Procedural 3D", "Android/PC"],
    cta: "GitHub Repo ↗",
    url: "https://github.com/AnanyPathak/3D-ShooterMultiplayer",
  },
  {
    title: "Published Play Store Apps",
    category: "published",
    badge: "Google Play",
    year: "2023–27",
    desc: "Browse my published Android games and apps directly on my Google Play developer page.",
    tags: ["Android", "Play Console", "Live Apps"],
    cta: "Developer Page ↗",
    url: "https://play.google.com/store/apps/dev?id=8487883849514391614",
  },
  {
    title: "VaultVenture 3D",
    category: "published",
    badge: "3D Visuals",
    year: "2024",
    desc: "Stylized 3D game environment, lighting, and visual showcase featured on ArtStation.",
    tags: ["3D Art", "ArtStation", "Level Design"],
    cta: "View Visuals ↗",
    url: "https://ananypathak.artstation.com/projects/rlgBRe",
  },
  {
    title: "Super Mario Project",
    category: "ue5",
    badge: "Unreal Engine 5",
    year: "2024",
    desc: "Playable 3D Mario-inspired prototype built in Unreal Engine 5 featuring platforming physics, collectibles, and level polish.",
    tags: ["UE5", "Blueprints", "Platformer"],
    cta: "Download Demo ↗",
    url: "https://drive.google.com/file/d/1s3U5usjxW_OdUFRqoBvVq6IhHeNpKvYd/view",
  },
  {
    title: "Racing Car Vehicle System",
    category: "ue5",
    badge: "Unreal Engine 5.3",
    year: "2023",
    desc: "Physics-driven racing vehicle system with responsive handling, camera dynamics, and track testing in UE5.3.",
    tags: ["UE5.3", "Chaos Vehicles", "Racing"],
    cta: "Watch Video ↗",
    url: "https://www.youtube.com/watch?v=N5Exq86y2Ws",
  },
  {
    title: "AI-Powered NPC Routine",
    category: "ue5",
    badge: "Unreal Engine 5",
    year: "2023",
    desc: "Autonomous NPC behavior system featuring scheduled daily routines, navigation, and dynamic state transitions.",
    tags: ["UE5", "Behavior Trees", "Game AI"],
    cta: "Watch on LinkedIn ↗",
    url: "https://www.linkedin.com/posts/ananypathak_npc-unrealengine5-activity-7131756718149033984-sO6d",
  },
  {
    title: "Action Platformer",
    category: "ue5",
    badge: "Unreal Engine 5",
    year: "2023",
    desc: "Fast-paced UE5 action platformer prototype combining tight character movement with obstacle gameplay.",
    tags: ["UE5", "Character Movement", "Combat"],
    cta: "View Post ↗",
    url: "https://www.linkedin.com/posts/ananypathak_unrealengine-unrealengine5-gamedevelopment-activity-7142790416797515776-HKTC",
  },
  {
    title: "Fantastic Eureka (Beta)",
    category: "ue5",
    badge: "Unreal Engine 5.2",
    year: "2023",
    desc: "Fun 2D retro platformer game developed in Unreal Engine 5.2, hosted on GitHub.",
    tags: ["UE5.2", "2D Retro", "GitHub"],
    cta: "GitHub Repo ↗",
    url: "https://github.com/AnanyPathak/fantastic-eureka",
  },
  {
    title: "Main Menu & UI System",
    category: "ue5",
    badge: "Unreal Engine 5",
    year: "2023",
    desc: "Interactive main menu, options, and transitions workflow built for Unreal Engine 5 games.",
    tags: ["UE5", "UMG UI", "UX"],
    cta: "Watch Video ↗",
    url: "https://youtu.be/CAhZ4u0bhVA",
  },
  {
    title: "UE PaperPlane (Early Blueprints)",
    category: "ue5",
    badge: "Origin Story",
    year: "2023",
    desc: "The early Unreal Engine Blueprint prototype that eventually inspired the full Godot 4.8 mobile game!",
    tags: ["Unreal", "Blueprints", "Prototype"],
    cta: "GitHub Repo ↗",
    url: "https://github.com/AnanyPathak/UE_PaperPlane",
  },
  {
    title: "Simple Demo Game",
    category: "ue5",
    badge: "Unreal Engine 5",
    year: "2023",
    desc: "Core gameplay loop demo showcasing mechanics, scene setup, and playtest flow.",
    tags: ["UE5", "Gameplay", "Demo"],
    cta: "Watch Video ↗",
    url: "https://youtu.be/K6vSIi6FQnA",
  },
];

// ============================================================================
// BIOME PALETTES (matching Paper Plane Adventure's real worlds!)
// ============================================================================
const BIOMES = {
  meadow: { top: "#2c74b8", mid: "#7bc8f2", bot: "#b4e095", fog: "#87ccf0", sun: "#fff1d2", sunInt: 2.3, amb: "#b8dcf2", ground: "#6cb85b", peak: "#638f7c" },
  city:   { top: "#3868a8", mid: "#9cc3e8", bot: "#d8cbb8", fog: "#a8c6df", sun: "#ffe8c6", sunInt: 2.2, amb: "#d0dce8", ground: "#606a78", peak: "#6e7e99" },
  desert: { top: "#2c679c", mid: "#f0c98d", bot: "#d99d55", fog: "#e7c08a", sun: "#ffe5ad", sunInt: 2.6, amb: "#f2d6ab", ground: "#e0ab63", peak: "#b5744a" },
  iceland:{ top: "#265588", mid: "#c7e0f2", bot: "#eef6fa", fog: "#c9dfee", sun: "#f5fbff", sunInt: 2.1, amb: "#cbe0f2", ground: "#dceaf2", peak: "#7c9ebd" },
  islands:{ top: "#1e79b8", mid: "#63d2e8", bot: "#24b5d1", fog: "#79d1e4", sun: "#fff2ce", sunInt: 2.4, amb: "#a5e6f0", ground: "#2eb9c9", peak: "#58a67d" },
  dusk:   { top: "#131742", mid: "#6a4c8c", bot: "#312c59", fog: "#3e3263", sun: "#ffca94", sunInt: 1.8, amb: "#7c70b0", ground: "#434678", peak: "#363869" },
};

// Render projects grid
const gridEl = document.getElementById("project-grid");
function renderProjects(filter = "all") {
  const list = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  gridEl.innerHTML = list
    .map(
      (p) => `
      <article class="glass-card project-card ${p.featured ? "featured" : ""}">
        <div class="p-top">
          <span class="p-badge">${p.badge}</span>
          <span class="p-year">${p.year}</span>
        </div>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <div class="p-tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
        <a class="p-link" href="${p.url}" target="_blank" rel="noopener">${p.cta}</a>
      </article>`
    )
    .join("");
}
renderProjects("all");

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    sfx.uiClick();
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

// Sound FX mute toggles (synced between navbar & hangar panel)
const sfxNavBtn = document.getElementById("btn-sfx-nav");
const sfxHangarBtn = document.getElementById("btn-sfx-hangar");
function syncSfxUi() {
  const on = sfx.enabled;
  if (sfxNavBtn) {
    sfxNavBtn.textContent = on ? "🔊 SFX" : "🔇 SFX";
    sfxNavBtn.classList.toggle("muted", !on);
  }
  if (sfxHangarBtn) {
    sfxHangarBtn.textContent = on ? "🔊 SFX: ON" : "🔇 SFX: OFF";
  }
}
syncSfxUi();
[sfxNavBtn, sfxHangarBtn].forEach((b) => {
  if (b) b.addEventListener("click", () => { sfx.setEnabled(!sfx.enabled); syncSfxUi(); });
});

// Fun coin chime when clicking the brand badge
const brandEl = document.querySelector(".brand");
if (brandEl) brandEl.addEventListener("click", () => sfx.coin());

// Mobile menu toggle
const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");
navToggle.addEventListener("click", () => {
  sfx.uiClick();
  const open = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
  sfx.uiClick();
  navLinks.classList.remove("open");
}));

// Promo video unmute helper + pause decoding when scrolled off-screen
const promoVideo = document.getElementById("promo-video");
const playSoundBtn = document.getElementById("btn-play-sound");
playSoundBtn.addEventListener("click", () => {
  promoVideo.muted = false;
  promoVideo.currentTime = 0;
  promoVideo.play().catch(() => {});
  playSoundBtn.textContent = "Playing Trailer (Sound On)";
});
if ("IntersectionObserver" in window && promoVideo) {
  new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting && !promoVideo.paused) promoVideo.pause();
    });
  }, { threshold: 0.15 }).observe(promoVideo);
}

// ============================================================================
// THREE.JS INTERACTIVE 3D WORLD
// ============================================================================
const canvas = document.getElementById("bg-canvas");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: !IS_MOBILE && (window.devicePixelRatio || 1) <= 1.5, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, IS_MOBILE ? 1.25 : 1.35));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.06;

const scene = new THREE.Scene();
const fog = new THREE.FogExp2(BIOMES.meadow.fog, 0.0085);
scene.fog = fog;

const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 420);
camera.position.set(6.5, 3.6, 11.2);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.maxDistance = 36;
controls.minDistance = 4.2;
controls.maxPolarAngle = Math.PI * 0.56;
controls.enabled = false;
controls.target.set(0, 1.2, 0);

// Sky Dome Shader (smoothly interpolates between biome colors!)
const skyUniforms = {
  uTop: { value: new THREE.Color(BIOMES.meadow.top) },
  uMid: { value: new THREE.Color(BIOMES.meadow.mid) },
  uBot: { value: new THREE.Color(BIOMES.meadow.bot) },
};
const skyGeo = new THREE.SphereGeometry(180, 32, 20);
const skyMat = new THREE.ShaderMaterial({
  side: THREE.BackSide,
  depthWrite: false,
  uniforms: skyUniforms,
  vertexShader: `
    varying vec3 vPos;
    void main() {
      vPos = normalize(position);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,
  fragmentShader: `
    uniform vec3 uTop;
    uniform vec3 uMid;
    uniform vec3 uBot;
    varying vec3 vPos;
    void main() {
      float h = clamp(vPos.y, -1.0, 1.0);
      vec3 col = h > 0.0
        ? mix(uMid, uTop, pow(h, 0.72))
        : mix(uMid, uBot, pow(-h, 0.65));
      gl_FragColor = vec4(col, 1.0);
    }`,
});
const skyDome = new THREE.Mesh(skyGeo, skyMat);
scene.add(skyDome);

// Lights
const hemiLight = new THREE.HemisphereLight(BIOMES.meadow.amb, "#344b38", 1.15);
scene.add(hemiLight);
const sunLight = new THREE.DirectionalLight(BIOMES.meadow.sun, BIOMES.meadow.sunInt);
sunLight.position.set(22, 28, 16);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(512, 512);
sunLight.shadow.camera.near = 5;
sunLight.shadow.camera.far = 90;
const d = 28;
sunLight.shadow.camera.left = -d;
sunLight.shadow.camera.right = d;
sunLight.shadow.camera.top = d;
sunLight.shadow.camera.bottom = -d;
scene.add(sunLight);

const rimLight = new THREE.DirectionalLight("#ffd9a8", 0.55);
rimLight.position.set(-18, 10, -20);
scene.add(rimLight);

// Floating Low-Poly Sky Island Diorama
const worldGroup = new THREE.Group();
scene.add(worldGroup);

const islandMat = new THREE.MeshStandardMaterial({ color: BIOMES.meadow.ground, roughness: 0.92, flatShading: true });
const islandTop = new THREE.Mesh(new THREE.CylinderGeometry(18, 13.5, 2.2, 9), islandMat);
islandTop.position.set(0, -6.2, -3);
islandTop.receiveShadow = true;
worldGroup.add(islandTop);

const underRock = new THREE.Mesh(
  new THREE.ConeGeometry(13.2, 9.5, 9),
  new THREE.MeshStandardMaterial({ color: "#6c5f56", roughness: 0.98, flatShading: true })
);
underRock.rotation.x = Math.PI;
underRock.position.set(0, -12, -3);
worldGroup.add(underRock);

// Crisp runway strip on island
const runway = new THREE.Mesh(
  new THREE.BoxGeometry(3.8, 0.14, 18),
  new THREE.MeshStandardMaterial({ color: "#3d4659", roughness: 0.9 })
);
runway.position.set(0, -5.06, -3);
runway.receiveShadow = true;
worldGroup.add(runway);
for (let z = -9; z <= 3; z += 3) {
  const dash = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 1.3), new THREE.MeshBasicMaterial({ color: "#fdf6e6" }));
  dash.position.set(0, -5.04, z);
  worldGroup.add(dash);
}

// Stars (visible in Origami Dusk biome!)
const starGeo = new THREE.BufferGeometry();
const starPts = new Float32Array(260 * 3);
for (let i = 0; i < 260; i++) {
  const r = 65 + Math.random() * 55;
  const th = Math.random() * Math.PI * 2;
  const ph = Math.random() * Math.PI * 0.45;
  starPts[i * 3] = Math.cos(th) * Math.sin(ph) * r;
  starPts[i * 3 + 1] = Math.cos(ph) * r + 10;
  starPts[i * 3 + 2] = Math.sin(th) * Math.sin(ph) * r;
}
starGeo.setAttribute("position", new THREE.BufferAttribute(starPts, 3));
const starMat = new THREE.PointsMaterial({ color: "#fff6d6", size: 0.75, transparent: true, opacity: 0.0 });
scene.add(new THREE.Points(starGeo, starMat));

// Procedural Folded Paper Plane (for switching between Jet & Classic Paper Plane!)
function createPaperPlane(colorHex) {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.65, metalness: 0.05, side: THREE.DoubleSide, flatShading: true });
  const shadeMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(colorHex).multiplyScalar(0.84), roughness: 0.7, side: THREE.DoubleSide, flatShading: true });

  const makeTri = (a, b, c, m) => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute([...a, ...b, ...c], 3));
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, m);
    mesh.castShadow = true;
    mesh.userData.paintable = true;
    return mesh;
  };
  const tip = [0, 0.12, -2.5];
  const rWing = [2.1, 0.18, 1.5];
  const lWing = [-2.1, 0.18, 1.5];
  const rFold = [0.42, 0.1, 1.55];
  const lFold = [-0.42, 0.1, 1.55];
  const keel = [0, -0.78, 1.45];

  g.add(makeTri(tip, rWing, rFold, mat));
  g.add(makeTri(tip, lFold, lWing, mat));
  g.add(makeTri(tip, rFold, keel, shadeMat));
  g.add(makeTri(tip, keel, lFold, shadeMat));
  g.add(makeTri(tip, [0, 0.12, 1.4], keel, shadeMat));
  g.scale.setScalar(1.3);
  return g;
}

// Procedural Chibi Jetpack Pilot (matching Jetstrike Arena's character_model.gd!)
const pilotPaintMats = [];
const pilotFlames = [];
let pilotBlaster = null;
let pilotMuzzle = null;
let pilotRecoil = 0;

function createJetstrikePilot(colorHex) {
  const g = new THREE.Group();
  const helmetMat = new THREE.MeshStandardMaterial({ color: "#3aa6a8", roughness: 0.42, metalness: 0.15 });
  const suitMat = new THREE.MeshStandardMaterial({ color: "#2b3242", roughness: 0.65 });
  const accentMat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.4, metalness: 0.18 });
  const skinMat = new THREE.MeshStandardMaterial({ color: "#f6d7c3", roughness: 0.72 });
  const creamMat = new THREE.MeshStandardMaterial({ color: "#efe6d2", roughness: 0.5 });
  const darkMat = new THREE.MeshStandardMaterial({ color: "#262b35", roughness: 0.65 });
  const glowMat = new THREE.MeshBasicMaterial({ color: "#3ff0ff" });
  const flameMat = new THREE.MeshBasicMaterial({ color: "#3ff0ff", transparent: true, opacity: 0.9 });
  const eyeMat = new THREE.MeshBasicMaterial({ color: "#3d2112" });
  pilotPaintMats.push(accentMat, helmetMat);

  const add = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, parent = g) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    m.castShadow = true;
    parent.add(m);
    return m;
  };

  // Boots & legs
  [-0.22, 0.22].forEach((sx) => {
    add(new THREE.BoxGeometry(0.28, 0.56, 0.28), suitMat, sx, -1.02, 0);
    add(new THREE.BoxGeometry(0.32, 0.24, 0.42), accentMat, sx, -1.34, -0.05);
  });

  // Armored torso & belt
  add(new THREE.BoxGeometry(0.76, 0.72, 0.5), accentMat, 0, -0.35, 0);
  add(new THREE.BoxGeometry(0.8, 0.18, 0.54), darkMat, 0, -0.72, 0);
  add(new THREE.BoxGeometry(0.22, 0.22, 0.1), glowMat, 0, -0.28, -0.25);
  // Shoulder pads
  [-0.5, 0.5].forEach((sx) => {
    add(new THREE.SphereGeometry(0.24, 12, 10), accentMat, sx, -0.08, 0);
    add(new THREE.BoxGeometry(0.22, 0.52, 0.24), suitMat, sx, -0.38, 0);
  });

  // Big chibi head + helmet + cat ears!
  const head = new THREE.Group();
  head.position.set(0, 0.58, 0);
  g.add(head);
  add(new THREE.SphereGeometry(0.66, 20, 16), helmetMat, 0, 0.08, 0.04, 0, 0, 0, head);
  add(new THREE.BoxGeometry(0.26, 0.72, 0.88), creamMat, 0, 0.36, 0.08, 0, 0, 0, head);
  // Face opening
  add(new THREE.BoxGeometry(0.86, 0.56, 0.26), skinMat, 0, -0.02, -0.52, 0, 0, 0, head);
  // Cute expressive eyes
  [-0.21, 0.21].forEach((sx) => {
    add(new THREE.BoxGeometry(0.16, 0.18, 0.08), eyeMat, sx, 0.02, -0.65, 0, 0, 0, head);
    add(new THREE.BoxGeometry(0.05, 0.06, 0.04), new THREE.MeshBasicMaterial({ color: "#ffffff" }), sx + 0.04, 0.06, -0.69, 0, 0, 0, head);
  });
  // Visor brim + ear glow pods
  add(new THREE.BoxGeometry(0.98, 0.1, 0.42), helmetMat, 0, 0.28, -0.62, 0.16, 0, 0, head);
  [-0.66, 0.66].forEach((sx) => {
    add(new THREE.CylinderGeometry(0.24, 0.24, 0.16, 14), creamMat, sx, 0.02, 0, 0, 0, Math.PI / 2, head);
    add(new THREE.CylinderGeometry(0.14, 0.14, 0.19, 12), glowMat, sx, 0.02, 0, 0, 0, Math.PI / 2, head);
  });
  // Signature cat ears!
  [-0.4, 0.4].forEach((sx) => {
    add(new THREE.ConeGeometry(0.24, 0.52, 4), creamMat, sx, 0.72, 0.02, 0.1, Math.PI / 4, sx < 0 ? 0.22 : -0.22, head);
    add(new THREE.ConeGeometry(0.13, 0.34, 4), glowMat, sx, 0.69, -0.05, 0.1, Math.PI / 4, sx < 0 ? 0.22 : -0.22, head);
  });

  // Twin Jetpack Thrusters + flickering cyan exhaust cones!
  const pack = new THREE.Group();
  pack.position.set(0, -0.28, 0.44);
  g.add(pack);
  add(new THREE.BoxGeometry(0.68, 0.62, 0.3), darkMat, 0, 0.04, 0, 0, 0, 0, pack);
  [-0.32, 0.32].forEach((sx) => {
    add(new THREE.CylinderGeometry(0.19, 0.23, 0.84, 12), accentMat, sx, 0.02, 0.12, 0.12, 0, 0, pack);
    add(new THREE.CylinderGeometry(0.14, 0.1, 0.18, 12), glowMat, sx, 0.44, 0.07, 0.12, 0, 0, pack);
    const fl = add(new THREE.ConeGeometry(0.18, 0.95, 10), flameMat, sx, -0.82, 0.22, Math.PI + 0.12, 0, 0, pack);
    pilotFlames.push(fl);
  });

  // Handheld Plasma Blaster
  pilotBlaster = new THREE.Group();
  pilotBlaster.position.set(0.62, -0.32, -0.54);
  g.add(pilotBlaster);
  add(new THREE.BoxGeometry(0.24, 0.3, 0.82), accentMat, 0, 0, -0.2, 0, 0, 0, pilotBlaster);
  add(new THREE.BoxGeometry(0.2, 0.16, 0.56), creamMat, 0, 0.14, -0.1, 0, 0, 0, pilotBlaster);
  add(new THREE.CylinderGeometry(0.08, 0.08, 0.22, 10), glowMat, 0, 0.02, -0.62, Math.PI / 2, 0, 0, pilotBlaster);
  pilotMuzzle = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 10, 10),
    new THREE.MeshBasicMaterial({ color: "#ffbf47", transparent: true, opacity: 0 })
  );
  pilotMuzzle.position.set(0, 0.02, -0.78);
  pilotBlaster.add(pilotMuzzle);

  g.scale.setScalar(1.38);
  g.rotation.y = Math.PI; // face the camera (+Z) so the visor, cat ears & blaster show!
  return g;
}

// Hero Aircraft / Pilot Container
const heroRig = new THREE.Group();
heroRig.position.set(1.5, 1.55, 0.5);
scene.add(heroRig);

let jetModel = null;
const paperModel = createPaperPlane("#f0653e");
paperModel.visible = false;
heroRig.add(paperModel);

const pilotModel = createJetstrikePilot("#f0653e");
pilotModel.visible = false;
heroRig.add(pilotModel);

// Translucent Energy Shield Bubble (Jetstrike Ability!)
const shieldBubble = new THREE.Mesh(
  new THREE.IcosahedronGeometry(3.25, 2),
  new THREE.MeshBasicMaterial({ color: "#3ff0ff", transparent: true, opacity: 0.0, wireframe: true })
);
const shieldCore = new THREE.Mesh(
  new THREE.SphereGeometry(3.2, 24, 18),
  new THREE.MeshBasicMaterial({ color: "#3ff0ff", transparent: true, opacity: 0.0, depthWrite: false, side: THREE.DoubleSide })
);
shieldBubble.visible = false;
shieldCore.visible = false;
heroRig.add(shieldBubble, shieldCore);
let shieldOn = false;

let currentCraft = "jet";
let currentPaint = "#f0653e";
const jetPaintMeshes = [];
const beams = [];

// Animated props arrays
const coins = [];
const clouds = [];
const hoops = [];
const peakMats = [];
const windmillBlades = [];
const balloons = [];
const missiles = [];
const smokePuffs = [];
let craneModel = null;

// Load actual .glb models from Paper Plane Adventure!
const loader = new GLTFLoader();
const loaderFill = document.getElementById("loader-fill");
const loaderEl = document.getElementById("loader");
const modelFiles = [
  "jet_air.glb", "crane.glb", "hoop.glb", "windmill.glb", "cloud.glb",
  "balloon.glb", "coin.glb", "peak.glb", "tree_cone.glb", "hangar.glb", "tank.glb"
];
let loadedCount = 0;

function loadGlb(file) {
  return new Promise((resolve) => {
    loader.load(
      `assets/models/${file}`,
      (gltf) => {
        loadedCount++;
        loaderFill.style.width = `${Math.round((loadedCount / modelFiles.length) * 100)}%`;
        resolve(gltf.scene);
      },
      undefined,
      () => {
        loadedCount++;
        resolve(null);
      }
    );
  });
}

function enableShadows(obj) {
  obj.traverse((c) => {
    if (c.isMesh) {
      c.castShadow = true;
      c.receiveShadow = true;
    }
  });
}

async function populateWorld() {
  const [jet, crane, hoop, windmill, cloud, balloon, coin, peak, tree, hangar, tank] = await Promise.all(
    modelFiles.map(loadGlb)
  );

  // 1. Hero Fighter Jet (jet_air.glb)
  if (jet) {
    jetModel = jet;
    enableShadows(jetModel);
    // Normalize & face nicely toward front-left
    const box = new THREE.Box3().setFromObject(jetModel);
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    jetModel.scale.setScalar(5.8 / maxDim);
    jetModel.rotation.y = Math.PI;
    jetModel.traverse((c) => {
      if (c.isMesh && c.material) {
        c.material = c.material.clone();
        // Identify main fuselage/wings by color luminance (skip yellow canopy/white missiles)
        const col = c.material.color;
        if (col && col.r > 0.35 && !(col.r > 0.85 && col.g > 0.8 && col.b > 0.75) && !(col.r > 0.85 && col.g > 0.75 && col.b < 0.4)) {
          jetPaintMeshes.push(c.material);
        }
      }
    });
    heroRig.add(jetModel);
    applyPaint(currentPaint);
  } else {
    paperModel.visible = true;
    currentCraft = "paper";
  }

  // 2. Origami Crane flying escort
  if (crane) {
    craneModel = crane;
    enableShadows(craneModel);
    craneModel.scale.setScalar(1.35);
    craneModel.position.set(-4.2, 3.2, -3.5);
    scene.add(craneModel);
  }

  // 3. Checkpoint Hoops
  if (hoop) {
    const hoopCoords = [[-2.5, 0.8, -8], [5.8, 2.0, -14], [-6.8, 2.6, -15]];
    hoopCoords.forEach(([x, y, z], i) => {
      const h = hoop.clone(true);
      h.scale.setScalar(0.55);
      h.position.set(x, y, z);
      h.rotation.y = i * 0.4 - 0.3;
      worldGroup.add(h);
      hoops.push(h);
    });
  }

  // 4. Hangar & Tank on floating base
  if (hangar) {
    enableShadows(hangar);
    hangar.scale.setScalar(0.45);
    hangar.position.set(-6.4, -5.05, -4.5);
    hangar.rotation.y = Math.PI * 0.35;
    worldGroup.add(hangar);
  }
  if (tank) {
    enableShadows(tank);
    tank.scale.setScalar(0.7);
    tank.position.set(5.4, -5.05, -1.8);
    tank.rotation.y = -0.65;
    worldGroup.add(tank);
  }

  // 5. Windmill
  if (windmill) {
    enableShadows(windmill);
    windmill.scale.setScalar(0.55);
    windmill.position.set(6.8, -5.05, -7.8);
    windmill.rotation.y = -0.5;
    worldGroup.add(windmill);
    windmill.traverse((c) => {
      if (c.name && c.name.toLowerCase().includes("blade")) windmillBlades.push(c);
    });
  }

  // 6. Hot-air Balloon
  if (balloon) {
    const b1 = balloon.clone(true);
    b1.scale.setScalar(0.72);
    b1.position.set(-12, 4.5, -17);
    scene.add(b1);
    balloons.push({ obj: b1, baseY: 4.5, phase: 0 });
    const b2 = balloon.clone(true);
    b2.scale.setScalar(0.52);
    b2.position.set(13, 6.2, -22);
    scene.add(b2);
    balloons.push({ obj: b2, baseY: 6.2, phase: 2.1 });
  }

  // 7. Spinning Collectible Coins
  if (coin) {
    for (let i = 0; i < 6; i++) {
      const c = coin.clone(true);
      c.scale.setScalar(0.6);
      c.position.set(-2.5 + i * 1.15, 0.2 + Math.sin(i * 0.7) * 0.7, -5.5 - i * 1.2);
      worldGroup.add(c);
      coins.push(c);
    }
  }

  // 8. Low-Poly Mountains Ring (shared material = 12x fewer uniform updates!)
  if (peak) {
    const sharedPeakMat = new THREE.MeshStandardMaterial({ color: BIOMES.meadow.peak, roughness: 0.94, flatShading: true });
    peakMats.push(sharedPeakMat);
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2 + 0.2;
      const rad = 36 + (i % 3) * 10;
      const pk = peak.clone(true);
      const s = 1.45 + (i % 4) * 0.45;
      pk.scale.set(s, s * 1.15, s);
      pk.position.set(Math.cos(ang) * rad, -14, Math.sin(ang) * rad - 8);
      pk.rotation.y = ang;
      pk.traverse((m) => {
        if (m.isMesh) m.material = sharedPeakMat;
      });
      scene.add(pk);
    }
  }

  // 9. Low-Poly Trees on Island
  if (tree) {
    const spots = [[-9.5, 2], [-10.5, -2.5], [9.2, -3.5], [8.5, 1.5], [-4.5, -10], [4.5, -11], [-8, -9]];
    spots.forEach(([x, z], i) => {
      const t = tree.clone(true);
      const s = 0.48 + (i % 3) * 0.14;
      t.scale.setScalar(s);
      t.position.set(x, -5.05, z);
      t.rotation.y = i * 1.2;
      worldGroup.add(t);
    });
  }

  // 10. Drifting Low-Poly Clouds
  if (cloud) {
    for (let i = 0; i < 9; i++) {
      const cl = cloud.clone(true);
      const s = 0.8 + (i % 3) * 0.45;
      cl.scale.setScalar(s);
      cl.position.set(-28 + i * 7.5, 6.5 + (i % 4) * 2.4, -22 - (i % 3) * 12);
      scene.add(cl);
      clouds.push({ obj: cl, spd: 0.4 + (i % 3) * 0.25 });
    }
  }

  renderer.shadowMap.needsUpdate = true;
  setTimeout(() => loaderEl.classList.add("done"), 320);
}
populateWorld();

// ============================================================================
// INTERACTIVE CONTROLS
// ============================================================================
function applyPaint(hex) {
  currentPaint = hex;
  const col = new THREE.Color(hex);
  jetPaintMeshes.forEach((m) => m.color.copy(col));
  paperModel.traverse((c) => {
    if (c.isMesh && c.userData.paintable) {
      c.material.color.copy(col);
    }
  });
  if (pilotPaintMats.length) {
    pilotPaintMats[0].color.copy(col);
  }
}

const fireBtnEl = document.getElementById("btn-fire");
const rollBtnEl = document.getElementById("btn-roll");
const shieldBtnEl = document.getElementById("btn-shield");

function setCraft(craft) {
  currentCraft = craft;
  document.querySelectorAll("[data-craft]").forEach((b) => b.classList.toggle("active", b.dataset.craft === craft));
  if (jetModel) jetModel.visible = craft === "jet";
  paperModel.visible = craft === "paper";
  pilotModel.visible = craft === "pilot";
  popScale = 0.55;
  renderer.shadowMap.needsUpdate = true;
  if (craft === "pilot") {
    fireBtnEl.textContent = "⚡ Fire Laser";
    rollBtnEl.textContent = "↑ Jet Boost";
    sfx.craftSwitch(false);
  } else {
    fireBtnEl.textContent = "🚀 Fire Missile";
    rollBtnEl.textContent = "↻ Barrel Roll";
    sfx.craftSwitch(craft === "paper");
  }
}

// Craft switch buttons
document.querySelectorAll("[data-craft]").forEach((btn) => {
  btn.addEventListener("click", () => setCraft(btn.dataset.craft));
});

// Quick button from Jetstrike Arena section
const inspectPilotBtn = document.getElementById("btn-inspect-pilot");
if (inspectPilotBtn) {
  inspectPilotBtn.addEventListener("click", () => {
    setCraft("pilot");
    document.getElementById("hangar").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => triggerRoll(), 350);
  });
}

// Shield toggle
function toggleShield() {
  shieldOn = !shieldOn;
  if (shieldBtnEl) shieldBtnEl.textContent = shieldOn ? "🛡 Shield: ON" : "🛡 Shield: OFF";
  sfx.shield(shieldOn);
}
if (shieldBtnEl) shieldBtnEl.addEventListener("click", toggleShield);

// Paint swatches
document.querySelectorAll(".swatch").forEach((sw) => {
  sw.addEventListener("click", () => {
    document.querySelectorAll(".swatch").forEach((s) => s.classList.remove("active"));
    sw.classList.add("active");
    applyPaint(sw.dataset.color);
    sfx.paintPop();
  });
});

// Biome target state (smooth lerp, sleeps once converged!)
let targetBiome = BIOMES.meadow;
let starTargetOpacity = 0.0;
let biomeDirty = false;
document.querySelectorAll("[data-biome]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-biome]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const key = btn.dataset.biome;
    targetBiome = BIOMES[key];
    starTargetOpacity = key === "dusk" ? 0.95 : 0.0;
    biomeDirty = true;
    sfx.biomeShift(key);
  });
});

// Barrel roll / dodge action
let rollProgress = 1.0;
let popScale = 1.0;
function triggerRoll() {
  rollProgress = 0.0;
  sfx.dodge();
}
document.getElementById("btn-roll").addEventListener("click", triggerRoll);

// Fire 3D wing missile with smoke trail & rocket SFX!
const missileGeo = new THREE.ConeGeometry(0.18, 1.35, 8);
missileGeo.rotateX(-Math.PI * 0.5);
const missileMat = new THREE.MeshStandardMaterial({ color: "#fdf6e6", emissive: "#ff6633", emissiveIntensity: 0.7 });
const puffGeo = new THREE.SphereGeometry(0.22, 8, 8);
const MAX_PUFFS = 40;

function spawnMissile(side) {
  const m = new THREE.Mesh(missileGeo, missileMat);
  const start = new THREE.Vector3(side * 1.4, -0.35, -0.4);
  heroRig.localToWorld(start);
  m.position.copy(start);
  const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(heroRig.quaternion).normalize();
  m.lookAt(start.clone().add(forward));
  scene.add(m);
  missiles.push({ mesh: m, dir: forward, life: 2.2, puffT: 0 });
  sfx.missile();
}

const beamGeo = new THREE.CylinderGeometry(0.09, 0.09, 5.2, 8);
beamGeo.rotateX(Math.PI / 2);

function spawnLaser() {
  const b = new THREE.Mesh(beamGeo, new THREE.MeshBasicMaterial({ color: "#3ff0ff", transparent: true, opacity: 0.95 }));
  const start = new THREE.Vector3(-0.86, -0.42, 1.6);
  heroRig.localToWorld(start);
  b.position.copy(start);
  const forward = new THREE.Vector3(0, 0, 1).applyQuaternion(heroRig.quaternion).normalize();
  b.lookAt(start.clone().add(forward));
  scene.add(b);
  beams.push({ mesh: b, dir: forward, life: 0.85 });
  pilotRecoil = 1.0;
  if (pilotMuzzle) pilotMuzzle.material.opacity = 1.0;
  sfx.blaster();
}

let missileSide = 1;
function triggerFire() {
  if (currentCraft === "pilot") {
    spawnLaser();
  } else {
    spawnMissile(missileSide);
    missileSide *= -1;
  }
}
fireBtnEl.addEventListener("click", triggerFire);

// Keyboard shortcuts: F = fire, R = dodge/boost, E = shield
window.addEventListener("keydown", (e) => {
  if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
  const k = e.key.toLowerCase();
  if (k === "f") {
    triggerFire();
  } else if (k === "r") {
    triggerRoll();
  } else if (k === "e") {
    toggleShield();
  }
});

// Free Orbit Toggle
let orbitMode = false;
const orbitBtn = document.getElementById("btn-orbit");
const exitPill = document.getElementById("exit-orbit-pill");
const statusEl = document.getElementById("hangar-status");

function setOrbit(on) {
  orbitMode = on;
  controls.enabled = on;
  document.body.classList.toggle("orbit-mode", on);
  exitPill.classList.toggle("hidden", !on);
  orbitBtn.textContent = on ? "🎥 Free Orbit: ON" : "🎥 Free Orbit: OFF";
  statusEl.innerHTML = on
    ? "<strong>Free Orbit Active</strong> — Drag to rotate, scroll to zoom around the real game diorama!"
    : "Tip: Press <code>F</code> to fire, <code>R</code> to dodge/boost, <code>E</code> for shield. Click <strong>Free Orbit</strong> to inspect 360°.";
  sfx.orbitBeep(on);
  if (on) {
    controls.target.copy(heroRig.position);
  }
}
orbitBtn.addEventListener("click", () => setOrbit(!orbitMode));
exitPill.addEventListener("click", () => setOrbit(false));

// Scroll & Mouse parallax state
let scrollTarget = 0;
let scrollCur = 0;
const mouse = { x: 0, y: 0 };
window.addEventListener("scroll", () => {
  const maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  scrollTarget = Math.min(1, Math.max(0, window.scrollY / maxS));
}, { passive: true });
window.addEventListener("pointermove", (e) => {
  mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
  mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
}, { passive: true });

// Camera waypoints across page scroll
const WAYPOINTS = [
  { pos: new THREE.Vector3(7.2, 3.2, 9.8),  tgt: new THREE.Vector3(-0.2, 1.1, 0),   hero: new THREE.Vector3(2.2, 1.5, 0.5),  rotY: -0.45 },
  { pos: new THREE.Vector3(-5.8, 3.8, 12.2), tgt: new THREE.Vector3(1.0, 0.4, -2.5), hero: new THREE.Vector3(-0.2, 1.2, -1.0), rotY: 0.55 },
  { pos: new THREE.Vector3(-1.4, 2.5, 8.2),  tgt: new THREE.Vector3(1.8, 1.2, 0.2),  hero: new THREE.Vector3(-2.1, 1.4, 0.4),  rotY: 0.72 },
  { pos: new THREE.Vector3(12.5, 7.6, 14.5), tgt: new THREE.Vector3(0, -1.5, -4),    hero: new THREE.Vector3(0, 1.8, -2.0),   rotY: -0.9 },
  { pos: new THREE.Vector3(-10, 8.8, 16.0),  tgt: new THREE.Vector3(0, -1.0, -4),    hero: new THREE.Vector3(2.0, 2.8, -4.0),  rotY: 0.85 },
];

const tmpColor = new THREE.Color();
const tmpPos = new THREE.Vector3();
const tmpTgt = new THREE.Vector3();
const tmpHero = new THREE.Vector3();
const clock = new THREE.Clock();

let tabHidden = false;
document.addEventListener("visibilitychange", () => {
  tabHidden = document.hidden;
  if (!tabHidden) clock.getDelta();
});

function animate() {
  requestAnimationFrame(animate);
  if (tabHidden) return;
  const dt = Math.min(0.05, clock.getDelta());
  const t = clock.elapsedTime;

  // Smooth biome transitions (skip work once converged!)
  if (biomeDirty) {
    const lRate = 1 - Math.exp(-3.6 * dt);
    skyUniforms.uTop.value.lerp(tmpColor.set(targetBiome.top), lRate);
    skyUniforms.uMid.value.lerp(tmpColor.set(targetBiome.mid), lRate);
    skyUniforms.uBot.value.lerp(tmpColor.set(targetBiome.bot), lRate);
    fog.color.lerp(tmpColor.set(targetBiome.fog), lRate);
    sunLight.color.lerp(tmpColor.set(targetBiome.sun), lRate);
    sunLight.intensity += (targetBiome.sunInt - sunLight.intensity) * lRate;
    hemiLight.color.lerp(tmpColor.set(targetBiome.amb), lRate);
    islandMat.color.lerp(tmpColor.set(targetBiome.ground), lRate);
    starMat.opacity += (starTargetOpacity - starMat.opacity) * lRate;
    const pkCol = tmpColor.set(targetBiome.peak);
    peakMats.forEach((m) => m.color.lerp(pkCol, lRate * 0.8));
    if (
      Math.abs(sunLight.intensity - targetBiome.sunInt) < 0.01 &&
      Math.abs(starTargetOpacity - starMat.opacity) < 0.01 &&
      Math.abs(fog.color.r - tmpColor.set(targetBiome.fog).r) < 0.005
    ) {
      biomeDirty = false;
    }
  }

  // Scroll-guided choreography
  scrollCur += (scrollTarget - scrollCur) * (1 - Math.exp(-5.0 * dt));
  const scaled = scrollCur * (WAYPOINTS.length - 1);
  const i0 = Math.min(WAYPOINTS.length - 2, Math.floor(scaled));
  const frac = scaled - i0;
  const e = frac * frac * (3 - 2 * frac);
  const wA = WAYPOINTS[i0];
  const wB = WAYPOINTS[i0 + 1];

  tmpHero.lerpVectors(wA.hero, wB.hero, e);
  heroRig.position.lerp(tmpHero, 1 - Math.exp(-4.5 * dt));
  heroRig.position.y += Math.sin(t * 2.1) * 0.008;

  // Barrel roll + gentle banking
  let rollExtra = 0;
  if (rollProgress < 1.0) {
    rollProgress = Math.min(1.0, rollProgress + dt * 1.45);
    const re = rollProgress < 0.5 ? 2 * rollProgress * rollProgress : 1 - Math.pow(-2 * rollProgress + 2, 2) / 2;
    rollExtra = re * Math.PI * 2;
  }
  const targetYaw = THREE.MathUtils.lerp(wA.rotY, wB.rotY, e) + mouse.x * 0.14;
  heroRig.rotation.y += (targetYaw - heroRig.rotation.y) * (1 - Math.exp(-4 * dt));
  heroRig.rotation.z = Math.sin(t * 1.3) * 0.08 + rollExtra - mouse.x * 0.08;
  heroRig.rotation.x = Math.cos(t * 1.1) * 0.05 - mouse.y * 0.06;

  // Craft switch pop scale
  popScale += (1.0 - popScale) * (1 - Math.exp(-10 * dt));
  heroRig.scale.setScalar(popScale);

  // Camera follow when NOT in free orbit mode
  if (!orbitMode) {
    tmpPos.lerpVectors(wA.pos, wB.pos, e);
    if (!REDUCE_MOTION) {
      tmpPos.x += mouse.x * 0.65;
      tmpPos.y += -mouse.y * 0.45;
    }
    tmpTgt.lerpVectors(wA.tgt, wB.tgt, e);
    camera.position.lerp(tmpPos, 1 - Math.exp(-4.2 * dt));
    controls.target.lerp(tmpTgt, 1 - Math.exp(-5.0 * dt));
    camera.lookAt(controls.target);
  } else {
    controls.update();
  }

  // World ambient animations
  coins.forEach((c, i) => { c.rotation.y += dt * 2.2; c.position.y += Math.sin(t * 2.4 + i) * 0.0025; });
  clouds.forEach((cl) => {
    cl.obj.position.x += cl.spd * dt;
    if (cl.obj.position.x > 38) cl.obj.position.x = -38;
  });
  balloons.forEach((b) => { b.obj.position.y = b.baseY + Math.sin(t * 0.8 + b.phase) * 0.8; });
  windmillBlades.forEach((b) => { b.rotation.z += dt * 1.1; });
  hoops.forEach((h, i) => { h.rotation.z = Math.sin(t * 0.9 + i) * 0.05; });
  if (craneModel) {
    craneModel.position.x = Math.cos(t * 0.45) * 9.5;
    craneModel.position.z = Math.sin(t * 0.45) * 7.5 - 3;
    craneModel.position.y = 3.2 + Math.sin(t * 1.6) * 0.55;
    craneModel.rotation.y = -t * 0.45;
  }

  // Update shield bubble shimmer (skip draw calls when hidden!)
  const shTarget = shieldOn ? 0.42 : 0.0;
  shieldBubble.material.opacity += (shTarget - shieldBubble.material.opacity) * (1 - Math.exp(-8 * dt));
  shieldCore.material.opacity += ((shieldOn ? 0.14 : 0.0) - shieldCore.material.opacity) * (1 - Math.exp(-8 * dt));
  const showShield = shieldBubble.material.opacity > 0.01;
  shieldBubble.visible = showShield;
  shieldCore.visible = showShield;
  if (showShield) {
    shieldBubble.rotation.y += dt * 0.7;
    shieldBubble.rotation.x += dt * 0.25;
  }

  // Jetstrike Pilot thruster flicker & blaster recoil
  if (pilotModel.visible) {
    const boost = rollProgress < 1.0 ? 2.1 : 1.0;
    pilotFlames.forEach((fl, i) => {
      fl.scale.y = boost * (0.82 + Math.sin(t * 42 + i * 2) * 0.25);
    });
    if (pilotRecoil > 0) {
      pilotRecoil = Math.max(0, pilotRecoil - dt * 6.5);
      if (pilotBlaster) pilotBlaster.position.z = -0.54 + pilotRecoil * 0.24;
      if (pilotMuzzle) pilotMuzzle.material.opacity = pilotRecoil;
    }
  }

  // Update plasma laser beams
  for (let i = beams.length - 1; i >= 0; i--) {
    const b = beams[i];
    b.life -= dt;
    b.mesh.position.addScaledVector(b.dir, dt * 44);
    b.mesh.material.opacity = Math.max(0, b.life * 1.15);
    if (b.life <= 0) {
      scene.remove(b.mesh);
      b.mesh.material.dispose();
      beams.splice(i, 1);
    }
  }

  // Update launched missiles & smoke trail puffs
  for (let i = missiles.length - 1; i >= 0; i--) {
    const m = missiles[i];
    m.life -= dt;
    m.mesh.position.addScaledVector(m.dir, dt * 26);
    m.puffT -= dt;
    if (m.puffT <= 0 && smokePuffs.length < MAX_PUFFS) {
      m.puffT = 0.036;
      const pm = new THREE.MeshBasicMaterial({ color: "#fdf6e6", transparent: true, opacity: 0.72 });
      const p = new THREE.Mesh(puffGeo, pm);
      p.position.copy(m.mesh.position);
      scene.add(p);
      smokePuffs.push({ mesh: p, life: 0.75 });
    }
    if (m.life <= 0) {
      scene.remove(m.mesh);
      missiles.splice(i, 1);
    }
  }
  for (let i = smokePuffs.length - 1; i >= 0; i--) {
    const s = smokePuffs[i];
    s.life -= dt;
    s.mesh.scale.addScalar(dt * 1.9);
    s.mesh.material.opacity = Math.max(0, s.life * 0.95);
    if (s.life <= 0) {
      scene.remove(s.mesh);
      s.mesh.material.dispose();
      smokePuffs.splice(i, 1);
    }
  }

  renderer.render(scene, camera);
}
animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
