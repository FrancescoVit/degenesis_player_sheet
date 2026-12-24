// Small white pixel scenes in the empty part of the top bar, now and then:
// a wanderer walking by, a crow, drifting spores, or a generic object linked to
// the character's Cult (drawn from scratch: no Cult logos).
// Runs only during a scene (about 12 frames per second); off with "reduced motion".
// The canvas is created with the tab bar, after the sheet has loaded: wait for it.
(function waitForStrip(tries = 0) {
  const canvas = document.getElementById("pixel-strip");
  if (!canvas) { if (tries < 60) setTimeout(() => waitForStrip(tries + 1), 500); return; }
  if (!canvas.getContext) return;
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = canvas.getContext("2d");
  const P = 2; // one art pixel = 2 CSS pixels
  const FPS = 12;

  const S = (rows) => rows.map((r) => [...r].map((c) => c === "#"));
  const SPRITES = {
    walkA: S(["..##....", ".####...", ".#.##...", "..##..#.", ".####.#.", "#.##.##.", "..##..#.", "..##..#.", ".#..#.#.", ".#..#.#.", "#....##."]),
    walkB: S(["..##....", ".####...", ".#.##...", "..##..#.", ".####.#.", "#.##.##.", "..##..#.", "..##..#.", "..##..#.", "..#.#.#.", "..#.#.#."]),
    crowA: S(["#.......#", "##.....##", ".##.#.##.", "..#####..", "....#...."]),
    crowB: S([".........", "....#....", "..#####..", ".##...##.", "#.......#"]),
    rock: S(["..##..", ".####.", "######"]),
  };
  // Generic objects evoking each Cult (keys: English Cult names used by the sheet).
  const OBJECTS = {
    Spitalians: S(["........#", ".......#.", "......#..", ".....##..", "....###..", "...###...", "..###....", ".#.#.....", "#........"]),
    // Chronicler: hood, smooth mask and round lenses (generic, not taken from any artwork)
    Chroniclers: S(["....#####....", "..##.....##..", ".#.#######.#.", "#.#...#...#.#", "#.#.#.#.#.#.#", "#.#...#...#.#", "#.#########.#", "#..##.#.##..#", ".#..#####..#.", ".#...###...#.", "..#.......#..", "...#.....#..."]),
    Judges: S(["..#####..", "..#####..", "..#####..", "....#....", "....#....", "....#....", "....#....", "...###..."]),
    Scrappers: S(["...#.#...", "..#####..", ".##...##.", "##.....##", ".#..#..#.", "##.....##", ".##...##.", "..#####..", "...#.#..."]),
    Anabaptists: S(["....#....", "...###...", "..##.##..", "...###...", "..#####..", "....#....", "....#....", "....#...."]),
    Jehammedans: S([".##...##.", "#..#.#..#", "#.#...#.#", "#.#...#.#", ".#.###.#.", "...#.#...", "...###...", "....#...."]),
    Apocalyptics: S([".#######.", ".#.....#.", ".#..#..#.", ".#.###.#.", ".#.###.#.", ".#..#..#.", ".#.....#.", ".#######."]),
    Neolibyans: S(["...#.#...", "....#....", "...###...", "..#####..", ".##.#.##.", ".#.###.#.", ".##.#.##.", "..#####.."]),
    Anubians: S(["..#####..", ".#.....#.", "#..###..#", "#..#.#..#", "#..###..#", ".#.....#.", "..#####.."]),
    Scourgers: S(["....#....", "...###...", "...###...", "....#....", "....#....", "....#....", "....#....", "....#....", "....#...."]),
    Hellvetics: S(["...###...", ".#######.", "#########", "##.....##", "##.....##", "#..###..#", "#.......#"]),
    Palers: S(["...###...", "....#....", "..#####..", "..#...#..", "..#.#.#..", "..#...#..", "..#####..", "...###..."]),
    Clanners: S(["......##.", ".....###.", "....###..", "...###...", "..###....", ".###.....", ".##......", "#........"]),
  };

  let w = 0, h = 0, dpr = 1;
  function resize() {
    dpr = window.devicePixelRatio || 1;
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  }
  new ResizeObserver(resize).observe(canvas);
  resize();

  function draw(sprite, x, y, alpha = 0.85, flip = false) {
    ctx.fillStyle = `rgba(255,255,255,${alpha})`;
    const cols = sprite[0].length;
    sprite.forEach((row, j) => row.forEach((on, i) => {
      if (!on) return;
      const ii = flip ? cols - 1 - i : i;
      ctx.fillRect(Math.round((x + ii * P) * dpr), Math.round((y + j * P) * dpr), Math.ceil(P * dpr), Math.ceil(P * dpr));
    }));
  }
  const ground = () => h - 4; // y of the feet line (CSS px)

  // Each scene: { update(t) -> false when finished }; t in seconds since start.
  const SCENES = {
    walker() {
      const speed = 22, from = -20, to = w + 20;
      const rockX = w * (0.35 + Math.random() * 0.3);
      return (t) => {
        const x = from + t * speed;
        const sprite = Math.floor(t * 4) % 2 ? SPRITES.walkA : SPRITES.walkB;
        const near = Math.abs(x + 8 - (rockX + 6));
        const jump = near < 14 ? Math.sin(((14 - near) / 14) * Math.PI / 2) * 8 : 0;
        draw(SPRITES.rock, rockX, ground() - 3 * P, 0.5);
        draw(sprite, x, ground() - 11 * P - jump);
        return x < to;
      };
    },
    crow() {
      const speed = 55, y0 = 4 + Math.random() * Math.max(1, h - 22);
      return (t) => {
        const x = w + 10 - t * speed;
        draw(Math.floor(t * 6) % 2 ? SPRITES.crowA : SPRITES.crowB, x, y0 + Math.sin(t * 3) * 3);
        return x > -30;
      };
    },
    spores() {
      const motes = Array.from({ length: 9 }, () => ({ x: Math.random() * w, d: Math.random() * 2, v: 4 + Math.random() * 6, s: Math.random() * 6 }));
      return (t) => {
        motes.forEach((m) => {
          const life = t - m.d;
          if (life < 0) return;
          const a = Math.max(0, 0.8 - life / 7);
          ctx.fillStyle = `rgba(255,255,255,${a})`;
          const x = m.x + Math.sin(life + m.s) * 4, y = h - life * m.v;
          ctx.fillRect(Math.round(x * dpr), Math.round(y * dpr), Math.ceil(P * dpr), Math.ceil(P * dpr));
        });
        return t < 9;
      };
    },
    // Falling characters, like a data stream (3×5 glyphs at one CSS pixel per dot).
    stream() {
      const GLYPHS = ["111101101101111", "010110010010111", "111001111100111", "111001011001111", "101101111001001", "111100111001111",
        "110101110101110", "011100100100011", "101111111101101", "111010010010111", "001001001101111", "101110100110101"];
      const pitchX = 5, pitchY = 6, rows = Math.max(3, Math.floor(h / pitchY));
      const x0 = Math.random() * Math.max(1, w - 170), cols = Math.floor(Math.min(170, w) / pitchX);
      const columns = Array.from({ length: cols }, () => ({ delay: Math.random() * 3, speed: 8 + Math.random() * 10, trail: 2 + Math.floor(Math.random() * 3), seed: Math.random() * 100 }));
      const cell = (x, y, g, a) => {
        ctx.fillStyle = `rgba(255,255,255,${a})`;
        for (let k = 0; k < 15; k++) if (GLYPHS[g][k] === "1") ctx.fillRect(Math.round((x + (k % 3)) * dpr), Math.round((y + Math.floor(k / 3)) * dpr), Math.ceil(dpr), Math.ceil(dpr));
      };
      return (t) => {
        const fade = t > 7 ? Math.max(0, (8.5 - t) / 1.5) : 1;
        columns.forEach((c, i) => {
          const life = t - c.delay;
          if (life < 0) return;
          const head = Math.floor(life * c.speed) % (rows + c.trail + 2);
          for (let k = 0; k <= c.trail; k++) {
            const r = head - k;
            if (r < 0 || r >= rows) continue;
            const g = Math.floor(c.seed + r * 7 + (k === 0 ? t * 9 : 0)) % GLYPHS.length;
            cell(x0 + i * pitchX, 2 + r * pitchY, g, (k === 0 ? 0.95 : 0.6 - k * 0.15) * fade);
          }
        });
        return t < 8.5;
      };
    },
    object() {
      const key = currentCult();
      const keys = Object.keys(OBJECTS);
      const sprite = OBJECTS[key] || OBJECTS[keys[Math.floor(Math.random() * keys.length)]];
      const x = 10 + Math.random() * Math.max(1, w - 40);
      return (t) => {
        const a = t < 1.5 ? t / 1.5 : t > 4.5 ? Math.max(0, (6 - t) / 1.5) : 1;
        draw(sprite, x, (h - sprite.length * P) / 2 + Math.sin(t * 2) * 1.5, 0.85 * a);
        return t < 6;
      };
    },
  };
  const currentCult = () => { try { return cultKey(state.archetype.cult); } catch { return ""; } };
  // The data stream shows up only for Chroniclers.
  const weights = () => [["walker", 3], ["object", 3], ["crow", 2], ["spores", 2], ["stream", currentCult() === "Chroniclers" ? 3 : 0]];
  function pickScene() {
    const list = weights();
    let r = Math.random() * list.reduce((s, [, n]) => s + n, 0);
    for (const [name, n] of list) { if ((r -= n) < 0) return name; }
    return "walker";
  }

  let timer = null;
  let run = 0; // a new scene stops the one still playing
  function schedule(delay) {
    clearTimeout(timer);
    timer = setTimeout(play, delay);
  }
  function play(name) {
    if (document.hidden || w < 80) { schedule(10000); return; }
    clearTimeout(timer);
    const id = ++run;
    const update = SCENES[SCENES[name] ? name : pickScene()]();
    const start = performance.now();
    const tick = () => {
      if (id !== run) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const going = update((performance.now() - start) / 1000);
      if (going && !document.hidden) setTimeout(tick, 1000 / FPS);
      else { ctx.clearRect(0, 0, canvas.width, canvas.height); schedule(20000 + Math.random() * 40000); }
    };
    tick();
  }
  // For trying it out from the browser console: pixelPlay("walker"), "crow", "spores", "object".
  window.pixelPlay = play;
  // "Scan the horizon" button: a scene right away.
  const btn = document.getElementById("pixel-go");
  if (btn) { btn.hidden = false; btn.addEventListener("click", () => play()); }
  // One still frame of a scene at time t (seconds), for testing.
  window.pixelFrame = (name, t) => { clearTimeout(timer); ctx.clearRect(0, 0, canvas.width, canvas.height); SCENES[name]()(t); };
  schedule(6000 + Math.random() * 6000);
})();
