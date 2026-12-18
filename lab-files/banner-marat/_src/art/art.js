import { makeLight } from "./light.js";
const modes = {
  focus: [7, 0, 0],
  marks: [8, 0, 0],
  ti26: [6, 0, -1],
  radius: [3, 1, 3],
  halo: [2, 2, 0],
};
export const poses = [
  "countdown",
  "hourglass",
  "headset",
  "delay",
  "waiting",
  "postponed",
  "unknown",
  "pause",
  "break",
  "f2a",
  "f3a",
];
export function createStage() {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let engine,
    frame,
    current,
    active,
    failed = false;
  const cards = new Map();
  const stills = new Map();
  function ensureEngine() {
    if (failed) return;
    if (!engine) {
      try {
        engine = makeLight(1072, 602);
      } catch {
        failed = true;
        active = null;
        return;
      }
      engine.canvas.className = "backdrop";
      engine.canvas.addEventListener("webglcontextlost", () => {
        failed = true;
        sync();
      });
    }
  }
  function sync() {
    const next = motion.matches || document.hidden || failed ? null : current;
    if (active === next) return;
    cancelAnimationFrame(frame);
    if (active && next && active.isConnected) {
      const still = engine.canvas.cloneNode();
      still.getContext("2d").drawImage(engine.canvas, 0, 0);
      engine.canvas.after(still);
      still.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 680,
        easing: "ease-in-out",
        fill: "forwards",
      }).onfinish = () => still.remove();
    }
    engine?.canvas.remove();
    active = next;
    if (!active) return;
    const { args, poster } = cards.get(active);
    ensureEngine();
    if (!engine) return;
    poster.after(engine.canvas);
    const start = performance.now();
    let last = -100;
    function tick(now) {
      if (now - last >= 32) {
        engine.draw(
          args[0],
          args[1],
          (now - start) % 6000,
          args[2],
          args[3],
          args[4],
          false,
          args[5],
        );
        last = now;
      }
      frame = requestAnimationFrame(tick);
    }
    tick(start);
  }
  function attach(host, s) {
    const photos = s.players || [],
      marks = s.marks || [];
    const layer = document.createElement("span");
    layer.setAttribute("aria-hidden", "true");
    const game = s.game;
    const url = (file) =>
      new URL(file, new URL(s.base || "./", import.meta.url)).href;
    const preset = s.ti26
      ? "ti26"
      : game === "cs2"
        ? "halo"
        : game === "lol"
          ? "radius"
          : photos.length
            ? "focus"
            : "marks";
    // look: colors — рисунок Марата в цвете игры; game — свой рисунок игры (лаба banner-marat v3, v4)
    const [m, v, p] = s.look === "spectrum" ? s.pattern : s.look === "game" ? [{ dota2: 10, cs2: 11, lol: 12 }[game], 0, 0] : modes[preset];
    layer.className =
      "gs-art mode" + m + (m === 2 ? " halo" : s.ti26 ? " ti" : "") + (s.look ? " is-game" : "");
    layer.dataset.game = game;
    layer.dataset.lineup = s.lineup || "a";
    const poster = new Image();
    poster.className = "backdrop";
    poster.alt = "";
    poster.src = url("posters/" + preset + ".webp");
    layer.append(poster);
    const colors = s.ti26 || s.look ? null : s.colors;
    const args = [m, v, p, s.grain ?? 2, colors, s.look ? s.tones || game : null];
    if (colors || s.look || args[3] !== 2) {
      ensureEngine();
      if (engine && !failed) {
        const key = JSON.stringify(args);
        if (!stills.has(key)) {
          if (stills.size >= 12) stills.delete(stills.keys().next().value);
          const canvas = engine.draw(m, v, 0, p, args[3], colors, false, args[5]);
          stills.set(key, canvas.toDataURL("image/webp", 0.94));
        }
        poster.src = stills.get(key);
      }
    }
    cards.set(layer, { args, poster });
    let revision = 0;
    function hide() {
      layer.style.display = "none";
      if (current === layer) {
        current = null;
        sync();
      }
    }
    poster.onerror = hide;
    function subjects(usePlayers) {
      const list = usePlayers ? photos : marks;
      if (![2, 4].includes(list.length) || list.some((x) => !x)) {
        if (usePlayers) subjects(false);
        else if (!s.look) hide(); // v3, v4: логотипов нет — остаётся фон игры
        return;
      }
      const token = ++revision;
      layer.querySelectorAll(".subject").forEach((e) => e.remove());
      layer.dataset.cast = !usePlayers
        ? "marks"
        : list.length === 4
          ? "four"
          : game === "dota2"
            ? "duel"
            : game;
      list.forEach((name, j) => {
        const img = new Image();
        img.alt = "";
        img.className =
          "subject side" +
          (j % 2) +
          (usePlayers
            ? " athlete " + (list.length === 4 && j < 2 ? "rear" : "front")
            : " symbol");
        img.onerror = () => {
          if (revision === token) {
            if (usePlayers) subjects(false);
            else hide();
          }
        };
        img.src = usePlayers ? url("portraits/" + name + ".webp") : name;
        layer.append(img);
      });
    }
    subjects(!!photos.length);
    const label = document.createElement("span");
    label.className = "discipline";
    if (s.icon) {
      const icon = new Image();
      icon.alt = "";
      icon.src = s.icon;
      icon.onerror = () => icon.remove();
      label.append(icon);
    }
    label.append({ lol: "LoL", cs2: "CS2", dota2: "Dota 2" }[game]);
    layer.append(label);
    if (s.tour) {
      // v6: метка есть у каждого турнира — коротко на узкой афише, целиком на раскрытой; номер съезжает вслед за названием
      const tag = document.createElement("span");
      tag.className = "ti-mark tour-mark";
      for (const [el, text] of [["b", s.tour.short], ["span", s.tour.full]]) {
        const box = document.createElement(el), inner = document.createElement("i");
        inner.textContent = text;
        box.append(inner);
        tag.append(box);
      }
      if (s.tour.num) {
        const num = document.createElement("em");
        num.textContent = s.tour.num;
        tag.append(num);
      }
      layer.append(tag);
    } else if (s.ti26) {
      const tag = document.createElement("span");
      tag.className = "ti-mark";
      tag.innerHTML = "<b>TI</b><span>THE INTERNATIONAL</span>26";
      layer.append(tag);
    }
    host.append(layer);
    return {
      select(on) {
        if (on && !layer.style.display) current = layer;
        else if (current === layer) current = null;
        queueMicrotask(sync);
      },
      remove() {
        if (current === layer) current = null;
        cards.delete(layer);
        layer.remove();
        queueMicrotask(sync);
      },
    };
  }
  motion.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  return {
    attach,
    dispose() {
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      current = null;
      sync();
      cards.forEach((_, e) => e.remove());
      cards.clear();
      stills.clear();
      engine?.canvas
        .getContext("webgl2")
        ?.getExtension("WEBGL_lose_context")
        ?.loseContext();
      engine = null;
      failed = false;
    },
  };
}
