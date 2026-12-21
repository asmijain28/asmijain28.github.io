/* Asmi Jain portfolio: builds the page and the scroll-driven 3D planet.
   3D scenes are procedural Three.js (r128). Scroll drives the object's pose. */
(function () {
  'use strict';

  // ---------------- content ----------------
  const ME = {
    first: 'Asmi', last: 'Jain',
    roles: ['Software Engineer', 'Cloud & Data Engineer', 'Full-Stack Developer'],
    uni: 'B.Tech CSE · Manipal University Jaipur',
    email: 'asmijain2822@gmail.com',
    github: 'https://github.com/asmijain28',
    linkedin: 'https://www.linkedin.com/in/asmi-jain-6045372b2/',
    stack: ['Python', 'JavaScript', 'C++', 'SQL', 'PySpark', 'AWS', 'React', 'Node.js', 'FastAPI', 'Docker', 'Kubernetes', 'MongoDB'],
  };
  const PROJECTS = [
    { id: 'cloudledger', name: 'CloudLedger', tag: 'Multi-cloud cost & budget monitoring',
      desc: 'Full-stack MERN platform to track AWS, Azure and GCP spend, with budget alerts and idle-resource detection.',
      tech: ['React', 'Node.js', 'MongoDB', 'Docker', 'CI/CD'],
      live: 'https://cloudledger-sepia.vercel.app', code: 'https://github.com/asmijain28/cloudledger',
      chips: ['Budget alerts', 'Idle-resource detection', '42 automated tests'],
      notes: ['FOCUS-style CSV billing import with row-level validation', 'REST API secured with JWT, bcrypt and Zod', 'Docker Compose + GitHub Actions CI', 'Deployed on Vercel, Render and MongoDB Atlas'] },
    { id: 'summariq', name: 'SummarIQ', tag: 'AI-powered study assistant',
      desc: 'Turns PDFs, slides and scanned notes into notes, flashcards, quizzes and a document-grounded chatbot.',
      tech: ['React', 'TypeScript', 'Node.js', 'OCR', 'LLMs'],
      live: 'https://asmijain28.github.io/SummarIQ/', code: 'https://github.com/asmijain28/SummarIQ',
      chips: ['PDF · PPTX · DOCX', 'OCR for scanned files', 'Multi-LLM fallback'],
      notes: ['Shared extraction pipeline with low-text detection', 'Tesseract.js OCR fallback for scanned PDFs', 'Groq → Gemini → OpenAI provider fallback chain', 'Chatbot grounded in the uploaded document'] },
    { id: 'buyitnow', name: 'BuyItNow', tag: 'Real-time price comparison',
      desc: 'Python microservices behind an API gateway fan each search out to concurrent scrapers and merge the results.',
      tech: ['Python', 'FastAPI', 'Kubernetes', 'Docker', 'asyncio'],
      live: null, code: 'https://github.com/asmijain28/distributed-price-comparison-k8s',
      chips: ['4 concurrent scrapers', 'TTL caching', 'Sub-10s responses'],
      notes: ['FastAPI API gateway with fan-out and aggregation', 'asyncio fault tolerance per scraper', 'Containerized and deployed with Kubernetes manifests'] },
    { id: 'tracker', name: 'Job Tracker', tag: 'Application pipeline dashboard',
      desc: 'MERN app that keeps every job application in one place, with statuses, search, sorting and a dashboard.',
      tech: ['React', 'Node.js', 'MongoDB', 'JWT', 'Docker'],
      live: null, code: 'https://github.com/asmijain28/job-application-tracker',
      chips: ['Status dashboard', 'Debounced search', 'Mobile-ready'],
      notes: ['bcrypt-hashed passwords and JWT sessions', 'Validation in browser and API with field-level errors', 'Dockerized with GitHub Actions CI'] },
  ];

  const ART = {
    cloudledger: '<svg viewBox="0 0 200 110"><rect class="pn" x="6" y="6" width="188" height="98" rx="8"/><text class="tx" x="18" y="28">MONTHLY SPEND</text><text class="tb" x="18" y="46">$4,820</text>' +
      [22, 36, 30, 50, 44, 62, 56, 70].map((h, i) => `<rect class="a" style="opacity:${0.25 + i * 0.09}" x="${18 + i * 17}" y="${96 - h}" width="11" height="${h}" rx="2"/>`).join('') +
      '<line class="ln" x1="14" y1="40" x2="160" y2="40" stroke-dasharray="3 3"/></svg>',
    summariq: '<svg viewBox="0 0 200 110"><rect class="pn" x="46" y="20" width="110" height="74" rx="8" transform="rotate(-8 100 57)"/><rect class="pn" x="46" y="18" width="110" height="74" rx="8" transform="rotate(4 100 55)"/><rect class="pn hi" x="44" y="16" width="112" height="76" rx="8"/><text class="tx" x="56" y="36">FLASHCARD</text><text class="tb" x="56" y="58" style="font-size:12px">How are scanned</text><text class="tb" x="56" y="74" style="font-size:12px">PDFs read?</text></svg>',
    buyitnow: '<svg viewBox="0 0 200 110"><g class="ln" stroke-dasharray="2 3">' + [18, 42, 66, 90].map(y => `<path d="M70 55 C110 55 110 ${y} 140 ${y}"/>`).join('') +
      '</g><rect class="pn hi" x="14" y="40" width="58" height="30" rx="6"/><text class="tx" x="22" y="59">GATEWAY</text>' + [10, 34, 58, 82].map((y, i) => `<rect class="pn" x="140" y="${y}" width="48" height="16" rx="4"/><text class="tx" x="146" y="${y + 11}">scraper ${i + 1}</text>`).join('') + '</svg>',
    tracker: '<svg viewBox="0 0 200 110">' + ['APPLIED', 'INTERVIEW', 'OFFER'].map((t, c) => `<text class="tx" x="${14 + c * 62}" y="20">${t}</text>` +
      [0, 1, 2].slice(0, 3 - c).map(r => `<rect class="pn${c === 2 ? ' hi' : ''}" x="${12 + c * 62}" y="${28 + r * 26}" width="54" height="20" rx="4"/><rect class="a" style="opacity:.6" x="${18 + c * 62}" y="${35 + r * 26}" width="${24 + r * 6}" height="3" rx="1.5"/>`).join('')).join('') + '</svg>',
  };

  // ---------------- helpers ----------------
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ico = {
    arrow: '<svg class="i" viewBox="0 0 24 24"><path d="M7 17L17 7M8 7h9v9"/></svg>',
    gh: '<svg class="i" viewBox="0 0 24 24"><path d="M9 19c-4 1.5-4-2-6-2.5m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C6.8 2.3 5.8 2.6 5.8 2.6a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.4 9c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>',
    in: '<svg class="i" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/></svg>',
    mail: '<svg class="i" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    cmd: '<svg class="i" viewBox="0 0 24 24"><path d="M9 6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3z"/></svg>',
  };

  function pageHTML(cfg) {
    const center = cfg.hero === 'center';
    const projCards = PROJECTS.map((p, i) => `
      <article class="pc" data-i="${i}" tabindex="0">
        <div class="pc-art">${ART[p.id]}</div>
        <div class="pc-b">
          <div class="pc-n">0${i + 1}</div>
          <h3>${p.name}</h3>
          <div class="pc-t">${p.tag}</div>
          <p>${p.desc}</p>
          <div class="tags">${p.tech.map(t => `<span>${t}</span>`).join('')}</div>
          <div class="pc-l">${p.live ? `<a href="${p.live}" target="_blank" rel="noopener">Live ${ico.arrow}</a>` : ''}<a href="${p.code}" target="_blank" rel="noopener">${ico.gh} Code</a></div>
        </div>
      </article>`).join('');
    const tabs = PROJECTS.map((p, i) => `<button class="tab${i ? '' : ' on'}" data-t="${i}" type="button">${p.name}</button>`).join('');

    return `
    <header class="nav">
      <a class="logo" href="#${cfg.id}">asmi<span>.dev</span></a>
      <div class="nav-r">
        <button class="kbtn" id="kbtn" type="button">${ico.cmd}<span>Ctrl K</span></button>
        <button class="rm" id="rmode" type="button" aria-pressed="false">Recruiter Mode: Off</button>
      </div>
    </header>

    <section class="hero ${center ? 'c' : ''} ${cfg.hero === 'right' ? 'r' : ''}" id="home">
      <div class="hero-in">
        <div class="prompt"><span class="ac">~/portfolio</span> $ whoami</div>
        <h1>Hi, I'm <span class="ac">${ME.first}</span><br><span id="typed"></span><i class="caret">_</i></h1>
        <div class="me">
          <div class="av"><img src="assets/asmi.jpg" alt="Portrait of Asmi Jain"><span class="badge">8.11 CGPA</span></div>
          <div><div class="nm">${ME.first} ${ME.last}</div><div class="uni">${ME.uni}</div><div class="now"><i></i>Associate Software Intern @ Accenture</div></div>
        </div>
        <div class="stack">${ME.stack.map(s => `<span>${s}</span>`).join('')}</div>
        <div class="cta"><a class="btn pri" href="#projects-sec" data-jump="projects">View projects</a><button class="btn term" type="button" data-copy>$ ./contact.sh</button><a class="btn term" href="assets/Asmi_Jain_Resume.pdf" target="_blank" rel="noopener" data-resume hidden>$ cat resume.pdf</a></div>
      </div>
      <div class="scroll-hint">scroll</div>
    </section>

    <section class="sec" id="projects">
      <h2 class="h2">Projects</h2>
      <p class="sub">Hover a card to bring it forward.</p>
      <div class="fan ${cfg.cards === 'grid' ? 'grid' : ''}">${projCards}</div>
    </section>

    <section class="sec" id="timeline">
      <h2 class="h2">Build Timeline</h2>
      <div class="tabs">${tabs}</div>
      <div class="panel" id="panel"></div>
    </section>

    <section class="sec" id="experience">
      <h2 class="h2">Experience</h2>
      <div class="xp">
        <div class="xi"><div class="xd">MAY — JUL 2026</div><div class="xc"><h3>Associate Software Intern <span>· Accenture</span></h3>
          <ul><li>Built an AWS Data Lakehouse using S3, Glue, Lambda, Athena, Step Functions, DynamoDB and Apache Iceberg.</li>
          <li>Developed PySpark ETL pipelines for 100K+ records with incremental processing and data validation.</li>
          <li>Automated data quality, monitoring, audit logging and analytics with CloudWatch and Athena.</li></ul></div></div>
        <div class="xi"><div class="xd">JAN — JUL 2024</div><div class="xc"><h3>Junior Coordinator, Editorial <span>· IEEE Student Branch</span></h3>
          <ul><li>Coordinated technical events including a Datathon, contributing to 500+ registrations.</li></ul></div></div>
      </div>
    </section>

    <section class="sec" id="research">
      <h2 class="h2">Research</h2>
      <div class="rs">
        <div class="rc"><b>95%</b><span>accuracy · 0.97 F1</span><h3>Early Detection of Parkinson's Disease using Voice Analysis</h3><p>KNN, SVM, Decision Tree and Random Forest on 195 voice samples with 22 biomedical features.</p></div>
        <div class="rc"><b>99.3%</b><span>accuracy · PlantVillage</span><h3>Apple Leaf Disease Classification using Transfer Learning</h3><p>MobileNetV2 with CLAHE preprocessing, beating a custom CNN baseline.</p></div>
      </div>
    </section>

    <section class="sec end" id="contact">
      <h2 class="h2">Let's build something.</h2>
      <div class="links"><a href="${ME.github}" target="_blank" rel="noopener">${ico.gh} GitHub</a><a href="${ME.linkedin}" target="_blank" rel="noopener">${ico.in} LinkedIn</a><button type="button" data-copy>${ico.mail} ${ME.email}</button><a href="assets/Asmi_Jain_Resume.pdf" target="_blank" rel="noopener" data-resume hidden>${ico.arrow} Résumé</a></div>
      <button class="btn term big" type="button" data-copy><span class="ac">$</span> ./contact.sh --email</button>
      <div class="hintline">Click to copy my email.</div>
      <footer>© ${new Date().getFullYear()} Asmi Jain</footer>
    </section>

    <div class="pal" id="pal" hidden><div class="pal-box" role="dialog" aria-label="Command palette">
      <input id="pal-in" placeholder="Type a command…" autocomplete="off"><div id="pal-list"></div></div></div>
    <div class="toast" id="toast" role="status"></div>`;
  }

  // ---------------- 3D ----------------
  function canvasTex(w, h, draw) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); return t;
  }
  let _dot = null;
  function dot() {
    if (_dot) return _dot;
    _dot = canvasTex(64, 64, (x, w) => { const g = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.45, 'rgba(255,255,255,.85)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, w); });
    return _dot;
  }
  function starField(n, spread, size, color, op) {
    const g = new THREE.BufferGeometry(), p = new Float32Array(n * 3);
    for (let i = 0; i < n * 3; i++) p[i] = (Math.random() - 0.5) * spread;
    g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    return new THREE.Points(g, new THREE.PointsMaterial({ size: size * 1.6, color, map: dot(), transparent: true, opacity: op, depthWrite: false }));
  }
  const C = h => new THREE.Color(h);

  const SCENES = {
    saturn(cfg) {
      const g = new THREE.Group();
      const tex = canvasTex(512, 256, (x, w, h) => {
        const cols = [cfg.ac2, '#f1e4ff', cfg.ac, '#e8d8ff', cfg.ac2, '#ffffff'];
        x.fillStyle = '#efe6ff'; x.fillRect(0, 0, w, h);
        for (let y = 0; y < h; y += 2) { const v = Math.sin(y * 0.045) * 0.5 + Math.sin(y * 0.17) * 0.3 + Math.sin(y * 0.6) * 0.2; x.fillStyle = cols[Math.abs(Math.floor(v * 3 + 3)) % cols.length]; x.globalAlpha = 0.35 + Math.abs(v) * 0.55; x.fillRect(0, y, w, 2); }
      });
      g.add(new THREE.Mesh(new THREE.SphereGeometry(1.5, 64, 64), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, color: 0x9a90ad })));
      const ringTex = canvasTex(512, 8, (x, w) => { const gr = x.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.2, cfg.ac2); gr.addColorStop(0.45, 'rgba(255,255,255,.15)'); gr.addColorStop(0.6, '#fff'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, 8); });
      const rg = new THREE.RingGeometry(2.2, 4.4, 128); const pos = rg.attributes.position, uv = rg.attributes.uv, v = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i); uv.setXY(i, (v.length() - 2.2) / 2.2, 0.5); }
      const ring = new THREE.Mesh(rg, new THREE.MeshBasicMaterial({ map: ringTex, side: THREE.DoubleSide, transparent: true, opacity: 0.9, depthWrite: false }));
      ring.rotation.x = Math.PI / 2; g.add(ring); g.rotation.z = 0.35; g.rotation.x = 0.35;
      return { g, tick: t => { g.children[0].rotation.y = t * 0.15; } };
    },
  };

  // scroll keyframes (x, y, scale, extra rotation)
  const PATHS = {
    left: [[0, 2.9, 0, 1, 0], [0.2, -5.4, 0.4, 0.5, 1.2], [0.42, 5.5, 0.2, 0.46, 2.2], [0.66, -5.5, 0, 0.46, 3.1], [0.84, 5.5, 0.2, 0.46, 3.6], [1, 0, 2.3, 0.36, 4]],
    right: [[0, -2.9, 0, 1, 0], [0.2, 5.4, 0.4, 0.5, 1.2], [0.42, -5.5, 0.2, 0.46, 2.2], [0.66, 5.5, 0, 0.46, 3.1], [0.84, -5.5, 0.2, 0.46, 3.6], [1, 0, 2.3, 0.36, 4]],
    center: [[0, 0, -0.3, 1.15, 0], [0.2, 5.4, 0.4, 0.5, 1.2], [0.42, -5.5, 0.2, 0.46, 2.2], [0.66, 5.5, 0, 0.46, 3.1], [0.84, -5.5, 0.2, 0.46, 3.6], [1, 0, 2.3, 0.36, 4]],
  };
  function samplePath(path, p) {
    for (let i = 0; i < path.length - 1; i++) {
      const a = path[i], b = path[i + 1];
      if (p <= b[0]) { let k = (p - a[0]) / (b[0] - a[0]); k = k * k * (3 - 2 * k); return a.slice(1).map((v, j) => v + (b[j + 1] - v) * k); }
    }
    return path[path.length - 1].slice(1);
  }

  let state = null;

  function start3D(cfg, root) {
    if (typeof THREE === 'undefined') return null;
    const cv = document.createElement('canvas'); cv.className = 'gl'; root.prepend(cv);
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); } catch (e) { cv.remove(); return null; }
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(45, 1, 0.1, 200); cam.position.set(0, 0, 11);
    scene.add(new THREE.AmbientLight(0xffffff, 0.45));
    const l1 = new THREE.PointLight(C(cfg.ac2), 2.2, 40); l1.position.set(6, 5, 8); scene.add(l1);
    const l2 = new THREE.PointLight(0xffffff, 1.2, 40); l2.position.set(-6, -3, 6); scene.add(l2);
    const l3 = new THREE.PointLight(C(cfg.ac), 1.4, 40); l3.position.set(0, -6, -4); scene.add(l3);
    if (cfg.stars) { scene.add(starField(1800, 60, 0.05, 0xffffff, 0.75)); scene.add(starField(500, 50, 0.09, C(cfg.ac2), 0.5)); }
    const obj = SCENES[cfg.obj](cfg); scene.add(obj.g);
    const holder = obj.g;
    let mx = 0, my = 0, tx = 0, ty = 0, cur = null, raf = 0, running = true;
    const onMove = e => { tx = (e.clientX / innerWidth - 0.5); ty = (e.clientY / innerHeight - 0.5); };
    const resize = () => { const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
    addEventListener('mousemove', onMove); addEventListener('resize', resize); resize();
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t0 = performance.now(); const baseRot = holder.rotation.clone();
    function frame() {
      if (!running) return;
      const t = reduce ? 0 : (performance.now() - t0) / 1000;
      const H = document.documentElement.scrollHeight - innerHeight, prog = H > 0 ? Math.min(1, Math.max(0, scrollY / H)) : 0;
      mx += (tx - mx) * 0.05; my += (ty - my) * 0.05;
      if (!obj.static) {
        const mobile = innerWidth < 760;
        const tgt = samplePath(PATHS[PATHS[cfg.hero] ? cfg.hero : 'left'], prog);
        if (mobile) { tgt[0] *= 0.25; tgt[1] += prog < 0.1 ? 1.2 : 0; tgt[2] *= 0.62; } else if (prog > 0.08) { tgt[0] *= Math.min(1.15, Math.max(0.8, cam.aspect / 1.6)); }
        if (!cur) cur = tgt.slice();
        for (let j = 0; j < 4; j++) cur[j] += (tgt[j] - cur[j]) * 0.07;
        holder.position.set(cur[0], cur[1], 0); holder.scale.setScalar(cur[2]);
        holder.rotation.set(baseRot.x + my * 0.4, baseRot.y + cur[3] + mx * 0.6, baseRot.z);
      } else { cam.position.x = mx * 0.8; cam.position.y = -my * 0.4; cam.lookAt(0, 0, -10); }
      obj.tick(t, prog);
      if (obj.fixedHalo) obj.fixedHalo.lookAt(cam.position.clone().sub(holder.position).add(holder.position.clone().multiplyScalar(2)));
      renderer.render(scene, cam);
      raf = requestAnimationFrame(frame);
    }
    frame();
    return {
      pause(v) { if (v) { running = false; cancelAnimationFrame(raf); } else if (!running) { running = true; frame(); } },
      destroy() { running = false; cancelAnimationFrame(raf); removeEventListener('mousemove', onMove); removeEventListener('resize', resize); renderer.dispose(); cv.remove(); },
    };
  }

  // ---------------- page behaviour ----------------
  function mount(cfg, root) {
    const r = document.documentElement.style;
    Object.entries({ '--bg': cfg.bg, '--ac': cfg.ac, '--ac2': cfg.ac2, '--fg': cfg.fg || '#f4f2ee', '--mut': cfg.mut || '#9b98a6', '--card': cfg.card || 'rgba(255,255,255,.04)', '--line': cfg.line || 'rgba(255,255,255,.1)', '--hf': cfg.head, '--bf': cfg.body, '--on': cfg.on || '#0b0b0b' })
      .forEach(([k, v]) => r.setProperty(k, v));
    document.body.dataset.bgfx = cfg.bgfx || 'none';
    root.innerHTML = pageHTML(cfg);
    const gl = start3D(cfg, root);
    const off = [];
    const on = (el, ev, fn, o) => { el.addEventListener(ev, fn, o); off.push(() => el.removeEventListener(ev, fn, o)); };

    // typing
    const typed = $('#typed', root); let ri = 0, ci = 0, del = false, tmr;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function type() {
      const w = ME.roles[ri];
      if (reduce) { typed.textContent = w; return; }
      typed.textContent = w.slice(0, ci);
      if (!del && ci < w.length) ci++; else if (!del) { del = true; tmr = setTimeout(type, 1600); return; }
      else if (ci > 0) ci--; else { del = false; ri = (ri + 1) % ME.roles.length; }
      tmr = setTimeout(type, del ? 35 : 75);
    }
    type();

    // toast + copy
    const toast = $('#toast', root);
    const say = m => { toast.textContent = m; toast.classList.add('on'); clearTimeout(toast._t); toast._t = setTimeout(() => toast.classList.remove('on'), 2400); };
    async function copyEmail() { try { await navigator.clipboard.writeText(ME.email); say('Email copied: ' + ME.email); } catch (e) { say('Email: ' + ME.email); } }
    $$('[data-copy]', root).forEach(b => on(b, 'click', copyEmail));

    // smooth jumps (avoid hash routing collisions)
    const jump = id => { const el = $('#' + id, root); if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); };
    $$('[data-jump]', root).forEach(a => on(a, 'click', e => { e.preventDefault(); jump(a.dataset.jump); }));
    on($('.logo', root), 'click', e => { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); });

    // fan cards
    const cards = $$('.pc', root), fan = $('.fan', root);
    function layoutFan(active) {
      if (fan.classList.contains('grid') || document.body.classList.contains('recruiter') || innerWidth < 860) { cards.forEach(c => (c.style.transform = '')); return; }
      const n = cards.length, mid = (n - 1) / 2;
      cards.forEach((c, i) => {
        const d = i - mid, a = active == null ? null : i - active;
        let x = d * 150, rot = d * 7, y = Math.abs(d) * 18, z = 10 - Math.abs(d), s = 1;
        if (active != null) { x = d * 150 + (a === 0 ? 0 : Math.sign(a) * 70); rot = a === 0 ? 0 : d * 8; y = a === 0 ? -26 : Math.abs(d) * 18; z = a === 0 ? 50 : 10 - Math.abs(a); s = a === 0 ? 1.06 : 0.97; }
        c.style.transform = `translate(${x}px, ${y}px) rotate(${rot}deg) scale(${s})`; c.style.zIndex = z;
      });
    }
    cards.forEach((c, i) => { on(c, 'mouseenter', () => layoutFan(i)); on(c, 'focus', () => layoutFan(i)); });
    on(fan, 'mouseleave', () => layoutFan(null)); on(window, 'resize', () => layoutFan(null)); layoutFan(null);

    // timeline tabs
    const panel = $('#panel', root);
    function showTab(i) {
      const p = PROJECTS[i];
      $$('.tab', root).forEach((t, k) => t.classList.toggle('on', k === i));
      panel.innerHTML = `<div class="snap"><h3>${p.name} — Impact snapshot</h3><p>${p.desc}</p><div class="chips">${p.chips.map(c => `<span>${c}</span>`).join('')}</div></div>
        <ol class="ms">${p.notes.map(n => `<li><i></i><div>${n}</div></li>`).join('')}</ol>`;
    }
    $$('.tab', root).forEach((t, i) => on(t, 'click', () => showTab(i))); showTab(0);

    // recruiter mode
    const rm = $('#rmode', root); const saved = false; // always start with the full 3D view
    function setRM(v) {
      document.body.classList.toggle('recruiter', v); rm.setAttribute('aria-pressed', String(v)); rm.textContent = 'Recruiter Mode: ' + (v ? 'On' : 'Off');
      if (gl) gl.pause(v); layoutFan(null);
    }
    on(rm, 'click', () => setRM(!document.body.classList.contains('recruiter'))); setRM(saved);

    // command palette
    const pal = $('#pal', root), pin = $('#pal-in', root), plist = $('#pal-list', root);
    const cmds = [
      ['Go to Projects', () => jump('projects')], ['Go to Build Timeline', () => jump('timeline')], ['Go to Experience', () => jump('experience')],
      ['Go to Research', () => jump('research')], ['Go to Contact', () => jump('contact')], ['Toggle Recruiter Mode', () => rm.click()],
      ['Copy email address', copyEmail],
      ['Open résumé (PDF)', () => open('assets/Asmi_Jain_Resume.pdf', '_blank')], ['Open GitHub', () => open(ME.github, '_blank')], ['Open LinkedIn', () => open(ME.linkedin, '_blank')],
    ];
    let sel = 0, shown = cmds;
    function draw() { plist.innerHTML = shown.map((c, i) => `<button type="button" class="${i === sel ? 'on' : ''}" data-i="${i}">${c[0]}</button>`).join('') || '<div class="none">No matches</div>'; }
    function openPal() { pal.hidden = false; pin.value = ''; shown = cmds; sel = 0; draw(); pin.focus(); }
    function closePal() { pal.hidden = true; }
    function run(i) { const c = shown[i]; closePal(); if (c) c[1](); }
    on($('#kbtn', root), 'click', openPal);
    on(pin, 'input', () => { const q = pin.value.toLowerCase(); shown = cmds.filter(c => c[0].toLowerCase().includes(q)); sel = 0; draw(); });
    on(plist, 'click', e => { const b = e.target.closest('button'); if (b) run(+b.dataset.i); });
    on(pal, 'click', e => { if (e.target === pal) closePal(); });
    on(window, 'keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.hidden ? openPal() : closePal(); return; }
      if (pal.hidden) return;
      if (e.key === 'Escape') closePal();
      else if (e.key === 'ArrowDown') { sel = Math.min(sel + 1, shown.length - 1); draw(); e.preventDefault(); }
      else if (e.key === 'ArrowUp') { sel = Math.max(sel - 1, 0); draw(); e.preventDefault(); }
      else if (e.key === 'Enter') run(sel);
    });

    // résumé buttons only when the PDF is deployed next to the page
    fetch('assets/Asmi_Jain_Resume.pdf', { method: 'HEAD' }).then(r => { if (r.ok) $$('[data-resume]', root).forEach(el => (el.hidden = false)); }).catch(() => {});

    // reveal
    const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: 0.12 });
    $$('.sec .h2, .sec .sub, .fan, .tabs, .panel, .xi, .rc, .links, .term.big', root).forEach(el => { el.classList.add('rv'); io.observe(el); });

    return () => { clearTimeout(tmr); off.forEach(f => f()); io.disconnect(); if (gl) gl.destroy(); document.body.classList.remove('recruiter'); };
  }

  window.Portfolio = {
    mount(cfg, root) { if (state) state(); state = mount(cfg, root); },
    unmount() { if (state) { state(); state = null; } },
  };
})();
