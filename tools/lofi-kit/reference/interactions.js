/* Optional vanilla-JS behaviours for lo-fi wireframes.
   Include only the pieces the source page actually uses.
   No dependencies. Paste inside a <script> tag before </body>. */

/* ── Accordion toggle (inline alternative) ──────────────────────────
   The .acc-head snippets use inline onclick; no JS needed for those.
   This is the delegated version if you prefer clean markup: */
document.querySelectorAll('.acc-head').forEach(h => {
  h.addEventListener('click', () => h.parentElement.classList.toggle('open'));
});

/* ── Cycling headline word ───────────────────────────────────────────
   Markup: <span class="cycle-wrap" id="cycleWrap">
             <span class="cw">word one</span>
             <span class="cw">word two</span>
             <span class="cw-spacer">word one</span>
           </span>
   Requires .cw { position:absolute; opacity:0 } .cw-spacer { visibility:hidden } */
(function () {
  const cws = document.querySelectorAll('#cycleWrap .cw');
  const spacer = document.querySelector('#cycleWrap .cw-spacer');
  if (!cws.length) return;
  let i = 0;
  const show = n => {
    cws.forEach((w, idx) => {
      w.style.opacity = idx === n ? '1' : '0';
      w.style.transform = idx === n ? 'translateY(0)' : 'translateY(8px)';
    });
    if (spacer) spacer.textContent = cws[n].textContent;
  };
  show(0);
  setInterval(() => { i = (i + 1) % cws.length; show(i); }, 2800);
})();

/* ── Marquee clone (seamless logo scroll) ────────────────────────────
   Duplicates #marqueeSet inside #marqueeTrack so the 50% keyframe loops. */
(function () {
  const set = document.getElementById('marqueeSet');
  const track = document.getElementById('marqueeTrack');
  if (set && track) {
    const clone = set.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    track.appendChild(clone);
  }
})();

/* ── Page switcher (multi-page prototypes) ───────────────────────────
   Bar: <div class="switcher"><button data-pg="p1" class="active">…</button>…</div>
   Pages: <div class="page active" id="p1">…</div> */
document.querySelectorAll('.switcher button').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.getAttribute('data-pg');
    document.querySelectorAll('.switcher button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(target).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'instant' });
  });
});

/* ── Scroll-jack panels (advanced; sticky hero/section that swaps UI) ─
   Container: <div id="hero-outer"><section id="hero-sticky">…
              <div class="hero-panel active"></div> ×N
              <div class="hp-dot active"></div> ×N </section></div>
   Give the outer element extra height so N panels get scroll travel. */
(function () {
  const outer = document.getElementById('hero-outer');
  const panels = document.querySelectorAll('.hero-panel');
  const dots = document.querySelectorAll('.hp-dot');
  if (!outer || !panels.length) return;
  const N = panels.length;
  outer.style.height = `${window.innerHeight + N * window.innerHeight * 0.8}px`;
  let cur = -1;
  const activate = idx => {
    if (idx === cur) return; cur = idx;
    panels.forEach((p, i) => p.classList.toggle('active', i === idx));
    dots.forEach((d, i) => d.classList.toggle('active', i === idx));
  };
  window.addEventListener('scroll', () => {
    const rect = outer.getBoundingClientRect();
    const scrolled = -rect.top;
    const total = outer.offsetHeight - window.innerHeight;
    if (scrolled < 0 || scrolled > total) return;
    activate(Math.min(N - 1, Math.floor((scrolled / total) * N)));
  }, { passive: true });
  activate(0);
})();
