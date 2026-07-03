# Component Map

Source-page pattern → Lo-Fi System component. Copy the snippet, then fill with
the captured content. All classes live in `lofi-system.css`.

---

## Navigation
```html
<nav class="nav fixed">
  <div class="wrap"><div class="nav-inner">
    <a class="logo-lockup"><span class="logo-mark"><span>P</span></span>BrandName</a>
    <ul class="nav-links">
      <li><a class="current">Product</a></li>
      <li><a>Solutions</a></li>
      <li><a>Pricing</a></li>
    </ul>
    <div class="nav-right">
      <a class="btn btn-outline btn-sm">Log in</a>
      <a class="btn btn-primary btn-sm">Book a demo</a>
    </div>
  </div></div>
</nav>
```

## Hero (split: copy + visual)
```html
<section class="hero"><div class="wrap">
  <div class="breadcrumb">Solutions › <span>Page</span></div>
  <div class="hero-grid">
    <div>
      <div class="eyebrow">For whoever the page targets</div>
      <h1 class="h1">The headline<span class="brand-dot"></span><br>captured verbatim.</h1>
      <p class="hero-sub">Sub-copy from the source.</p>
      <div class="hero-ctas">
        <a class="btn btn-primary btn-lg">Primary CTA</a>
        <a class="btn btn-outline btn-lg">Secondary CTA</a>
      </div>
    </div>
    <!-- RIGHT: a .ph placeholder OR a UI primitive (see below) -->
  </div>
</div></section>
```

## Hero visual = product screenshot → rebuild as UI primitive
Never a flat grey box. Pick the closest:
- **Chart / metrics** → `.ui-card` with `.bar-row`s, or `.metric-tiles`.
- **List / table view** → `.account-list` rows or `.compare-table`.
- **Chat / transcript** → `.chat` + `.bubble`, or `.transcript-line`.
- **Settings / config** → `.config-widget` + `.config-row`.

```html
<div class="ui-card">
  <div class="ui-card-head"><span class="ui-card-title">Metric</span><span class="ui-card-val">avg 81%</span></div>
  <div class="bar-row"><span class="bar-label">A</span><div class="bar-track"><div class="bar-fill" style="width:97%;"></div></div><span class="bar-val">97%</span></div>
  <div class="ui-card-foot">Context footnote</div>
</div>
```

## Hero visual = photo / video → hatch placeholder
```html
<div class="ph" style="height:320px;"><span class="ph-label">Hero image · 16:9</span></div>
```

## Logo wall
```html
<section class="marquee">
  <div class="marquee-eyebrow">Trusted by teams at</div>
  <div class="marquee-track" id="marqueeTrack">
    <div class="marquee-set" id="marqueeSet">
      <span class="logo-item">Logo</span><span class="logo-item">Logo</span>
    </div>
  </div>
</section>
```

## Stats / results → bento grid
Use `span-*` (of 12) for asymmetry and one `.bento-dark` for the standout stat.
```html
<div class="bento">
  <div class="bento-card bento-feature span-5 row-2"><div><div class="eyebrow">Eyebrow</div><h3 class="h3">Feature headline.</h3></div></div>
  <div class="bento-card bento-dark span-7"><div class="big-num">$7.2M<sup>+</sup></div><div class="stat-label">Standout stat.</div><div class="stat-company">Source</div></div>
  <div class="bento-card span-4"><div class="big-num">50<sup>%</sup></div><div class="stat-label">Stat.</div></div>
  <div class="bento-card bento-soft span-3"><div class="big-num">4.3<sup>pt</sup></div><div class="stat-label">Stat.</div></div>
</div>
```

## Feature list → three pillars OR accordion
```html
<div class="pillars-3">
  <div><div class="chladni"></div><h4 class="pillar-h4">Point one.</h4><p class="pillar-body">Body.</p></div>
  <!-- ×3 -->
</div>
```
```html
<div class="acc-grid">
  <div><h2 class="h2">Benefits</h2></div>
  <div class="acc-list">
    <div class="acc-item open"><div class="acc-head" onclick="this.parentElement.classList.toggle('open')">Item <span class="acc-toggle">−</span></div><div class="acc-body"><p>Body.</p></div></div>
  </div>
</div>
```

## Comparison / pricing → compare table
```html
<div class="compare-table"><table>
  <thead><tr><th>Feature</th><th>A</th><th>B</th></tr></thead>
  <tbody>
    <tr class="vendor-row"><td>Metric</td><td>0.28s</td><td>1.4s</td></tr>
    <tr><td>Capability</td><td><span class="pill-y">Yes</span></td><td><span class="pill-n">No</span></td></tr>
  </tbody>
</table></div>
```

## Testimonial / quote
```html
<section class="section bg-soft"><div class="wrap">
  <blockquote class="pq-quote">The customer quote, <em>with the softer clause in t2</em>.</blockquote>
  <div class="pq-attr">Name · Title, Company</div>
</div></section>
```

## Big single number → interlude
```html
<section class="interlude"><div class="wrap"><div class="interlude-inner">
  <div class="interlude-num">1M+</div>
  <div class="interlude-label">what the number counts</div>
</div></div></section>
```

## Bold statement band (dark)
```html
<section class="section dark-strip"><div class="wrap">
  <h2 class="h2" style="color:var(--bg);">A claim worth the black background.</h2>
  <div class="strip-grid" style="margin-top:28px;">
    <div class="strip-card"><div class="strip-num">1M+</div><div class="strip-lbl">label</div></div>
  </div>
</div></section>
```

## FAQ
```html
<div class="faq-list">
  <div class="faq-item"><div class="faq-q">Question?</div><div class="faq-a">Answer.</div></div>
</div>
```

## Lead-gen form
```html
<div class="form-card">
  <div class="form-card-head">Get started</div>
  <div class="form-field"><label class="form-label">Work email <span class="req">*</span></label><input class="form-input" placeholder="you@company.com"></div>
  <a class="btn btn-primary" style="width:100%;justify-content:center;">Submit</a>
</div>
```

## Final CTA
```html
<section class="cta-section"><div class="wrap">
  <h2 class="cta-h2">Closing call to action.</h2>
  <div class="cta-buttons"><a class="btn btn-primary btn-lg">Primary</a><a class="btn btn-outline btn-lg">Secondary</a></div>
</div></section>
```

## Footer
```html
<footer class="footer"><div class="wrap footer-inner">
  <span class="footer-copy">© Brand</span>
  <ul class="footer-links"><li><a>Privacy</a></li><li><a>Terms</a></li></ul>
</div></footer>
```
Add class `dark` to `.footer` if the source footer is dark.

## Multi-page prototype
Wrap each page in `<div class="page">` (first one `.page active`) and add the
`.switcher` bar. Wire it with the page-switcher snippet in `interactions.js`.
