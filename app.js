/* ==========================================================================
   Comparateur Sartorial — Interactive Scatter Engine & UI Controller
   Anchor-preserving Zoom, Inertial Pan, Pinch-Zoom, Log/Linear Scale,
   Zero-Overlap Deterministic Label Placement, Mobile & Desktop UX
   ========================================================================== */

(() => {
  "use strict";

  const DATA = window.COMPARATOR_DATA;
  const CAT_KEYS = Object.keys(DATA);

  const COLORS = {
    optimal: "#10b981",
    optimalGlow: "rgba(16, 185, 129, 0.28)",
    standard: "#60a5fa",
    overpriced: "#f87171",
    gold: "#f5c542",
    goldSoft: "rgba(245, 197, 66, 0.26)",
    grid: "rgba(255, 255, 255, 0.055)",
    gridStrong: "rgba(255, 255, 255, 0.11)",
    axisText: "#8490a5",
    bg: "#0b0d11"
  };

  const STATUS_META = {
    optimal: { label: "★ Frontière optimale", short: "★ Optimale", rank: 0 },
    standard: { label: "Correct / Nuancé", short: "Nuancée", rank: 1 },
    overpriced: { label: "Surpayé / Dégradé", short: "Surpayée", rank: 2 }
  };

  const MIN_ZOOM = 1.0;
  const MAX_ZOOM = 6.0;
  const MIN_Y = 1.35;
  const MAX_Y = 10.85;

  // Application State
  const STATE = {
    cat: "cachemire",
    filter: "all",        // 'all' | 'optimal' | 'standard' | 'overpriced'
    sort: "frontier",     // 'frontier' | 'quality' | 'priceAsc'
    scaleMode: "linear",  // 'linear' | 'log'
    scaleBlend: 0,        // animated 0 -> 1
    targetScaleBlend: 0,
    mobileView: "chart",  // 'chart' | 'list'

    selectedBrandKey: null, // brand name string for stable identity across filters/sorts
    hoveredIdx: -1,

    zoom: 1,
    panX: 0,
    panY: 0,
    targetZoom: 1,
    targetPanX: 0,
    targetPanY: 0,
    animatingCamera: false,

    // Inertia
    vx: 0,
    vy: 0,
    inertiaActive: false,

    // Pointer hover (desktop crosshair)
    pointerX: null,
    pointerY: null,

    // Cached layout metrics & rendered nodes for hit-testing
    metrics: null,
    renderedNodes: [],
    hiddenLabelCount: 0,
    hiddenCenter: null
  };

  // DOM References
  const dom = {
    workspace: document.getElementById("workspace"),
    categoryTabs: document.getElementById("categoryTabs"),
    categoryBarWrap: document.getElementById("categoryBarWrap"),
    chartStage: document.getElementById("chartStage"),
    canvas: document.getElementById("scatterCanvas"),
    declutterPill: document.getElementById("declutterPill"),
    declutterText: document.getElementById("declutterText"),
    zoomInBtn: document.getElementById("zoomInBtn"),
    zoomOutBtn: document.getElementById("zoomOutBtn"),
    zoomLevelBtn: document.getElementById("zoomLevelBtn"),
    resetBtn: document.getElementById("resetBtn"),
    scaleLinearBtn: document.getElementById("scaleLinearBtn"),
    scaleLogBtn: document.getElementById("scaleLogBtn"),
    viewChartBtn: document.getElementById("viewChartBtn"),
    viewListBtn: document.getElementById("viewListBtn"),

    // Mobile drawer
    mobileDrawer: document.getElementById("mobileDrawer"),
    mobCounter: document.getElementById("mobCounter"),
    mobFocusBtn: document.getElementById("mobFocusBtn"),
    mobBrand: document.getElementById("mobBrand"),
    mobStatus: document.getElementById("mobStatus"),
    mobPrice: document.getElementById("mobPrice"),
    mobScore: document.getElementById("mobScore"),
    mobOrigin: document.getElementById("mobOrigin"),
    mobDesc: document.getElementById("mobDesc"),
    mobPrevBtn: document.getElementById("mobPrevBtn"),
    mobNextBtn: document.getElementById("mobNextBtn"),

    // Desktop inspector
    deskStatus: document.getElementById("deskStatus"),
    deskCounter: document.getElementById("deskCounter"),
    deskPrevBtn: document.getElementById("deskPrevBtn"),
    deskNextBtn: document.getElementById("deskNextBtn"),
    deskBrand: document.getElementById("deskBrand"),
    deskPriceLabel: document.getElementById("deskPriceLabel"),
    deskPrice: document.getElementById("deskPrice"),
    deskScore: document.getElementById("deskScore"),
    deskQualityBar: document.getElementById("deskQualityBar"),
    deskOrigin: document.getElementById("deskOrigin"),
    deskDesc: document.getElementById("deskDesc"),
    deskFocusBtn: document.getElementById("deskFocusBtn"),

    // Ranking list
    rankingTitle: document.getElementById("rankingTitle"),
    rankingList: document.getElementById("rankingList"),

    // Category directory & scroll arrows
    appSubtitle: document.getElementById("appSubtitle"),
    openCatMenuBtn: document.getElementById("openCatMenuBtn"),
    catMenuCount: document.getElementById("catMenuCount"),
    tabsLeftBtn: document.getElementById("tabsLeftBtn"),
    tabsRightBtn: document.getElementById("tabsRightBtn"),
    catMenuModal: document.getElementById("catMenuModal"),
    closeCatMenuBtn: document.getElementById("closeCatMenuBtn"),
    catMenuBody: document.getElementById("catMenuBody"),
    catMenuSub: document.getElementById("catMenuSub"),

    // Search modal
    openSearchBtn: document.getElementById("openSearchBtn"),
    searchModal: document.getElementById("searchModal"),
    searchInput: document.getElementById("searchInput"),
    closeSearchBtn: document.getElementById("closeSearchBtn"),
    searchResults: document.getElementById("searchResults")
  };

  const ctx = dom.canvas.getContext("2d");
  const GROUPS = window.CATEGORY_GROUPS || [{ id: "all", label: "Catégories", keys: CAT_KEYS }];

  // Precompute global search index across all categories & entries (with spelling aliases)
  const ALL_BRANDS_INDEX = [];
  const ALL_CATS_INDEX = [];
  CAT_KEYS.forEach(catKey => {
    const cat = DATA[catKey];
    ALL_CATS_INDEX.push({
      catKey,
      label: cat.label,
      count: cat.items.length,
      searchBlob: normalizeStr(`${cat.label} ${cat.shortLabel || ""} ${catKey}`)
    });
    cat.items.forEach((item, idx) => {
      ALL_BRANDS_INDEX.push({
        catKey,
        catLabel: cat.label,
        idx,
        item,
        searchBlob: normalizeStr(`${item.marque} ${item.aliases || ""} ${item.origin} ${item.detail} ${cat.label}`)
      });
    });
  });

  // Update dynamic totals in header & category menu
  const totalSummary = `${CAT_KEYS.length} catégories · ${ALL_BRANDS_INDEX.length} marques`;
  if (dom.appSubtitle) dom.appSubtitle.textContent = `Audit Prix / Qualité & Frontière d'Efficience · ${totalSummary}`;
  if (dom.catMenuCount) dom.catMenuCount.textContent = String(CAT_KEYS.length);
  if (dom.catMenuSub) dom.catMenuSub.textContent = `${CAT_KEYS.length} catégories · ${ALL_BRANDS_INDEX.length} évaluations d'experts`;

  // Precompute per-category min/max prices for crisp log scaling
  const CAT_BOUNDS = {};
  CAT_KEYS.forEach(catKey => {
    const items = DATA[catKey].items;
    const minP = Math.min(...items.map(i => i.prix));
    const maxP = Math.max(...items.map(i => i.prix));
    CAT_BOUNDS[catKey] = {
      linMin: 0,
      linMax: DATA[catKey].maxX,
      logMin: Math.max(3.5, minP * 0.78),
      logMax: Math.max(maxP * 1.14, DATA[catKey].maxX * 1.04)
    };
  });

  function normalizeStr(str) {
    return str
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function getUnitSuffix(catKey = STATE.cat) {
    return (DATA[catKey] && DATA[catKey].unitSuffix) || "€";
  }

  function formatEuro(val, catKey = STATE.cat) {
    return `${Math.round(val).toLocaleString("fr-FR")} ${getUnitSuffix(catKey)}`;
  }

  // =========================================================================
  // Data Helpers
  // =========================================================================

  function getCategoryItems() {
    return DATA[STATE.cat].items;
  }

  function getFilteredItems() {
    const items = getCategoryItems();
    if (STATE.filter === "all") return items;
    return items.filter(i => i.statut === STATE.filter);
  }

  function getSelectedIndex(filteredItems) {
    if (!filteredItems.length) return -1;
    const idx = filteredItems.findIndex(i => i.marque === STATE.selectedBrandKey);
    return idx >= 0 ? idx : 0;
  }

  function selectDefaultForCategory() {
    const items = getFilteredItems();
    if (!items.length) {
      STATE.selectedBrandKey = null;
      return;
    }
    const firstOpt = items.find(i => i.statut === "optimal");
    STATE.selectedBrandKey = (firstOpt || items[0]).marque;
  }

  // =========================================================================
  // Coordinate Transforms (Linear <-> Log blended + Anchor-Preserving Zoom)
  // =========================================================================

  function getChartMetrics() {
    const rect = dom.chartStage.getBoundingClientRect();
    const W = Math.max(100, rect.width);
    const H = Math.max(100, rect.height);
    const isMobile = W < 640;

    const padLeft = isMobile ? 36 : 52;
    const padRight = isMobile ? 16 : 32;
    const padTop = isMobile ? 22 : 34;
    const padBottom = isMobile ? 32 : 42;

    const plotW = Math.max(80, W - padLeft - padRight);
    const plotH = Math.max(80, H - padTop - padBottom);

    return { W, H, isMobile, padLeft, padRight, padTop, padBottom, plotW, plotH };
  }

  function normX(prix, catKey = STATE.cat, blend = STATE.scaleBlend) {
    const b = CAT_BOUNDS[catKey];
    const lin = (prix - b.linMin) / (b.linMax - b.linMin);
    const log = (Math.log(Math.max(prix, b.logMin)) - Math.log(b.logMin)) /
                (Math.log(b.logMax) - Math.log(b.logMin));
    return lerp(lin, log, blend);
  }

  function invNormX(nx, catKey = STATE.cat) {
    const b = CAT_BOUNDS[catKey];
    if (STATE.scaleBlend >= 0.5) {
      return Math.exp(Math.log(b.logMin) + nx * (Math.log(b.logMax) - Math.log(b.logMin)));
    }
    return b.linMin + nx * (b.linMax - b.linMin);
  }

  function normY(qualite) {
    return (qualite - MIN_Y) / (MAX_Y - MIN_Y);
  }

  function invNormY(ny) {
    return MIN_Y + ny * (MAX_Y - MIN_Y);
  }

  function toScreenX(prix, m = STATE.metrics) {
    const nx = normX(prix);
    return m.padLeft + nx * m.plotW * STATE.zoom + STATE.panX;
  }

  function toScreenY(qualite, m = STATE.metrics) {
    const ny = normY(qualite);
    return m.padTop + (1 - ny) * m.plotH * STATE.zoom + STATE.panY;
  }

  function clampPan(panX, panY, zoom, m) {
    if (!m) return { panX: 0, panY: 0 };
    if (zoom <= 1.001) return { panX: 0, panY: 0 };
    const marginX = Math.min(64, m.plotW * 0.14);
    const marginY = Math.min(54, m.plotH * 0.14);
    const minX = m.plotW * (1 - zoom) - marginX;
    const maxX = marginX;
    const minY = m.plotH * (1 - zoom) - marginY;
    const maxY = marginY;
    return {
      panX: clamp(panX, minX, maxX),
      panY: clamp(panY, minY, maxY)
    };
  }

  // Immediate anchor-preserving zoom (for wheel & pinch)
  function applyZoomAt(newZoom, anchorX, anchorY) {
    const m = STATE.metrics || getChartMetrics();
    const clampedZoom = clamp(newZoom, MIN_ZOOM, MAX_ZOOM);
    const u = (anchorX - m.padLeft - STATE.panX) / (m.plotW * STATE.zoom);
    const v = (anchorY - m.padTop - STATE.panY) / (m.plotH * STATE.zoom);

    const rawPanX = anchorX - m.padLeft - u * m.plotW * clampedZoom;
    const rawPanY = anchorY - m.padTop - v * m.plotH * clampedZoom;
    const clamped = clampPan(rawPanX, rawPanY, clampedZoom, m);

    STATE.zoom = clampedZoom;
    STATE.panX = clamped.panX;
    STATE.panY = clamped.panY;
    STATE.targetZoom = STATE.zoom;
    STATE.targetPanX = STATE.panX;
    STATE.targetPanY = STATE.panY;
    STATE.animatingCamera = false;
    STATE.inertiaActive = false;

    updateZoomIndicator();
    scheduleDraw();
  }

  // Smooth animated zoom (for buttons, double-tap, reset, focus)
  function animateCameraTo(targetZoom, anchorX = null, anchorY = null, explicitPan = null) {
    const m = STATE.metrics || getChartMetrics();
    const clampedZoom = clamp(targetZoom, MIN_ZOOM, MAX_ZOOM);

    let destPanX = 0;
    let destPanY = 0;

    if (explicitPan) {
      const c = clampPan(explicitPan.panX, explicitPan.panY, clampedZoom, m);
      destPanX = c.panX;
      destPanY = c.panY;
    } else if (clampedZoom <= 1.001) {
      destPanX = 0;
      destPanY = 0;
    } else {
      const ax = anchorX !== null ? anchorX : m.padLeft + m.plotW * 0.5;
      const ay = anchorY !== null ? anchorY : m.padTop + m.plotH * 0.5;
      const u = (ax - m.padLeft - STATE.panX) / (m.plotW * STATE.zoom);
      const v = (ay - m.padTop - STATE.panY) / (m.plotH * STATE.zoom);
      const c = clampPan(
        ax - m.padLeft - u * m.plotW * clampedZoom,
        ay - m.padTop - v * m.plotH * clampedZoom,
        clampedZoom,
        m
      );
      destPanX = c.panX;
      destPanY = c.panY;
    }

    STATE.targetZoom = clampedZoom;
    STATE.targetPanX = destPanX;
    STATE.targetPanY = destPanY;
    STATE.animatingCamera = true;
    STATE.inertiaActive = false;
    startAnimLoop();
  }

  function focusSelectedBrand(forceZoom = false) {
    const items = getFilteredItems();
    const idx = getSelectedIndex(items);
    if (idx < 0) return;
    const item = items[idx];
    const m = STATE.metrics || getChartMetrics();

    const destZoom = forceZoom ? Math.max(STATE.zoom, 2.2) : STATE.zoom;
    if (destZoom <= 1.02 && !forceZoom) return;

    const nx = normX(item.prix, STATE.cat, STATE.targetScaleBlend);
    const ny = normY(item.qualite);

    // Center the selected brand smoothly in the plot
    const desiredPanX = m.plotW * 0.5 - nx * m.plotW * destZoom;
    const desiredPanY = m.plotH * 0.5 - (1 - ny) * m.plotH * destZoom;

    animateCameraTo(destZoom, null, null, { panX: desiredPanX, panY: desiredPanY });
  }

  function ensureSelectedVisibleIfZoomed() {
    if (STATE.zoom <= 1.04) return;
    const items = getFilteredItems();
    const idx = getSelectedIndex(items);
    if (idx < 0) return;
    const item = items[idx];
    const m = STATE.metrics || getChartMetrics();

    const sx = toScreenX(item.prix, m);
    const sy = toScreenY(item.qualite, m);
    const margin = 44;
    const outOfView =
      sx < m.padLeft + margin ||
      sx > m.padLeft + m.plotW - margin ||
      sy < m.padTop + margin ||
      sy > m.padTop + m.plotH - margin;

    if (outOfView) {
      focusSelectedBrand(false);
    }
  }

  // =========================================================================
  // Animation Loop (Zero Idle CPU)
  // =========================================================================

  let rafId = null;

  function scheduleDraw() {
    if (rafId !== null) return;
    rafId = requestAnimationFrame(tick);
  }

  function startAnimLoop() {
    if (rafId === null) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function tick() {
    rafId = null;
    let keepGoing = false;
    const m = STATE.metrics || getChartMetrics();

    // Scale Linear <-> Log blend
    if (Math.abs(STATE.scaleBlend - STATE.targetScaleBlend) > 0.002) {
      STATE.scaleBlend = lerp(STATE.scaleBlend, STATE.targetScaleBlend, 0.22);
      keepGoing = true;
    } else if (STATE.scaleBlend !== STATE.targetScaleBlend) {
      STATE.scaleBlend = STATE.targetScaleBlend;
    }

    // Smooth camera animation
    if (STATE.animatingCamera) {
      const dz = STATE.targetZoom - STATE.zoom;
      const dx = STATE.targetPanX - STATE.panX;
      const dy = STATE.targetPanY - STATE.panY;

      if (Math.abs(dz) > 0.002 || Math.abs(dx) > 0.4 || Math.abs(dy) > 0.4) {
        STATE.zoom += dz * 0.24;
        STATE.panX += dx * 0.24;
        STATE.panY += dy * 0.24;
        keepGoing = true;
      } else {
        STATE.zoom = STATE.targetZoom;
        STATE.panX = STATE.targetPanX;
        STATE.panY = STATE.targetPanY;
        STATE.animatingCamera = false;
      }
      updateZoomIndicator();
    }

    // Touch pan inertia
    if (STATE.inertiaActive) {
      if (Math.hypot(STATE.vx, STATE.vy) > 0.25 && STATE.zoom > 1.01) {
        const clamped = clampPan(STATE.panX + STATE.vx, STATE.panY + STATE.vy, STATE.zoom, m);
        if (clamped.panX === STATE.panX) STATE.vx *= 0.4;
        if (clamped.panY === STATE.panY) STATE.vy *= 0.4;
        STATE.panX = clamped.panX;
        STATE.panY = clamped.panY;
        STATE.targetPanX = STATE.panX;
        STATE.targetPanY = STATE.panY;
        STATE.vx *= 0.89;
        STATE.vy *= 0.89;
        keepGoing = true;
      } else {
        STATE.vx = 0;
        STATE.vy = 0;
        STATE.inertiaActive = false;
      }
    }

    draw();

    if (keepGoing) {
      rafId = requestAnimationFrame(tick);
    }
  }

  // =========================================================================
  // Canvas Drawing & Zero-Overlap Label Engine
  // =========================================================================

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const rect = dom.chartStage.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;

    dom.canvas.width = Math.round(rect.width * dpr);
    dom.canvas.height = Math.round(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const prevMetrics = STATE.metrics;
    STATE.metrics = getChartMetrics();

    if (prevMetrics && STATE.zoom > 1.01 && !STATE.animatingCamera) {
      const c = clampPan(STATE.panX, STATE.panY, STATE.zoom, STATE.metrics);
      STATE.panX = c.panX;
      STATE.panY = c.panY;
      STATE.targetPanX = c.panX;
      STATE.targetPanY = c.panY;
    } else if (STATE.animatingCamera) {
      const c = clampPan(STATE.targetPanX, STATE.targetPanY, STATE.targetZoom, STATE.metrics);
      STATE.targetPanX = c.panX;
      STATE.targetPanY = c.panY;
    }

    draw();
  }

  function computeNiceLinearTicks(minVal, maxVal, maxCount) {
    const range = Math.max(4, maxVal - minVal);
    const rawStep = range / Math.max(2, maxCount);
    const niceSteps = [2, 5, 10, 20, 25, 50, 100, 150, 200, 250, 300, 500, 1000];
    const step = niceSteps.find(s => s >= rawStep) || 500;
    const first = Math.ceil(Math.max(0, minVal) / step) * step;
    const ticks = [];
    for (let v = first; v <= maxVal + step * 0.05; v += step) {
      ticks.push(v);
    }
    return ticks;
  }

  function computeLogTicks(m) {
    const candidates = [5, 7, 10, 12, 15, 20, 25, 30, 40, 50, 75, 100, 125, 150, 200, 250, 300, 400, 500, 750, 1000, 1500, 2000, 2500];
    const minSpacing = m.isMobile ? 44 : 56;
    const ticks = [];
    let lastPx = -Infinity;

    for (const v of candidates) {
      const sx = toScreenX(v, m);
      if (sx < m.padLeft + 4 || sx > m.padLeft + m.plotW - 4) continue;
      if (sx - lastPx >= minSpacing) {
        ticks.push(v);
        lastPx = sx;
      }
    }
    return ticks;
  }

  function roundRect(c, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + rad, y);
    c.lineTo(x + w - rad, y);
    c.quadraticCurveTo(x + w, y, x + w, y + rad);
    c.lineTo(x + w, y + h - rad);
    c.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    c.lineTo(x + rad, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - rad);
    c.lineTo(x, y + rad);
    c.quadraticCurveTo(x, y, x + rad, y);
    c.closePath();
  }

  function boxesOverlap(a, b, padX = 5, padY = 4) {
    return (
      Math.abs(a.cx - b.cx) < (a.w + b.w) * 0.5 + padX &&
      Math.abs(a.cy - b.cy) < (a.h + b.h) * 0.5 + padY
    );
  }

  function draw() {
    const m = STATE.metrics || getChartMetrics();
    STATE.metrics = m;
    const { W, H, isMobile, padLeft, padTop, plotW, plotH } = m;

    ctx.clearRect(0, 0, W, H);

    // -----------------------------------------------------------------------
    // 1. Plot Clipped Layer: Grid, Watermarks, Efficiency Frontier
    // -----------------------------------------------------------------------
    ctx.save();
    ctx.beginPath();
    ctx.rect(padLeft, padTop, plotW, plotH);
    ctx.clip();

    // Subtle plot background card
    ctx.fillStyle = "rgba(255, 255, 255, 0.012)";
    ctx.fillRect(padLeft, padTop, plotW, plotH);

    // Subtle zone watermarks (low opacity, non-competing with data labels)
    ctx.save();
    ctx.font = isMobile ? "600 9px Inter, sans-serif" : "600 10px Inter, sans-serif";
    ctx.fillStyle = "rgba(16, 185, 129, 0.16)";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText("↑ OPTIMUM QUALITÉ / PRIX", padLeft + 9, padTop + 8);

    ctx.fillStyle = "rgba(248, 113, 113, 0.15)";
    ctx.textAlign = "right";
    ctx.textBaseline = "bottom";
    const rightWatermarkX = padLeft + plotW - (isMobile ? 54 : 66);
    ctx.fillText("PRIME MARQUE / SURPAYÉ →", rightWatermarkX, padTop + plotH - 8);
    ctx.restore();

    // Y Grid
    const showHalfY = (plotH * STATE.zoom) / (MAX_Y - MIN_Y) >= 34;
    const yTicks = showHalfY ? [2, 3, 4, 5, 6, 7, 8, 9, 10] : [2, 4, 6, 8, 10];
    yTicks.forEach(yVal => {
      const sy = toScreenY(yVal, m);
      if (sy < padTop - 2 || sy > padTop + plotH + 2) return;
      ctx.strokeStyle = yVal % 2 === 0 ? COLORS.grid : "rgba(255,255,255,0.025)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padLeft, Math.round(sy) + 0.5);
      ctx.lineTo(padLeft + plotW, Math.round(sy) + 0.5);
      ctx.stroke();
    });

    // X Grid (Adaptive Linear or Log)
    let xTicks;
    if (STATE.scaleBlend >= 0.5) {
      xTicks = computeLogTicks(m);
    } else {
      const visMinNx = (0 - STATE.panX) / (plotW * STATE.zoom);
      const visMaxNx = (plotW - STATE.panX) / (plotW * STATE.zoom);
      const visMinP = invNormX(Math.max(0, visMinNx));
      const visMaxP = invNormX(Math.min(1.05, visMaxNx));
      const desired = Math.floor(plotW / (isMobile ? 64 : 84));
      xTicks = computeNiceLinearTicks(visMinP, visMaxP, desired);
    }

    xTicks.forEach(xVal => {
      const sx = toScreenX(xVal, m);
      if (sx < padLeft - 2 || sx > padLeft + plotW + 2) return;
      ctx.strokeStyle = COLORS.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(Math.round(sx) + 0.5, padTop);
      ctx.lineTo(Math.round(sx) + 0.5, padTop + plotH);
      ctx.stroke();
    });

    // Efficiency Frontier Curve + Soft Gradient Band
    const optimalAll = getCategoryItems()
      .filter(i => i.statut === "optimal")
      .sort((a, b) => a.prix - b.prix);

    if (optimalAll.length > 1 && STATE.filter !== "overpriced" && STATE.filter !== "standard") {
      const pts = optimalAll.map(pt => ({
        x: toScreenX(pt.prix, m),
        y: toScreenY(pt.qualite, m)
      }));

      // Soft emerald veil under frontier
      ctx.save();
      const grad = ctx.createLinearGradient(0, padTop, 0, padTop + plotH);
      grad.addColorStop(0, "rgba(16, 185, 129, 0.11)");
      grad.addColorStop(0.6, "rgba(16, 185, 129, 0.03)");
      grad.addColorStop(1, "rgba(16, 185, 129, 0)");

      ctx.beginPath();
      ctx.moveTo(pts[0].x, padTop + plotH);
      pts.forEach(p => ctx.lineTo(p.x, p.y));
      ctx.lineTo(pts[pts.length - 1].x, padTop + plotH);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      // Dashed efficiency frontier line
      ctx.beginPath();
      pts.forEach((p, idx) => {
        if (idx === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.strokeStyle = "rgba(16, 185, 129, 0.62)";
      ctx.lineWidth = 2.2;
      ctx.setLineDash([7, 5]);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke();
      ctx.restore();
    }

    // Subtle plot border
    ctx.strokeStyle = COLORS.gridStrong;
    ctx.lineWidth = 1;
    ctx.strokeRect(padLeft + 0.5, padTop + 0.5, plotW - 1, plotH - 1);

    ctx.restore(); // End clipped grid layer

    // -----------------------------------------------------------------------
    // 2. Axes Graduations & Titles
    // -----------------------------------------------------------------------
    ctx.save();
    ctx.fillStyle = COLORS.axisText;
    ctx.font = `600 ${isMobile ? 10 : 11}px "JetBrains Mono", monospace`;

    // Y ticks
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    yTicks.forEach(yVal => {
      const sy = toScreenY(yVal, m);
      if (sy >= padTop - 4 && sy <= padTop + plotH + 4) {
        ctx.fillText(String(yVal), padLeft - 8, sy);
      }
    });

    // X ticks
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    xTicks.forEach(xVal => {
      const sx = toScreenX(xVal, m);
      if (sx >= padLeft + 6 && sx <= padLeft + plotW - 6) {
        ctx.fillText(xVal + "€", sx, padTop + plotH + 8);
      }
    });

    // Axis titles
    ctx.font = `600 ${isMobile ? 9 : 10}px Inter, sans-serif`;
    ctx.fillStyle = "rgba(132, 144, 165, 0.72)";
    ctx.textAlign = "left";
    ctx.textBaseline = "bottom";
    ctx.fillText("QUALITÉ /10", padLeft, padTop - 6);

    ctx.textAlign = "right";
    ctx.textBaseline = "bottom";
    const baseAxisTitle = DATA[STATE.cat].xAxisTitle || "PRIX MOYEN (€)";
    ctx.fillText(
      STATE.scaleBlend >= 0.5 ? `${baseAxisTitle} · LOG` : baseAxisTitle,
      padLeft + plotW,
      padTop - 6
    );
    ctx.restore();

    // -----------------------------------------------------------------------
    // 3. Prepare Visible Data Nodes
    // -----------------------------------------------------------------------
    const items = getFilteredItems();
    const selectedIdx = getSelectedIndex(items);

    const fontNormal = `600 ${isMobile ? 10.5 : 11.5}px Inter, -apple-system, sans-serif`;
    const fontSelected = `700 ${isMobile ? 11.5 : 12.5}px Inter, -apple-system, sans-serif`;
    const unitSuffix = getUnitSuffix();

    const allVisibleNodes = [];
    items.forEach((item, idx) => {
      const px = toScreenX(item.prix, m);
      const py = toScreenY(item.qualite, m);
      // Viewport cull with gentle margin
      const inView =
        px >= padLeft - 14 &&
        px <= padLeft + plotW + 14 &&
        py >= padTop - 14 &&
        py <= padTop + plotH + 14;

      if (!inView) return;

      const selected = idx === selectedIdx;
      const hovered = idx === STATE.hoveredIdx;
      const labelText = selected ? `${item.marque} · ${item.prix}${unitSuffix}` : item.marque;

      ctx.font = selected ? fontSelected : fontNormal;
      const measured = ctx.measureText(labelText).width;
      const padH = selected ? 14 : 11;
      const labelH = selected ? (isMobile ? 22 : 24) : (isMobile ? 18 : 20);

      allVisibleNodes.push({
        idx,
        item,
        px,
        py,
        selected,
        hovered,
        labelText,
        w: measured + padH,
        h: labelH,
        lx: px,
        ly: py - 18,
        labelHidden: false,
        leaderDist: 0,
        priority: selected ? 0 : hovered ? 1 : item.statut === "optimal" ? 2 : item.statut === "standard" ? 3 : 4
      });
    });

    // -----------------------------------------------------------------------
    // 4. Deterministic Zero-Overlap Multi-Candidate Label Placement
    // -----------------------------------------------------------------------
    // Zoom controls soft avoidance zone (bottom-right of stage)
    const zoomZone = {
      cx: W - 30,
      cy: H - 106,
      w: 52,
      h: 152
    };

    const placedBoxes = [];
    let hiddenCount = 0;
    let hiddenSumX = 0;
    let hiddenSumY = 0;

    // Sort by priority (selected -> hovered -> optimal -> standard -> overpriced -> stable idx)
    const placementOrder = [...allVisibleNodes].sort((a, b) => {
      if (a.priority !== b.priority) return a.priority - b.priority;
      return a.idx - b.idx;
    });

    const minBoundX = padLeft + 3;
    const maxBoundX = padLeft + plotW - 3;
    const minBoundY = padTop + 3;
    const maxBoundY = padTop + plotH - 3;

    for (const node of placementOrder) {
      const halfW = node.w * 0.5;
      const halfH = node.h * 0.5;
      const isOptimal = node.item.statut === "optimal";
      const prefDirY = isOptimal ? -1 : 1; // optimal prefers above frontier, others below

      // 18 ordered candidates: tight ring (no leader) + extended ring (short clean leader)
      const candidates = [
        // Tight ring
        { dx: 0, dy: prefDirY * (halfH + 10), ring: 0 },
        { dx: 0, dy: -prefDirY * (halfH + 10), ring: 0 },
        { dx: halfW + 10, dy: 0, ring: 0 },
        { dx: -(halfW + 10), dy: 0, ring: 0 },
        { dx: halfW * 0.72 + 8, dy: prefDirY * (halfH + 8), ring: 0 },
        { dx: -(halfW * 0.72 + 8), dy: prefDirY * (halfH + 8), ring: 0 },
        { dx: halfW * 0.72 + 8, dy: -prefDirY * (halfH + 8), ring: 0 },
        { dx: -(halfW * 0.72 + 8), dy: -prefDirY * (halfH + 8), ring: 0 },
        // Medium ring (subtle short leader line)
        { dx: 0, dy: prefDirY * (halfH + 25), ring: 1 },
        { dx: 0, dy: -prefDirY * (halfH + 25), ring: 1 },
        { dx: halfW + 22, dy: prefDirY * 12, ring: 1 },
        { dx: -(halfW + 22), dy: prefDirY * 12, ring: 1 },
        { dx: halfW + 22, dy: -prefDirY * 12, ring: 1 },
        { dx: -(halfW + 22), dy: -prefDirY * 12, ring: 1 },
        { dx: halfW * 0.8 + 14, dy: prefDirY * (halfH + 24), ring: 1 },
        { dx: -(halfW * 0.8 + 14), dy: prefDirY * (halfH + 24), ring: 1 },
        { dx: halfW * 0.8 + 14, dy: -prefDirY * (halfH + 24), ring: 1 },
        { dx: -(halfW * 0.8 + 14), dy: -prefDirY * (halfH + 24), ring: 1 }
      ];

      let bestCandidate = null;
      let bestCost = Infinity;

      for (let ci = 0; ci < candidates.length; ci++) {
        const cand = candidates[ci];
        let cx = node.px + cand.dx;
        let cy = node.py + cand.dy;

        // Keep strictly inside plot bounds
        if (cx - halfW < minBoundX || cx + halfW > maxBoundX ||
            cy - halfH < minBoundY || cy + halfH > maxBoundY) {
          continue;
        }

        const box = { cx, cy, w: node.w, h: node.h };

        // Hard reject overlap with already-placed labels
        let collides = false;
        for (let p = 0; p < placedBoxes.length; p++) {
          if (boxesOverlap(box, placedBoxes[p], 4, 3)) {
            collides = true;
            break;
          }
        }
        if (collides) continue;

        // Soft cost: distance + dot occlusion + zoom-control overlap
        let cost = ci * 2.2 + cand.ring * 14;

        // Avoid covering other brands' dots
        for (let k = 0; k < allVisibleNodes.length; k++) {
          const other = allVisibleNodes[k];
          if (Math.abs(cx - other.px) < halfW + 7 && Math.abs(cy - other.py) < halfH + 7) {
            cost += other === node ? 250 : 95;
          }
        }

        // Softly avoid zoom buttons box
        if (boxesOverlap(box, zoomZone, 4, 4)) {
          cost += 120;
        }

        if (cost < bestCost) {
          bestCost = cost;
          bestCandidate = { cx, cy };
          // Fast early exit if clean tight spot found
          if (cost < 5) break;
        }
      }

      if (bestCandidate) {
        node.lx = bestCandidate.cx;
        node.ly = bestCandidate.cy;
        node.leaderDist = Math.hypot(node.lx - node.px, node.ly - node.py);
        placedBoxes.push({ cx: node.lx, cy: node.ly, w: node.w, h: node.h });
      } else if (node.selected || node.hovered) {
        // Selected & hovered are ALWAYS visible and clamped neatly in view
        node.lx = clamp(node.px, minBoundX + halfW, maxBoundX - halfW);
        node.ly = clamp(node.py - halfH - 12, minBoundY + halfH, maxBoundY - halfH);
        node.leaderDist = Math.hypot(node.lx - node.px, node.ly - node.py);
        placedBoxes.push({ cx: node.lx, cy: node.ly, w: node.w, h: node.h });
      } else {
        node.labelHidden = true;
        hiddenCount++;
        hiddenSumX += node.px;
        hiddenSumY += node.py;
      }
    }

    STATE.hiddenLabelCount = hiddenCount;
    STATE.hiddenCenter = hiddenCount > 0
      ? { x: hiddenSumX / hiddenCount, y: hiddenSumY / hiddenCount }
      : null;
    updateDeclutterPill();

    // -----------------------------------------------------------------------
    // 5. Desktop Hover Crosshair to Axes
    // -----------------------------------------------------------------------
    const hoveredNode = allVisibleNodes.find(n => n.hovered);
    if (hoveredNode && !isMobile) {
      ctx.save();
      ctx.strokeStyle = "rgba(245, 197, 66, 0.32)";
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);

      ctx.beginPath();
      ctx.moveTo(hoveredNode.px, padTop + plotH);
      ctx.lineTo(hoveredNode.px, hoveredNode.py);
      ctx.moveTo(padLeft, hoveredNode.py);
      ctx.lineTo(hoveredNode.px, hoveredNode.py);
      ctx.stroke();

      // Axis readout badges
      ctx.setLineDash([]);
      ctx.font = '600 10px "JetBrains Mono", monospace';
      const priceLabel = hoveredNode.item.prix + unitSuffix;
      const pw = ctx.measureText(priceLabel).width + 10;
      ctx.fillStyle = "#1c2230";
      ctx.strokeStyle = "rgba(245, 197, 66, 0.55)";
      roundRect(ctx, hoveredNode.px - pw / 2, padTop + plotH + 4, pw, 18, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = COLORS.gold;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(priceLabel, hoveredNode.px, padTop + plotH + 13.5);

      const qLabel = String(hoveredNode.item.qualite);
      ctx.fillStyle = "#1c2230";
      roundRect(ctx, padLeft - 28, hoveredNode.py - 9, 22, 18, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = COLORS.gold;
      ctx.fillText(qLabel, padLeft - 17, hoveredNode.py + 0.5);
      ctx.restore();
    }

    // -----------------------------------------------------------------------
    // 6. Leader Lines & Data Point Markers
    // -----------------------------------------------------------------------
    ctx.save();
    ctx.beginPath();
    ctx.rect(padLeft - 8, padTop - 8, plotW + 16, plotH + 16);
    ctx.clip();

    // Leader lines first (behind dots & pills)
    allVisibleNodes.forEach(n => {
      if (n.labelHidden) return;
      // Only draw leader line when label is noticeably offset from dot
      if (n.leaderDist > n.h * 0.5 + 11) {
        ctx.strokeStyle = n.selected
          ? "rgba(245, 197, 66, 0.78)"
          : n.hovered
            ? "rgba(255, 255, 255, 0.55)"
            : "rgba(148, 163, 184, 0.34)";
        ctx.lineWidth = n.selected ? 1.5 : 1;
        ctx.beginPath();
        ctx.moveTo(n.px, n.py);
        ctx.lineTo(n.lx, n.ly);
        ctx.stroke();
      }
    });

    // Data Dots (normal -> hovered -> selected)
    const dotOrder = [...allVisibleNodes].sort((a, b) => {
      const aw = a.selected ? 2 : a.hovered ? 1 : 0;
      const bw = b.selected ? 2 : b.hovered ? 1 : 0;
      return aw - bw;
    });

    dotOrder.forEach(n => {
      const color = COLORS[n.item.statut];
      const baseR = n.item.statut === "optimal" ? 5.4 : 4.6;
      const r = n.selected ? 7 : n.hovered ? 6.2 : baseR;

      // Selection / Hover halo
      if (n.selected) {
        ctx.fillStyle = COLORS.goldSoft;
        ctx.beginPath();
        ctx.arc(n.px, n.py, 15, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = COLORS.gold;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(n.px, n.py, 10.5, 0, Math.PI * 2);
        ctx.stroke();
      } else if (n.hovered) {
        ctx.fillStyle = "rgba(255, 255, 255, 0.14)";
        ctx.beginPath();
        ctx.arc(n.px, n.py, 11.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (n.item.statut === "optimal") {
        ctx.fillStyle = "rgba(16, 185, 129, 0.16)";
        ctx.beginPath();
        ctx.arc(n.px, n.py, 9, 0, Math.PI * 2);
        ctx.fill();
      }

      // Main dot
      ctx.fillStyle = n.selected ? COLORS.gold : color;
      ctx.beginPath();
      ctx.arc(n.px, n.py, r, 0, Math.PI * 2);
      ctx.fill();

      // Crisp dark cutout stroke
      ctx.strokeStyle = COLORS.bg;
      ctx.lineWidth = n.selected ? 2 : 1.5;
      ctx.stroke();

      // Subtle inner ring for hidden-label dots so users know they're tappable
      if (n.labelHidden && !n.selected) {
        ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(n.px, n.py, r + 2.2, 0, Math.PI * 2);
        ctx.stroke();
      }
    });

    ctx.restore();

    // -----------------------------------------------------------------------
    // 7. Crisp Editorial Label Pills (lowest priority first, selected on top)
    // -----------------------------------------------------------------------
    const labelDrawOrder = allVisibleNodes
      .filter(n => !n.labelHidden)
      .sort((a, b) => b.priority - a.priority);

    labelDrawOrder.forEach(n => {
      const color = COLORS[n.item.statut];
      const rx = n.lx - n.w * 0.5;
      const ry = n.ly - n.h * 0.5;

      if (n.selected) {
        ctx.save();
        ctx.shadowColor = "rgba(0, 0, 0, 0.55)";
        ctx.shadowBlur = 14;
        ctx.shadowOffsetY = 4;
        ctx.fillStyle = COLORS.gold;
        roundRect(ctx, rx, ry, n.w, n.h, 6);
        ctx.fill();
        ctx.restore();

        ctx.font = fontSelected;
        ctx.fillStyle = "#0b0d11";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(n.labelText, n.lx, n.ly + 0.5);
      } else {
        // Subtle frosted editorial chip (no noisy heavy colored borders!)
        ctx.fillStyle = n.hovered ? "rgba(28, 34, 48, 0.96)" : "rgba(14, 17, 24, 0.84)";
        ctx.strokeStyle = n.hovered
          ? "rgba(245, 197, 66, 0.72)"
          : n.item.statut === "optimal"
            ? "rgba(16, 185, 129, 0.34)"
            : "rgba(255, 255, 255, 0.11)";
        ctx.lineWidth = n.hovered ? 1.4 : 1;

        roundRect(ctx, rx, ry, n.w, n.h, 5);
        ctx.fill();
        ctx.stroke();

        // Delicate left accent pip for optimal brands
        if (n.item.statut === "optimal") {
          ctx.fillStyle = color;
          ctx.fillRect(rx + 2, ry + 4, 2.2, n.h - 8);
        }

        ctx.font = fontNormal;
        ctx.fillStyle = n.hovered
          ? "#ffffff"
          : n.item.statut === "optimal"
            ? "#eefcf6"
            : "#dbe2ec";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(n.labelText, n.lx + (n.item.statut === "optimal" ? 1 : 0), n.ly + 0.5);
      }
    });

    STATE.renderedNodes = allVisibleNodes;
  }

  // =========================================================================
  // UI Rendering (Tabs, Filters, Inspector, Mobile Drawer, Ranking List)
  // =========================================================================

  function renderCategoryTabs() {
    dom.categoryTabs.innerHTML = "";
    GROUPS.forEach((group, gIdx) => {
      if (gIdx > 0) {
        const sep = document.createElement("span");
        sep.className = "tab-group-sep";
        sep.setAttribute("aria-hidden", "true");
        dom.categoryTabs.appendChild(sep);
      }
      group.keys.forEach(key => {
        const cat = DATA[key];
        if (!cat) return;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "tab-btn" + (key === STATE.cat ? " active" : "");
        btn.dataset.cat = key;
        btn.innerHTML = `<span>${cat.shortLabel || cat.label}</span><span class="tab-count">${cat.items.length}</span>`;
        btn.title = `${cat.label} (${cat.items.length} marques)`;
        btn.addEventListener("click", () => switchCategory(key));
        dom.categoryTabs.appendChild(btn);
      });
    });
    updateTabsFade();
  }

  function renderCategoryMenu() {
    if (!dom.catMenuBody) return;
    dom.catMenuBody.innerHTML = "";

    GROUPS.forEach(group => {
      const section = document.createElement("section");
      section.className = "cat-group-section";

      const title = document.createElement("h3");
      title.className = "cat-group-title";
      title.textContent = group.label;
      section.appendChild(title);

      const grid = document.createElement("div");
      grid.className = "cat-group-grid";

      group.keys.forEach(key => {
        const cat = DATA[key];
        if (!cat) return;
        const optCount = cat.items.filter(i => i.statut === "optimal").length;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cat-card-btn" + (key === STATE.cat ? " active" : "");
        btn.innerHTML = `
          <span class="cat-card-name">${escapeHtml(cat.label)}</span>
          <span class="cat-card-meta">
            <span class="cat-card-opt" title="${optCount} marques optimales">★${optCount}</span>
            <span>${cat.items.length}</span>
          </span>
        `;
        btn.addEventListener("click", () => {
          closeCatMenu();
          switchCategory(key);
        });
        grid.appendChild(btn);
      });

      section.appendChild(grid);
      dom.catMenuBody.appendChild(section);
    });
  }

  function openCatMenu() {
    if (!dom.catMenuModal) return;
    renderCategoryMenu();
    dom.catMenuModal.classList.add("open");
    dom.catMenuModal.setAttribute("aria-hidden", "false");
    dom.openCatMenuBtn.setAttribute("aria-expanded", "true");
  }

  function closeCatMenu() {
    if (!dom.catMenuModal) return;
    dom.catMenuModal.classList.remove("open");
    dom.catMenuModal.setAttribute("aria-hidden", "true");
    dom.openCatMenuBtn.setAttribute("aria-expanded", "false");
  }

  function scrollActiveTabIntoView() {
    const activeTab = dom.categoryTabs.querySelector(".tab-btn.active");
    if (activeTab) {
      activeTab.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }

  function updateTabsFade() {
    const el = dom.categoryTabs;
    const hasLeft = el.scrollLeft > 4;
    const hasRight = el.scrollLeft + el.clientWidth < el.scrollWidth - 4;
    dom.categoryBarWrap.classList.toggle("fade-left", hasLeft);
    dom.categoryBarWrap.classList.toggle("fade-right", hasRight);
  }

  function updateFilterCounts() {
    const items = getCategoryItems();
    const counts = {
      all: items.length,
      optimal: items.filter(i => i.statut === "optimal").length,
      standard: items.filter(i => i.statut === "standard").length,
      overpriced: items.filter(i => i.statut === "overpriced").length
    };

    document.querySelectorAll("[data-count]").forEach(el => {
      const key = el.dataset.count;
      if (key in counts) el.textContent = counts[key];
    });

    document.querySelectorAll(".filter-chip").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.filter === STATE.filter);
    });
  }

  function updateZoomIndicator() {
    const z = STATE.zoom;
    dom.zoomLevelBtn.textContent = `${z.toFixed(1)}×`;
    dom.zoomLevelBtn.classList.toggle("is-zoomed", z > 1.04);

    const isZoomed = z > 1.05;
    dom.mobFocusBtn.classList.toggle("hidden", !isZoomed);
    dom.deskFocusBtn.classList.toggle("hidden", !isZoomed);
  }

  function updateDeclutterPill() {
    if (STATE.hiddenLabelCount <= 0) {
      dom.declutterPill.classList.add("hidden");
      return;
    }
    dom.declutterPill.classList.remove("hidden");
    const plural = STATE.hiddenLabelCount > 1 ? "noms" : "nom";
    if (STATE.scaleMode === "linear" && STATE.zoom < 1.3) {
      dom.declutterText.textContent = `+${STATE.hiddenLabelCount} ${plural} · Essayer mode Log`;
    } else {
      dom.declutterText.textContent = `+${STATE.hiddenLabelCount} ${plural} · Zoomer ici`;
    }
  }

  function updateScaleButtons() {
    dom.scaleLinearBtn.classList.toggle("active", STATE.scaleMode === "linear");
    dom.scaleLogBtn.classList.toggle("active", STATE.scaleMode === "log");
  }

  function updateDetailPanels() {
    const items = getFilteredItems();
    if (!items.length) return;
    const idx = getSelectedIndex(items);
    const item = items[idx];
    STATE.selectedBrandKey = item.marque;

    const meta = STATUS_META[item.statut];
    const counterText = `${idx + 1} / ${items.length}`;

    // Mobile drawer
    dom.mobCounter.textContent = counterText;
    dom.mobBrand.textContent = item.marque;
    dom.mobPrice.textContent = formatEuro(item.prix);
    dom.mobScore.textContent = `${item.qualite}/10`;
    dom.mobOrigin.textContent = item.origin;
    dom.mobDesc.textContent = item.detail;
    dom.mobStatus.className = `status-badge ${item.statut}`;
    dom.mobStatus.textContent = meta.short;
    dom.mobileDrawer.classList.remove("expanded");

    // Desktop inspector card
    dom.deskCounter.textContent = counterText;
    dom.deskBrand.textContent = item.marque;
    if (dom.deskPriceLabel) {
      dom.deskPriceLabel.textContent = DATA[STATE.cat].priceKpiLabel || "Prix moyen";
    }
    dom.deskPrice.textContent = formatEuro(item.prix);
    dom.deskScore.textContent = `${item.qualite}/10`;
    dom.deskOrigin.textContent = item.origin;
    dom.deskDesc.textContent = item.detail;
    dom.deskStatus.className = `status-badge ${item.statut}`;
    dom.deskStatus.textContent = meta.label;

    // 10-segment quality meter
    dom.deskQualityBar.innerHTML = "";
    for (let s = 1; s <= 10; s++) {
      const seg = document.createElement("span");
      seg.className = "quality-seg" + (s <= item.qualite ? ` filled ${item.statut}` : "");
      dom.deskQualityBar.appendChild(seg);
    }

    // Highlight active item in ranking list
    renderRankingList(false);
  }

  function getSortedItemsForList() {
    const items = [...getFilteredItems()];
    if (STATE.sort === "frontier") {
      items.sort((a, b) => {
        const ra = STATUS_META[a.statut].rank;
        const rb = STATUS_META[b.statut].rank;
        if (ra !== rb) return ra - rb;
        if (b.qualite !== a.qualite) return b.qualite - a.qualite;
        return a.prix - b.prix;
      });
    } else if (STATE.sort === "quality") {
      items.sort((a, b) => (b.qualite - a.qualite) || (a.prix - b.prix));
    } else if (STATE.sort === "priceAsc") {
      items.sort((a, b) => (a.prix - b.prix) || (b.qualite - a.qualite));
    }
    return items;
  }

  function renderRankingList(scrollSelected = false) {
    const items = getSortedItemsForList();
    dom.rankingTitle.textContent = `${DATA[STATE.cat].label} (${items.length})`;
    dom.rankingList.innerHTML = "";

    items.forEach(item => {
      const isSelected = item.marque === STATE.selectedBrandKey;
      const card = document.createElement("div");
      card.className = "rank-item" + (isSelected ? " selected" : "");
      card.dataset.brand = item.marque;

      card.innerHTML = `
        <button type="button" class="rank-item-trigger">
          <div class="rank-item-main">
            <div class="rank-left">
              <span class="status-dot ${item.statut}" aria-hidden="true"></span>
              <div class="rank-text">
                <div class="rank-name">${escapeHtml(item.marque)}</div>
                <div class="rank-origin">${escapeHtml(item.origin)}</div>
              </div>
            </div>
            <div class="rank-right">
              <span class="rank-price">${formatEuro(item.prix)}</span>
              <span class="rank-score ${item.statut}">${item.qualite}/10</span>
            </div>
          </div>
        </button>
        <div class="rank-mobile-detail">
          <p class="rank-mobile-desc">${escapeHtml(item.detail)}</p>
          <button type="button" class="jump-chart-btn">Voir sur le graphique →</button>
        </div>
      `;

      card.addEventListener("mouseenter", () => {
        const filtered = getFilteredItems();
        STATE.hoveredIdx = filtered.findIndex(i => i.marque === item.marque);
        scheduleDraw();
      });

      card.addEventListener("mouseleave", () => {
        STATE.hoveredIdx = -1;
        scheduleDraw();
      });

      const triggerBtn = card.querySelector(".rank-item-trigger");
      const jumpBtn = card.querySelector(".jump-chart-btn");

      triggerBtn.addEventListener("click", () => {
        STATE.selectedBrandKey = item.marque;
        updateDetailPanels();
        ensureSelectedVisibleIfZoomed();
        scheduleDraw();
      });

      jumpBtn.addEventListener("click", () => {
        STATE.selectedBrandKey = item.marque;
        updateDetailPanels();
        setMobileView("chart");
        resizeCanvas();
        focusSelectedBrand(true);
      });

      dom.rankingList.appendChild(card);
    });

    if (scrollSelected) {
      const selEl = dom.rankingList.querySelector(".rank-item.selected");
      if (selEl) {
        selEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // =========================================================================
  // Actions & Navigation
  // =========================================================================

  function switchCategory(catKey, targetBrand = null, updateHash = true) {
    if (!DATA[catKey]) return;
    STATE.cat = catKey;
    STATE.hoveredIdx = -1;

    // Reset zoom & pan cleanly on category switch
    STATE.zoom = 1;
    STATE.panX = 0;
    STATE.panY = 0;
    STATE.targetZoom = 1;
    STATE.targetPanX = 0;
    STATE.targetPanY = 0;
    STATE.animatingCamera = false;
    STATE.inertiaActive = false;

    if (targetBrand) {
      // If current filter hides target brand, reset filter to 'all'
      const inFiltered = getFilteredItems().some(i => i.marque === targetBrand);
      if (!inFiltered) STATE.filter = "all";
      STATE.selectedBrandKey = targetBrand;
    } else {
      // Ensure current filter still has items
      if (!getFilteredItems().length) STATE.filter = "all";
      selectDefaultForCategory();
    }

    renderCategoryTabs();
    scrollActiveTabIntoView();
    updateFilterCounts();
    updateZoomIndicator();
    updateDetailPanels();
    renderRankingList(true);
    scheduleDraw();

    if (updateHash) {
      try {
        history.replaceState(null, "", `#${catKey}`);
      } catch (_) {}
    }
  }

  function setFilter(filterKey) {
    STATE.filter = filterKey;
    STATE.hoveredIdx = -1;
    const items = getFilteredItems();
    if (!items.some(i => i.marque === STATE.selectedBrandKey)) {
      selectDefaultForCategory();
    }
    updateFilterCounts();
    updateDetailPanels();
    renderRankingList(true);
    scheduleDraw();
  }

  function setScaleMode(mode) {
    if (STATE.scaleMode === mode) return;
    STATE.scaleMode = mode;
    STATE.targetScaleBlend = mode === "log" ? 1 : 0;
    updateScaleButtons();
    startAnimLoop();
  }

  function stepSelection(delta) {
    const items = getFilteredItems();
    if (!items.length) return;
    const cur = getSelectedIndex(items);
    const next = (cur + delta + items.length) % items.length;
    STATE.selectedBrandKey = items[next].marque;
    updateDetailPanels();
    ensureSelectedVisibleIfZoomed();
    scheduleDraw();
  }

  function setMobileView(view) {
    STATE.mobileView = view;
    const isList = view === "list";
    dom.workspace.classList.toggle("mobile-list-mode", isList);
    if (dom.viewChartBtn) {
      dom.viewChartBtn.classList.toggle("active", !isList);
      dom.viewChartBtn.setAttribute("aria-selected", String(!isList));
    }
    if (dom.viewListBtn) {
      dom.viewListBtn.classList.toggle("active", isList);
      dom.viewListBtn.setAttribute("aria-selected", String(isList));
    }

    if (!isList) {
      requestAnimationFrame(() => resizeCanvas());
    } else {
      renderRankingList(true);
    }
  }

  // =========================================================================
  // Canvas Hit Testing & Pointer / Touch Gestures
  // =========================================================================

  function hitTestAt(clientX, clientY, isTouch = false) {
    const rect = dom.canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    // 1. Check visible label pills in reverse draw order (selected on top first)
    const labelHitOrder = STATE.renderedNodes
      .filter(n => !n.labelHidden)
      .sort((a, b) => a.priority - b.priority);

    const pad = isTouch ? 8 : 4;
    for (const n of labelHitOrder) {
      if (Math.abs(x - n.lx) <= n.w * 0.5 + pad && Math.abs(y - n.ly) <= n.h * 0.5 + pad) {
        return n.idx;
      }
    }

    // 2. Check dots (generous radius so hidden-label dots are easily tappable!)
    const maxDist = isTouch ? 28 : 18;
    let bestIdx = -1;
    let bestDist = maxDist;
    for (const n of STATE.renderedNodes) {
      const d = Math.hypot(x - n.px, y - n.py);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = n.idx;
      }
    }
    return bestIdx;
  }

  function selectAt(clientX, clientY, isTouch = false) {
    const hitIdx = hitTestAt(clientX, clientY, isTouch);
    if (hitIdx < 0) return false;
    const items = getFilteredItems();
    if (!items[hitIdx]) return false;
    STATE.selectedBrandKey = items[hitIdx].marque;
    updateDetailPanels();
    scheduleDraw();
    return true;
  }

  // Mouse Interactions (Desktop)
  let mouseDown = false;
  let mouseDragged = false;
  let lastMouseX = 0;
  let lastMouseY = 0;

  dom.canvas.addEventListener("mousedown", e => {
    if (e.button !== 0) return;
    mouseDown = true;
    mouseDragged = false;
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
    STATE.animatingCamera = false;
    STATE.inertiaActive = false;
    dom.canvas.classList.add("is-dragging");
  });

  window.addEventListener("mousemove", e => {
    if (mouseDown) {
      const dx = e.clientX - lastMouseX;
      const dy = e.clientY - lastMouseY;
      if (Math.hypot(dx, dy) > 3) mouseDragged = true;

      if (STATE.zoom > 1.005) {
        const m = STATE.metrics || getChartMetrics();
        const c = clampPan(STATE.panX + dx, STATE.panY + dy, STATE.zoom, m);
        STATE.panX = c.panX;
        STATE.panY = c.panY;
        STATE.targetPanX = c.panX;
        STATE.targetPanY = c.panY;
        scheduleDraw();
      }
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
      return;
    }

    // Hover detection when cursor is over canvas
    const rect = dom.canvas.getBoundingClientRect();
    const inside =
      e.clientX >= rect.left &&
      e.clientX <= rect.right &&
      e.clientY >= rect.top &&
      e.clientY <= rect.bottom;

    if (!inside) {
      if (STATE.hoveredIdx !== -1) {
        STATE.hoveredIdx = -1;
        dom.canvas.classList.remove("is-hovering");
        scheduleDraw();
      }
      return;
    }

    const hitIdx = hitTestAt(e.clientX, e.clientY, false);
    if (hitIdx !== STATE.hoveredIdx) {
      STATE.hoveredIdx = hitIdx;
      dom.canvas.classList.toggle("is-hovering", hitIdx >= 0);
      scheduleDraw();
    }
  });

  window.addEventListener("mouseup", e => {
    if (!mouseDown) return;
    mouseDown = false;
    dom.canvas.classList.remove("is-dragging");
    if (!mouseDragged) {
      selectAt(e.clientX, e.clientY, false);
    }
  });

  // Double-click quick zoom / reset on desktop
  dom.canvas.addEventListener("dblclick", e => {
    const rect = dom.canvas.getBoundingClientRect();
    const ax = e.clientX - rect.left;
    const ay = e.clientY - rect.top;
    if (STATE.zoom >= 1.9) {
      animateCameraTo(1.0);
    } else {
      animateCameraTo(2.5, ax, ay);
    }
  });

  // Cursor-anchored smooth wheel zoom (Desktop + Trackpad pinch)
  dom.canvas.addEventListener("wheel", e => {
    e.preventDefault();
    const rect = dom.canvas.getBoundingClientRect();
    const ax = e.clientX - rect.left;
    const ay = e.clientY - rect.top;
    // Normalize delta for both trackpads and mouse wheels
    const delta = clamp(-e.deltaY, -120, 120);
    const factor = Math.exp(delta * (e.ctrlKey ? 0.008 : 0.0032));
    applyZoomAt(STATE.zoom * factor, ax, ay);
  }, { passive: false });

  // Touch Interactions (Mobile: 1-finger pan with inertia, 2-finger pinch+pan, double-tap zoom)
  let touchMode = "none"; // 'pan' | 'pinch' | 'none'
  let touchMoved = false;
  let lastTouchX = 0;
  let lastTouchY = 0;
  let lastTouchTime = 0;

  let prevPinchDist = 0;
  let prevPinchMidX = 0;
  let prevPinchMidY = 0;

  let lastTapTime = 0;
  let lastTapX = 0;
  let lastTapY = 0;

  dom.canvas.addEventListener("touchstart", e => {
    e.preventDefault();
    STATE.animatingCamera = false;
    STATE.inertiaActive = false;
    STATE.vx = 0;
    STATE.vy = 0;

    if (e.touches.length === 1) {
      touchMode = "pan";
      touchMoved = false;
      lastTouchX = e.touches[0].clientX;
      lastTouchY = e.touches[0].clientY;
      lastTouchTime = performance.now();
    } else if (e.touches.length >= 2) {
      touchMode = "pinch";
      touchMoved = true;
      const t0 = e.touches[0];
      const t1 = e.touches[1];
      prevPinchDist = Math.hypot(t0.clientX - t1.clientX, t0.clientY - t1.clientY) || 1;
      prevPinchMidX = (t0.clientX + t1.clientX) * 0.5;
      prevPinchMidY = (t0.clientY + t1.clientY) * 0.5;
    }
  }, { passive: false });

  dom.canvas.addEventListener("touchmove", e => {
    e.preventDefault();
    const m = STATE.metrics || getChartMetrics();

    if (touchMode === "pan" && e.touches.length === 1) {
      const tx = e.touches[0].clientX;
      const ty = e.touches[0].clientY;
      const dx = tx - lastTouchX;
      const dy = ty - lastTouchY;
      const now = performance.now();
      const dt = Math.max(8, now - lastTouchTime);

      if (Math.hypot(dx, dy) > 4) touchMoved = true;

      if (STATE.zoom > 1.005) {
        const c = clampPan(STATE.panX + dx, STATE.panY + dy, STATE.zoom, m);
        STATE.panX = c.panX;
        STATE.panY = c.panY;
        STATE.targetPanX = c.panX;
        STATE.targetPanY = c.panY;
        // Exponentially smoothed velocity (px per 16ms frame)
        STATE.vx = STATE.vx * 0.4 + (dx / dt) * 16 * 0.6;
        STATE.vy = STATE.vy * 0.4 + (dy / dt) * 16 * 0.6;
        scheduleDraw();
      }

      lastTouchX = tx;
      lastTouchY = ty;
      lastTouchTime = now;
    } else if (e.touches.length >= 2) {
      const t0 = e.touches[0];
      const t1 = e.touches[1];
      const dist = Math.hypot(t0.clientX - t1.clientX, t0.clientY - t1.clientY) || 1;
      const midX = (t0.clientX + t1.clientX) * 0.5;
      const midY = (t0.clientY + t1.clientY) * 0.5;

      if (touchMode !== "pinch") {
        touchMode = "pinch";
        prevPinchDist = dist;
        prevPinchMidX = midX;
        prevPinchMidY = midY;
        return;
      }

      // Pan by midpoint drift first
      const panDx = midX - prevPinchMidX;
      const panDy = midY - prevPinchMidY;
      STATE.panX += panDx;
      STATE.panY += panDy;

      // Then zoom anchored right at the current midpoint
      const rect = dom.canvas.getBoundingClientRect();
      const scaleRatio = dist / prevPinchDist;
      applyZoomAt(STATE.zoom * scaleRatio, midX - rect.left, midY - rect.top);

      prevPinchDist = dist;
      prevPinchMidX = midX;
      prevPinchMidY = midY;
    }
  }, { passive: false });

  dom.canvas.addEventListener("touchend", e => {
    if (touchMode === "pan" && !touchMoved && e.changedTouches.length === 1) {
      const t = e.changedTouches[0];
      const now = performance.now();
      const isDoubleTap =
        now - lastTapTime < 300 &&
        Math.hypot(t.clientX - lastTapX, t.clientY - lastTapY) < 32;

      if (isDoubleTap) {
        lastTapTime = 0;
        const rect = dom.canvas.getBoundingClientRect();
        if (STATE.zoom >= 1.85) {
          animateCameraTo(1.0);
        } else {
          animateCameraTo(2.4, t.clientX - rect.left, t.clientY - rect.top);
        }
      } else {
        lastTapTime = now;
        lastTapX = t.clientX;
        lastTapY = t.clientY;
        selectAt(t.clientX, t.clientY, true);
      }
    } else if (touchMode === "pan" && touchMoved && STATE.zoom > 1.01) {
      if (Math.hypot(STATE.vx, STATE.vy) > 1.2) {
        STATE.inertiaActive = true;
        startAnimLoop();
      }
    }

    if (e.touches.length === 1) {
      // Smoothly transition from 2-finger pinch back to 1-finger pan without jumping
      touchMode = "pan";
      touchMoved = true;
      lastTouchX = e.touches[0].clientX;
      lastTouchY = e.touches[0].clientY;
      lastTouchTime = performance.now();
    } else if (e.touches.length === 0) {
      touchMode = "none";
    }
  });

  // =========================================================================
  // Swipeable Mobile Brand Drawer (Swipe Left/Right to cycle brands)
  // =========================================================================

  let drawerSwipeStartX = 0;
  let drawerSwipeStartY = 0;
  let drawerSwiping = false;

  dom.mobileDrawer.addEventListener("touchstart", e => {
    if (e.touches.length !== 1) return;
    drawerSwipeStartX = e.touches[0].clientX;
    drawerSwipeStartY = e.touches[0].clientY;
    drawerSwiping = true;
  }, { passive: true });

  dom.mobileDrawer.addEventListener("touchend", e => {
    if (!drawerSwiping || !e.changedTouches.length) return;
    drawerSwiping = false;
    const dx = e.changedTouches[0].clientX - drawerSwipeStartX;
    const dy = e.changedTouches[0].clientY - drawerSwipeStartY;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      stepSelection(dx < 0 ? 1 : -1);
    }
  }, { passive: true });

  dom.mobDesc.addEventListener("click", () => {
    dom.mobileDrawer.classList.toggle("expanded");
  });

  // =========================================================================
  // Global Search Modal (All 17 Categories & 263 Brands)
  // =========================================================================

  let searchActiveIndex = 0;
  let currentSearchMatches = [];

  function openSearch() {
    closeCatMenu();
    dom.searchModal.classList.add("open");
    dom.searchModal.setAttribute("aria-hidden", "false");
    dom.searchInput.value = "";
    searchActiveIndex = 0;
    renderSearchResults("");
    requestAnimationFrame(() => dom.searchInput.focus());
  }

  function closeSearch() {
    dom.searchModal.classList.remove("open");
    dom.searchModal.setAttribute("aria-hidden", "true");
    dom.searchInput.blur();
  }

  function renderSearchResults(query) {
    const q = normalizeStr(query.trim());
    const tokens = q ? q.split(/\s+/).filter(Boolean) : [];

    const matchedCats = tokens.length
      ? ALL_CATS_INDEX.filter(c => tokens.every(t => c.searchBlob.includes(t)))
      : [];

    let matches;
    if (!tokens.length) {
      // Show curated optimal highlights across different categories when empty
      const seenCats = new Set();
      matches = [];
      for (const entry of ALL_BRANDS_INDEX) {
        if (entry.item.statut === "optimal" && !seenCats.has(entry.catKey)) {
          seenCats.add(entry.catKey);
          matches.push(entry);
        }
      }
    } else {
      matches = ALL_BRANDS_INDEX.filter(entry =>
        tokens.every(t => entry.searchBlob.includes(t))
      ).sort((a, b) => {
        const aName = normalizeStr(a.item.marque + " " + (a.item.aliases || ""));
        const bName = normalizeStr(b.item.marque + " " + (b.item.aliases || ""));
        const aStarts = aName.startsWith(tokens[0]) ? 0 : 1;
        const bStarts = bName.startsWith(tokens[0]) ? 0 : 1;
        if (aStarts !== bStarts) return aStarts - bStarts;
        return b.item.qualite - a.item.qualite;
      }).slice(0, 35);
    }

    currentSearchMatches = matches;
    searchActiveIndex = Math.min(searchActiveIndex, Math.max(0, matches.length - 1));
    dom.searchResults.innerHTML = "";

    if (matchedCats.length) {
      const lbl = document.createElement("div");
      lbl.className = "search-section-label";
      lbl.textContent = "Catégories";
      dom.searchResults.appendChild(lbl);

      const pillsWrap = document.createElement("div");
      pillsWrap.className = "search-cat-pills";
      matchedCats.forEach(c => {
        const pill = document.createElement("button");
        pill.type = "button";
        pill.className = "search-cat-pill";
        pill.innerHTML = `<span>${escapeHtml(c.label)}</span><span class="tab-count">${c.count}</span>`;
        pill.addEventListener("click", () => {
          closeSearch();
          setMobileView("chart");
          switchCategory(c.catKey);
        });
        pillsWrap.appendChild(pill);
      });
      dom.searchResults.appendChild(pillsWrap);
    }

    if (!matches.length && !matchedCats.length) {
      dom.searchResults.innerHTML = `<div class="search-empty">Aucune marque, catégorie ou matière trouvée pour « ${escapeHtml(query)} ».</div>`;
      return;
    }

    if (matches.length) {
      const lbl = document.createElement("div");
      lbl.className = "search-section-label";
      lbl.textContent = tokens.length ? `Marques (${matches.length})` : "Sélection Frontière Optimale";
      dom.searchResults.appendChild(lbl);
    }

    matches.forEach((entry, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "search-result-item" + (i === searchActiveIndex ? " active-result" : "");
      btn.innerHTML = `
        <div class="search-res-left">
          <div class="search-res-top">
            <span class="status-dot ${entry.item.statut}" aria-hidden="true"></span>
            <span class="search-res-brand">${escapeHtml(entry.item.marque)}</span>
            <span class="search-res-cat">${escapeHtml(entry.catLabel)}</span>
          </div>
          <div class="search-res-origin">${escapeHtml(entry.item.origin)}</div>
        </div>
        <div class="rank-right">
          <span class="rank-price">${formatEuro(entry.item.prix, entry.catKey)}</span>
          <span class="rank-score ${entry.item.statut}">${entry.item.qualite}/10</span>
        </div>
      `;
      btn.addEventListener("click", () => pickSearchMatch(entry));
      dom.searchResults.appendChild(btn);
    });
  }

  function pickSearchMatch(entry) {
    closeSearch();
    setMobileView("chart");
    switchCategory(entry.catKey, entry.item.marque);
  }

  if (dom.openSearchBtn) dom.openSearchBtn.addEventListener("click", openSearch);
  if (dom.closeSearchBtn) dom.closeSearchBtn.addEventListener("click", closeSearch);
  if (dom.searchModal) {
    dom.searchModal.addEventListener("click", e => {
      if (e.target === dom.searchModal) closeSearch();
    });
  }

  // Grouped Category Directory Modal & Desktop Scroll Arrows
  if (dom.openCatMenuBtn) {
    dom.openCatMenuBtn.addEventListener("click", () => {
      if (dom.catMenuModal.classList.contains("open")) closeCatMenu();
      else openCatMenu();
    });
  }
  if (dom.closeCatMenuBtn) dom.closeCatMenuBtn.addEventListener("click", closeCatMenu);
  if (dom.catMenuModal) {
    dom.catMenuModal.addEventListener("click", e => {
      if (e.target === dom.catMenuModal) closeCatMenu();
    });
  }
  if (dom.tabsLeftBtn) {
    dom.tabsLeftBtn.addEventListener("click", () => {
      dom.categoryTabs.scrollBy({ left: -260, behavior: "smooth" });
    });
  }
  if (dom.tabsRightBtn) {
    dom.tabsRightBtn.addEventListener("click", () => {
      dom.categoryTabs.scrollBy({ left: 260, behavior: "smooth" });
    });
  }

  dom.searchInput.addEventListener("input", e => {
    searchActiveIndex = 0;
    renderSearchResults(e.target.value);
  });

  dom.searchInput.addEventListener("keydown", e => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (currentSearchMatches.length) {
        searchActiveIndex = (searchActiveIndex + 1) % currentSearchMatches.length;
        renderSearchResults(dom.searchInput.value);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (currentSearchMatches.length) {
        searchActiveIndex = (searchActiveIndex - 1 + currentSearchMatches.length) % currentSearchMatches.length;
        renderSearchResults(dom.searchInput.value);
      }
    } else if (e.key === "Enter" && currentSearchMatches[searchActiveIndex]) {
      e.preventDefault();
      pickSearchMatch(currentSearchMatches[searchActiveIndex]);
    } else if (e.key === "Escape") {
      closeSearch();
    }
  });

  // =========================================================================
  // Control Event Bindings & Keyboard Shortcuts
  // =========================================================================

  document.querySelectorAll(".filter-chip").forEach(btn => {
    btn.addEventListener("click", () => setFilter(btn.dataset.filter));
  });

  document.querySelectorAll(".sort-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      STATE.sort = btn.dataset.sort;
      document.querySelectorAll(".sort-btn").forEach(b => b.classList.toggle("active", b === btn));
      renderRankingList(false);
    });
  });

  dom.scaleLinearBtn.addEventListener("click", () => setScaleMode("linear"));
  dom.scaleLogBtn.addEventListener("click", () => setScaleMode("log"));

  if (dom.viewChartBtn) dom.viewChartBtn.addEventListener("click", () => setMobileView("chart"));
  if (dom.viewListBtn) dom.viewListBtn.addEventListener("click", () => setMobileView("list"));

  dom.zoomInBtn.addEventListener("click", () => animateCameraTo(STATE.targetZoom * 1.45));
  dom.zoomOutBtn.addEventListener("click", () => animateCameraTo(STATE.targetZoom / 1.45));
  dom.zoomLevelBtn.addEventListener("click", () => animateCameraTo(1.0));
  dom.resetBtn.addEventListener("click", () => animateCameraTo(1.0));

  dom.mobPrevBtn.addEventListener("click", () => stepSelection(-1));
  dom.mobNextBtn.addEventListener("click", () => stepSelection(1));
  dom.deskPrevBtn.addEventListener("click", () => stepSelection(-1));
  dom.deskNextBtn.addEventListener("click", () => stepSelection(1));

  dom.mobFocusBtn.addEventListener("click", () => focusSelectedBrand(false));
  dom.deskFocusBtn.addEventListener("click", () => focusSelectedBrand(false));

  dom.declutterPill.addEventListener("click", () => {
    if (STATE.scaleMode === "linear" && STATE.zoom < 1.3) {
      setScaleMode("log");
    } else if (STATE.hiddenCenter) {
      animateCameraTo(Math.min(MAX_ZOOM, STATE.zoom * 1.75), STATE.hiddenCenter.x, STATE.hiddenCenter.y);
    } else {
      animateCameraTo(Math.min(MAX_ZOOM, STATE.zoom * 1.6));
    }
  });

  dom.categoryTabs.addEventListener("scroll", updateTabsFade, { passive: true });

  window.addEventListener("keydown", e => {
    const isSearchOpen = dom.searchModal.classList.contains("open");
    const isCatOpen = dom.catMenuModal && dom.catMenuModal.classList.contains("open");

    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (isSearchOpen) closeSearch();
      else openSearch();
      return;
    }

    if (isSearchOpen) {
      if (e.key === "Escape") closeSearch();
      return;
    }

    if (isCatOpen) {
      if (e.key === "Escape") closeCatMenu();
      return;
    }

    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;

    if (e.key === "/") {
      e.preventDefault();
      openSearch();
    } else if (e.key.toLowerCase() === "g") {
      e.preventDefault();
      openCatMenu();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      stepSelection(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepSelection(-1);
    } else if (e.key === "+" || e.key === "=") {
      animateCameraTo(STATE.targetZoom * 1.35);
    } else if (e.key === "-" || e.key === "_") {
      animateCameraTo(STATE.targetZoom / 1.35);
    } else if (e.key === "0") {
      animateCameraTo(1.0);
    } else if (e.key.toLowerCase() === "l") {
      setScaleMode(STATE.scaleMode === "linear" ? "log" : "linear");
    }
  });

  // ResizeObserver for seamless mobile/desktop & orientation transitions
  const resizeObserver = new ResizeObserver(() => {
    resizeCanvas();
    updateTabsFade();
  });
  resizeObserver.observe(dom.chartStage);

  window.addEventListener("hashchange", () => {
    const hashCat = location.hash.replace(/^#/, "");
    if (DATA[hashCat] && hashCat !== STATE.cat) {
      switchCategory(hashCat, null, false);
    }
  });

  // Redraw crisp text once web fonts finish loading
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => scheduleDraw());
  }

  // =========================================================================
  // Initialize
  // =========================================================================

  const initialHash = location.hash.replace(/^#/, "");
  const initialCat = DATA[initialHash] ? initialHash : "cachemire";
  switchCategory(initialCat, null, false);
  resizeCanvas();
})();
