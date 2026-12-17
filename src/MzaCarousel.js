export default class MzaCarousel {
  constructor(root, opts = {}) {
    this.root = root;
    this.viewport = root.querySelector(".mzaCarousel-viewport");
    this.track = root.querySelector(".mzaCarousel-track");
    this.slides = Array.from(root.querySelectorAll(".mzaCarousel-slide"));
    this.prevBtn = root.querySelector(".mzaCarousel-prev");
    this.nextBtn = root.querySelector(".mzaCarousel-next");
    this.pagination = root.querySelector(".mzaCarousel-pagination");
    this.progressBar = root.querySelector(".mzaCarousel-progressBar");
    this.isFF = typeof InstallTrigger !== "undefined";
    this.n = this.slides.length;
    // React: one AbortController removes every listener in destroy()
    this.ac = new AbortController();
    this.sig = { signal: this.ac.signal };
    this.destroyed = false;
    this.state = {
      index: 0,
      pos: 0,
      width: 0,
      height: 0,
      gap: 28,
      dragging: false,
      pointerId: null,
      x0: 0,
      y0: 0,
      lastX: 0,
      lastT: 0,
      dragAxis: null,
      moved: false,
      v: 0,
      animating: false,
      animToken: 0,
      hovering: false,
      startTime: 0,
      pausedAt: 0,
      rafId: 0
    };
    const defaultBreakpoints = [
      {
        mq: "(max-width: 1200px)",
        gap: 24,
        peek: 0.12,
        rotateY: 28,
        zDepth: 120,
        scaleDrop: 0.08
      },
      {
        mq: "(max-width: 1000px)",
        gap: 18,
        peek: 0.09,
        rotateY: 22,
        zDepth: 90,
        scaleDrop: 0.07
      },
      {
        mq: "(max-width: 768px)",
        gap: 14,
        peek: 0.06,
        rotateY: 16,
        zDepth: 70,
        scaleDrop: 0.06
      },
      {
        mq: "(max-width: 560px)",
        gap: 12,
        peek: 0.05,
        rotateY: 12,
        zDepth: 60,
        scaleDrop: 0.05
      }
    ];
    const defaultOpts = {
      maxSlideW: 880,
      gap: 28,
      peek: 0.15,
      rotateY: 34,
      zDepth: 150,
      scaleDrop: 0.09,
      blurMax: 2.0,
      activeLeftBias: 0,
      interval: 4500,
      transitionMs: 900,
      keyboard: true
    };
    const { breakpoints, ...restOpts } = opts;
    this.baseOpts = { ...defaultOpts, ...restOpts };
    this.bpList = breakpoints || defaultBreakpoints;
    this.opts = { ...this.baseOpts };
    this._init();
  }
  destroy() {
    this.destroyed = true;
    cancelAnimationFrame(this.state.rafId);
    this.ro.disconnect();
    this.ac.abort();
    this.pagination.innerHTML = "";
  }
  _init() {
    this._setupDots();
    this._applyBreakpoints(false);
    this._bind();
    this._preloadImages();
    this._measure();
    this.goTo(0, false);
    this._startCycle();
    this._loop();
  }
  _applyBreakpoints(remeasure = true) {
    const next = { ...this.baseOpts };
    this.bpList.forEach((bp) => {
      if (window.matchMedia(bp.mq).matches) {
        Object.keys(bp).forEach((k) => {
          if (k !== "mq") next[k] = bp[k];
        });
      }
    });
    if (this.isFF) {
      next.rotateY = 10;
      next.zDepth = 0;
      next.blurMax = 0;
    }
    this.opts = next;
    if (remeasure) {
      this._measure();
      this._render();
    }
  }
  _preloadImages() {
    this.slides.forEach((sl) => {
      const card = sl.querySelector(".mzaCard");
      const bg = getComputedStyle(card).getPropertyValue("--mzaCard-bg");
      const m = /url\((?:'|")?([^'")]+)(?:'|")?\)/.exec(bg);
      if (m && m[1]) {
        const img = new Image();
        img.src = m[1];
      }
    });
  }
  _setupDots() {
    this.pagination.innerHTML = "";
    this.dots = this.slides.map((_, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "mzaCarousel-dot";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-label", `Go to slide ${i + 1}`);
      b.addEventListener("click", () => {
        this.goTo(i);
      }, this.sig);
      this.pagination.appendChild(b);
      return b;
    });
  }
  _bind() {
    this.prevBtn?.addEventListener("click", () => {
      this.prev();
    }, this.sig);
    this.nextBtn?.addEventListener("click", () => {
      this.next();
    }, this.sig);
    if (this.opts.keyboard) {
      this.root.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") this.prev();
        if (e.key === "ArrowRight") this.next();
      }, this.sig);
    }
    const pe = this.viewport;
    pe.addEventListener("pointerdown", (e) => this._onDragStart(e), this.sig);
    window.addEventListener("pointermove", (e) => this._onDragMove(e), this.sig);
    window.addEventListener("pointerup", (e) => this._onDragEnd(e), this.sig);
    window.addEventListener("pointercancel", (e) => this._onDragEnd(e), this.sig);
    this.root.addEventListener("pointerenter", (e) => {
      if (e.pointerType !== "mouse") return;
      this.state.hovering = true;
      this.state.pausedAt = performance.now();
    }, this.sig);
    this.root.addEventListener("pointerleave", (e) => {
      if (e.pointerType !== "mouse") return;
      if (this.state.pausedAt) {
        this.state.startTime += performance.now() - this.state.pausedAt;
        this.state.pausedAt = 0;
      }
      this.state.hovering = false;
    }, this.sig);
    this.ro = new ResizeObserver(() => this._measure());
    this.ro.observe(this.viewport);
    this.bpList.forEach((bp) => {
      const m = window.matchMedia(bp.mq);
      const onChange = () => this._applyBreakpoints(true);
      if (m.addEventListener) m.addEventListener("change", onChange, this.sig);
      else m.addListener(onChange);
    });
    this.viewport.addEventListener("pointermove", (e) => {
      if (e.pointerType === "mouse") this._onTilt(e);
    }, this.sig);
    window.addEventListener("orientationchange", () =>
      setTimeout(() => this._applyBreakpoints(true), 250), this.sig
    );
  }
  _measure() {
    const viewRect = this.viewport.getBoundingClientRect();
    if (!viewRect.width) return;
    const rootRect = this.root.getBoundingClientRect();
    const pagRect = this.pagination.getBoundingClientRect();
    const bottomGap = Math.max(
      12,
      Math.round(rootRect.bottom - pagRect.bottom)
    );
    const pagSpace = pagRect.height + bottomGap;
    const availH = viewRect.height - pagSpace;
    const cardH = Math.max(100, Math.min(640, Math.round(availH)));
    this.state.width = viewRect.width;
    this.state.height = viewRect.height;
    this.state.gap = this.opts.gap;
    this.slideW = Math.max(
      140,
      Math.min(this.opts.maxSlideW ?? 880, this.state.width * (1 - this.opts.peek * 2))
    );
    this.root.style.setProperty("--mzaC-slideW", `${Math.round(this.slideW)}px`);
    this.root.style.setProperty("--mzaPagH", `${pagSpace}px`);
    this.root.style.setProperty("--mzaCardH", `${cardH}px`);
    this._render();
  }
  _onTilt(e) {
    const r = this.viewport.getBoundingClientRect();
    const mx = (e.clientX - r.left) / r.width - 0.5;
    const my = (e.clientY - r.top) / r.height - 0.5;
    this.root.style.setProperty("--mzaTiltX", (my * -6).toFixed(3));
    this.root.style.setProperty("--mzaTiltY", (mx * 6).toFixed(3));
  }
  _lockHorizontalDrag(pointerId) {
    this.state.dragAxis = "x";
    this.state.animToken += 1;
    this.state.animating = false;
    this.state.pausedAt = performance.now();
    try {
      this.viewport.setPointerCapture(pointerId);
    } catch {
      /* ignore when pointer capture is unavailable */
    }
  }
  _onDragStart(e) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    // React: let the card's links and buttons receive their click
    if (e.target.closest("a,button")) return;
    if (e.pointerType === "mouse") e.preventDefault();
    this.state.dragging = true;
    this.state.pointerId = e.pointerId;
    this.state.x0 = e.clientX;
    this.state.y0 = e.clientY;
    this.state.lastX = e.clientX;
    this.state.lastT = performance.now();
    this.state.v = 0;
    this.state.moved = false;
    this.state.dragAxis = null;
    if (e.pointerType === "mouse") {
      this._lockHorizontalDrag(e.pointerId);
    }
  }
  _onDragMove(e) {
    if (!this.state.dragging || e.pointerId !== this.state.pointerId) return;
    const dx = e.clientX - this.state.x0;
    const dy = e.clientY - this.state.y0;
    if (!this.state.dragAxis) {
      if (Math.hypot(dx, dy) < 6) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        this.state.dragging = false;
        this.state.pointerId = null;
        return;
      }
      this._lockHorizontalDrag(e.pointerId);
    }
    if (Math.abs(dx) > 4) this.state.moved = true;
    const now = performance.now();
    const dt = Math.max(8, now - this.state.lastT);
    this.state.v = (e.clientX - this.state.lastX) / dt;
    this.state.lastX = e.clientX;
    this.state.lastT = now;
    const slideSpan = this.slideW + this.state.gap;
    this.state.pos = this._mod(this.state.index - dx / slideSpan, this.n);
    this._render();
  }
  _onDragEnd(e) {
    if (!this.state.dragging || (e && e.pointerId !== this.state.pointerId))
      return;
    const wasMoved = this.state.moved;
    const dragAxis = this.state.dragAxis;
    this.state.dragging = false;
    try {
      if (
        this.state.pointerId != null &&
        this.viewport.hasPointerCapture?.(this.state.pointerId)
      )
        this.viewport.releasePointerCapture(this.state.pointerId);
    } catch {
      /* ignore when pointer capture is unavailable */
    }
    this.state.pointerId = null;
    this.state.dragAxis = null;
    this.state.moved = false;
    if (this.state.pausedAt) {
      this.state.startTime += performance.now() - this.state.pausedAt;
      this.state.pausedAt = 0;
    }
    if (dragAxis !== "x" || !wasMoved) return;
    const endX = e && Number.isFinite(e.clientX) ? e.clientX : this.state.lastX;
    const dx = endX - this.state.x0;
    const v = this.state.v;
    const slideSpan = this.slideW + this.state.gap;
    const swipePx = Math.min(40, slideSpan * 0.14);
    const flickV = 0.22;
    let target = this.state.index;
    if (Math.abs(dx) > slideSpan * 0.5) {
      target = Math.round(this.state.index - dx / slideSpan);
    } else if (Math.abs(dx) >= swipePx || Math.abs(v) >= flickV) {
      const dir = Math.abs(dx) >= 12 ? -Math.sign(dx) : -Math.sign(v);
      target = this.state.index + dir;
    }
    this.goTo(this._mod(target, this.n));
  }
  _startCycle() {
    this.state.startTime = performance.now();
    this._renderProgress(0);
  }
  _loop() {
    const step = (t) => {
      if (this.destroyed) return;
      if (
        !this.state.dragging &&
        !this.state.hovering &&
        !this.state.animating
      ) {
        const elapsed = t - this.state.startTime;
        const p = Math.min(1, elapsed / this.opts.interval);
        this._renderProgress(p);
        if (elapsed >= this.opts.interval) this.next();
      }
      this.state.rafId = requestAnimationFrame(step);
    };
    this.state.rafId = requestAnimationFrame(step);
  }
  _renderProgress(p) {
    if (this.progressBar) this.progressBar.style.transform = `scaleX(${p})`;
  }
  prev() {
    this.goTo(this._mod(this.state.index - 1, this.n));
  }
  next() {
    this.goTo(this._mod(this.state.index + 1, this.n));
  }
  goTo(i, animate = true) {
    const start = Number.isFinite(this.state.pos)
      ? this.state.pos
      : this.state.index;
    const end = this._nearest(start, i);
    const dur = animate ? this.opts.transitionMs : 0;
    const t0 = performance.now();
    const ease = (x) => 1 - Math.pow(1 - x, 4);
    const token = ++this.state.animToken;
    this.state.animating = true;
    const step = (now) => {
      if (this.destroyed || token !== this.state.animToken || this.state.dragging)
        return;
      const t = dur ? Math.min(1, (now - t0) / dur) : 1;
      const p = dur ? ease(t) : 1;
      this.state.pos = start + (end - start) * p;
      this._render();
      if (t < 1) requestAnimationFrame(step);
      else this._afterSnap();
    };
    requestAnimationFrame(step);
  }
  _afterSnap() {
    this.state.index = this._mod(Math.round(this.state.pos), this.n);
    this.state.pos = this.state.index;
    this.state.animating = false;
    this._render();
    this._startCycle();
  }
  _nearest(from, target) {
    let d = target - Math.round(from);
    if (d > this.n / 2) d -= this.n;
    if (d < -this.n / 2) d += this.n;
    return Math.round(from) + d;
  }
  _mod(i, n) {
    return ((i % n) + n) % n;
  }
  _render() {
    if (!this.slideW) return;
    const span = this.slideW + this.state.gap;
    const tiltX = parseFloat(
      this.root.style.getPropertyValue("--mzaTiltX") || 0
    );
    const tiltY = parseFloat(
      this.root.style.getPropertyValue("--mzaTiltY") || 0
    );
    const active = this._mod(Math.round(this.state.pos), this.n);
    for (let i = 0; i < this.n; i++) {
      let d = i - this.state.pos;
      if (d > this.n / 2) d -= this.n;
      if (d < -this.n / 2) d += this.n;
      const weight = Math.max(0, 1 - Math.abs(d) * 2);
      const biasActive = -this.slideW * this.opts.activeLeftBias * weight;
      const tx = d * span + biasActive;
      const depth = -Math.abs(d) * this.opts.zDepth;
      const rot = -d * this.opts.rotateY;
      const scale = 1 - Math.min(Math.abs(d) * this.opts.scaleDrop, 0.42);
      const blur = Math.min(Math.abs(d) * this.opts.blurMax, this.opts.blurMax);
      const z = Math.round(1000 - Math.abs(d) * 10);
      const s = this.slides[i];
      if (this.isFF) {
        s.style.transform = `translate(calc(${tx}px - 50%),-50%) scale(${scale})`;
        s.style.filter = "none";
      } else {
        s.style.transform = `translate3d(calc(${tx}px - 50%),-50%,${depth}px) rotateY(${rot}deg) scale(${scale})`;
        s.style.filter = `blur(${blur}px)`;
      }
      s.style.zIndex = z;
      const nextState = active === i ? "active" : "rest";
      if (s.dataset.state !== nextState) s.dataset.state = nextState;
      const card = s.querySelector(".mzaCard");
      const parBase = Math.max(-1, Math.min(1, -d));
      const parX = parBase * 48 + tiltY * 2.0;
      const parY = tiltX * -1.5;
      const bgX = parBase * -64 + tiltY * -2.4;
      card.style.setProperty("--mzaParX", `${parX.toFixed(2)}px`);
      card.style.setProperty("--mzaParY", `${parY.toFixed(2)}px`);
      card.style.setProperty("--mzaParBgX", `${bgX.toFixed(2)}px`);
      card.style.setProperty("--mzaParBgY", `${(parY * 0.35).toFixed(2)}px`);
    }
    this.dots.forEach((d, i) =>
      d.setAttribute("aria-selected", i === active ? "true" : "false")
    );
  }
}
