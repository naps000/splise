/* Hero: two loose bundles of strands (emails, PDFs, sheets) are spliced into one ordered band.
   The upper bundle becomes the midnight half, the lower one the cobalt half: the mark, drawn in lines.
   One draw-in on load, then still. Only the pointer moves the loose ends. */
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js";

const host = document.getElementById("hero-visual");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function css(name, fallback) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return v || fallback;
}

function start() {
  if (!host) return;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  } catch (e) {
    return; // keep the static poster
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  host.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
  camera.position.z = 5;

  const N = 22;          // strands per bundle
  const P = 180;         // points per strand
  const X0 = -1.0, X1 = 1.0;
  const BAND = 0.30;     // half height of the joined band
  const rand = mulberry32(7);

  const strands = [];
  const matTop = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.62 });
  const matBot = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.78 });

  for (let b = 0; b < 2; b++) {
    for (let i = 0; i < N; i++) {
      const top = b === 0;
      // where this strand ends up inside the joined band (top bundle -> upper half)
      const k = (i + 0.5) / N;
      const target = top ? BAND * (1 - k) + 0.006 : -BAND * k - 0.006;
      // where it starts on the loose side
      const startY = (top ? 0.48 : -0.48) + (rand() - 0.5) * 0.62;
      const freq = 2.2 + rand() * 3.4;
      const amp = 0.025 + rand() * 0.07;
      const phase = rand() * Math.PI * 2;
      const geo = new THREE.BufferGeometry();
      const pos = new Float32Array(P * 3);
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const line = new THREE.Line(geo, top ? matTop : matBot);
      scene.add(line);
      strands.push({ geo, pos, target, startY, freq, amp, phase, top });
    }
  }

  let width = 1, height = 1, aspect = 1;
  let pointer = { x: 0, y: 0, active: false };
  let progress = reduce ? 1 : 0;
  let t0 = performance.now();
  let visible = true;
  let needsFrame = true;

  function smooth(a, b, x) { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }

  function layout() {
    const r = host.getBoundingClientRect();
    width = Math.max(1, r.width); height = Math.max(1, r.height);
    aspect = width / height;
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    camera.left = -aspect; camera.right = aspect; camera.top = 1; camera.bottom = -1;
    camera.updateProjectionMatrix();
    needsFrame = true;
  }

  function colors() {
    matTop.color = new THREE.Color(css("--fg", "#0B1A2E"));
    matBot.color = new THREE.Color(css("--accent-strong", "#3D6BFF"));
    needsFrame = true;
  }

  function build() {
    const sx = aspect * 0.98;
    const px = pointer.x * aspect, py = pointer.y;
    for (const s of strands) {
      for (let j = 0; j < P; j++) {
        const u = j / (P - 1);
        const xn = X0 + (X1 - X0) * u;           // -1 .. 1
        const join = smooth(-0.85, -0.08, xn);   // 0 loose -> 1 joined
        let wobble = Math.sin(xn * s.freq * 3.0 + s.phase) * s.amp * (1 - join);
        if (pointer.active && !reduce) {
          const dx = xn * sx - px, dy = s.startY - py;
          const near = Math.exp(-(dx * dx * 2.2 + dy * dy * 4.0));
          wobble += Math.sin(xn * 9 + s.phase + px * 2) * 0.05 * near * (1 - join);
        }
        const y = (s.startY + wobble) * (1 - join) + s.target * join;
        s.pos[j * 3] = xn * sx;
        s.pos[j * 3 + 1] = y;
        s.pos[j * 3 + 2] = 0;
      }
      s.geo.attributes.position.needsUpdate = true;
      s.geo.setDrawRange(0, Math.max(2, Math.floor(P * progress)));
    }
  }

  function frame(now) {
    if (!reduce && progress < 1) {
      progress = Math.min(1, (now - t0) / 1500);
      progress = 1 - Math.pow(1 - progress, 3);
      needsFrame = true;
    }
    if (needsFrame && visible) {
      build();
      renderer.render(scene, camera);
      needsFrame = false;
    }
    requestAnimationFrame(frame);
  }

  host.addEventListener("pointermove", (e) => {
    const r = host.getBoundingClientRect();
    pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    pointer.y = -(((e.clientY - r.top) / r.height) * 2 - 1);
    pointer.active = true;
    needsFrame = true;
  });
  host.addEventListener("pointerleave", () => { pointer.active = false; needsFrame = true; });

  new ResizeObserver(layout).observe(host);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; if (visible) needsFrame = true; }).observe(host);
  }
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  mq.addEventListener && mq.addEventListener("change", colors);
  new MutationObserver(colors).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  layout();
  colors();
  host.classList.add("webgl-ready");
  host.style.pointerEvents = "auto";
  requestAnimationFrame(frame);
}

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

start();
