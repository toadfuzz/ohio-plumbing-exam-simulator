// ============================================================================
// Ohio Contractor Plumbing Exam Simulator — 30° Isometric SVG Engine
// Self-contained, offline, dark/light theme-aware vector diagram renderer.
// API: window.PlumbingIsometrics = { render(diagramSpec, opts), templates }
// ============================================================================

(function (global) {
  "use strict";

  const COS30 = 0.8660254;
  const SIN30 = 0.5;
  let clipSeq = 0;

  function esc(val) {
    if (val === null || val === undefined) return "";
    return String(val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function num(val, fallback) {
    const n = Number(val);
    return Number.isFinite(n) ? n : fallback;
  }

  function fmt(n) {
    if (!Number.isFinite(n)) return "0";
    return Number(n.toFixed(1)).toString();
  }

  function getPalette(opts) {
    const isLight = opts && opts.theme === "light";
    return {
      drain: `var(--iso-drain, ${isLight ? "#0284c7" : "#38bdf8"})`,
      vent: `var(--iso-vent, ${isLight ? "#7c3aed" : "#a78bfa"})`,
      water: `var(--iso-water, ${isLight ? "#15803d" : "#22c55e"})`,
      hot: `var(--iso-hot, ${isLight ? "#ea580c" : "#fb923c"})`,
      storm: `var(--iso-storm, ${isLight ? "#0d9488" : "#2dd4bf"})`,
      danger: `var(--iso-danger, ${isLight ? "#dc2626" : "#f87171"})`,
      warn: `var(--iso-warn, ${isLight ? "#d97706" : "#fbbf24"})`,
      text: `var(--iso-text, ${isLight ? "#0f172a" : "#e6edf3"})`,
      muted: `var(--iso-muted, ${isLight ? "#475569" : "#8b949e"})`,
      bg: `var(--iso-bg, ${isLight ? "#f8fafc" : "#161b22"})`,
      panel: `var(--iso-panel, ${isLight ? "#ffffff" : "#0d1117"})`,
      grid: `var(--iso-grid, ${isLight ? "#e2e8f0" : "#21262d"})`,
      slab: `var(--iso-slab, ${isLight ? "#e2e8f0" : "#1f2630"})`,
      slabStroke: `var(--iso-slab-stroke, ${isLight ? "#94a3b8" : "#30363d"})`,
    };
  }

  // True 30-degree isometric projection:
  // +x goes down-right (30°), +y goes down-left (150°), +z goes straight up.
  function makeProj(originX, originY, scale) {
    const ox = num(originX, 360);
    const oy = num(originY, 220);
    const s = num(scale, 1);
    return function p(x, y, z) {
      const ix = num(x, 0);
      const iy = num(y, 0);
      const iz = num(z, 0);
      return {
        x: ox + (ix - iy) * COS30 * s,
        y: oy + (ix + iy) * SIN30 * s - iz * s,
      };
    };
  }

  function ptStr(pt) {
    return `${fmt(pt.x)},${fmt(pt.y)}`;
  }

  function poly(points, attrs) {
    const pts = points.map(ptStr).join(" ");
    return `<polygon points="${pts}" ${attrs || ""} />`;
  }

  function linePts(a, b, attrs) {
    return `<line x1="${fmt(a.x)}" y1="${fmt(a.y)}" x2="${fmt(b.x)}" y2="${fmt(b.y)}" ${attrs || ""} />`;
  }

  function pathD(d, attrs) {
    return `<path d="${d}" ${attrs || ""} />`;
  }

  function pipeRun(points, color, width, dashed) {
    if (!points || points.length < 2) return "";
    const w = num(width, 5);
    const d = points
      .map((pt, idx) => `${idx === 0 ? "M" : "L"}${fmt(pt.x)},${fmt(pt.y)}`)
      .join(" ");
    const dashAttr = dashed ? ' stroke-dasharray="7 5"' : "";
    // Subtle dark casing behind pipe for 3D depth separation
    return (
      `<path d="${d}" fill="none" stroke="rgba(0,0,0,0.35)" stroke-width="${w + 3}" stroke-linecap="round" stroke-linejoin="round" />` +
      `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dashAttr} />`
    );
  }

  function jointDot(pt, color, r) {
    const rad = num(r, 4.2);
    return `<circle cx="${fmt(pt.x)}" cy="${fmt(pt.y)}" r="${rad}" fill="${color}" stroke="var(--iso-bg, #0d1117)" stroke-width="1.4" />`;
  }

  function flowArrow(a, b, color) {
    const mx = (a.x + b.x) / 2;
    const my = (a.y + b.y) / 2;
    const ang = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
    return `<polygon points="-6,-4 6,0 -6,4" fill="${color}" transform="translate(${fmt(mx)},${fmt(my)}) rotate(${fmt(ang)})" />`;
  }

  function labelBox(x, y, text, color, bg, opts) {
    const o = opts || {};
    const str = String(text || "");
    const fontSize = num(o.fontSize, 11.5);
    const padX = num(o.padX, 8);
    const height = num(o.height, 22);
    const approxW = Math.max(num(o.minWidth, 34), str.length * (fontSize * 0.58) + padX * 2);
    const anchor = o.anchor || "middle";
    let rx = x - approxW / 2;
    if (anchor === "start") rx = x;
    else if (anchor === "end") rx = x - approxW;
    // Clamp safely inside 720x420 viewBox
    rx = Math.max(8, Math.min(712 - approxW, rx));
    const ry = Math.max(8, Math.min(412 - height, y - height / 2));
    const stroke = o.stroke || color;
    const dash = o.dashed ? ' stroke-dasharray="4 3"' : "";
    const fill = o.fill || bg;
    const textX = rx + approxW / 2;
    const textY = ry + height / 2 + fontSize * 0.35;
    return (
      `<g>` +
      `<rect x="${fmt(rx)}" y="${fmt(ry)}" width="${fmt(approxW)}" height="${fmt(height)}" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="${o.strokeWidth || 1.4}"${dash} />` +
      `<text x="${fmt(textX)}" y="${fmt(textY)}" text-anchor="middle" fill="${o.textColor || color}" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="${fontSize}" font-weight="${o.bold === false ? 500 : 700}">${esc(str)}</text>` +
      `</g>`
    );
  }

  function leaderLabel(targetPt, boxX, boxY, text, color, pal, opts) {
    const line = `<line x1="${fmt(targetPt.x)}" y1="${fmt(targetPt.y)}" x2="${fmt(boxX)}" y2="${fmt(boxY)}" stroke="${color}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.85" />`;
    return line + labelBox(boxX, boxY, text, color, pal.panel, opts);
  }

  function drawIsoGrid(pal, clipId) {
    let out = `<rect x="0" y="0" width="720" height="420" rx="10" fill="${pal.bg}" />`;
    // Subtle 30-degree isometric background grid lines
    const step = 48;
    let lines = "";
    for (let i = -8; i <= 16; i++) {
      const x0 = i * step;
      lines += `<line x1="${x0}" y1="420" x2="${x0 + 720 * COS30}" y2="${420 - 720 * SIN30}" stroke="${pal.grid}" stroke-width="0.7" opacity="0.55" />`;
      lines += `<line x1="${x0}" y1="0" x2="${x0 + 720 * COS30}" y2="${720 * SIN30}" stroke="${pal.grid}" stroke-width="0.7" opacity="0.55" />`;
    }
    out += `<g clip-path="url(#${clipId})">${lines}</g>`;
    return out;
  }

  function drawFixtureIcon(pt, type, pal, strokeColor) {
    const x = pt.x;
    const y = pt.y;
    const c = strokeColor || pal.text;
    const f = pal.panel;
    switch (type) {
      case "wc": // 3D-ish isometric toilet
        return (
          `<g transform="translate(${fmt(x)},${fmt(y)})">` +
          `<rect x="-12" y="-32" width="16" height="18" rx="2" fill="${f}" stroke="${c}" stroke-width="1.6" />` +
          `<ellipse cx="2" cy="-8" rx="13" ry="8" fill="${f}" stroke="${c}" stroke-width="1.6" />` +
          `<ellipse cx="2" cy="-9" rx="7" ry="4" fill="none" stroke="${pal.muted}" stroke-width="1.1" />` +
          `</g>`
        );
      case "urinal":
        return (
          `<g transform="translate(${fmt(x)},${fmt(y)})">` +
          `<path d="M-9,-30 L9,-30 L10,-12 C10,-4 -10,-4 -10,-12 Z" fill="${f}" stroke="${c}" stroke-width="1.6" />` +
          `<line x1="0" y1="-35" x2="0" y2="-30" stroke="${c}" stroke-width="2" />` +
          `</g>`
        );
      case "lav":
      case "sink": {
        const w = type === "sink" ? 18 : 13;
        return (
          `<g transform="translate(${fmt(x)},${fmt(y)})">` +
          `<polygon points="${-w},-16 0,-23 ${w},-16 0,-9" fill="${f}" stroke="${c}" stroke-width="1.6" />` +
          `<path d="M${-w},-16 L${-w},-8 L0,-1 L${w},-8 L${w},-16" fill="${f}" stroke="${c}" stroke-width="1.4" />` +
          `<path d="M-2,-20 L-2,-28 L3,-28" fill="none" stroke="${c}" stroke-width="1.5" />` +
          `</g>`
        );
      }
      case "tub":
        return (
          `<g transform="translate(${fmt(x)},${fmt(y)})">` +
          `<polygon points="-24,-14 0,-24 24,-14 0,-4" fill="${f}" stroke="${c}" stroke-width="1.6" />` +
          `<path d="M-24,-14 L-24,-4 L0,6 L24,-4 L24,-14" fill="${f}" stroke="${c}" stroke-width="1.5" />` +
          `</g>`
        );
      case "shower":
        return (
          `<g transform="translate(${fmt(x)},${fmt(y)})">` +
          `<polygon points="-16,-12 0,-20 16,-12 0,-4" fill="${f}" stroke="${c}" stroke-width="1.6" />` +
          `<circle cx="0" cy="-12" r="3" fill="${c}" />` +
          `<path d="M-12,-14 L-12,-36 L-3,-36" fill="none" stroke="${pal.muted}" stroke-width="1.5" />` +
          `</g>`
        );
      case "fd":
        return (
          `<g transform="translate(${fmt(x)},${fmt(y)})">` +
          `<ellipse cx="0" cy="-4" rx="13" ry="7" fill="${f}" stroke="${c}" stroke-width="1.6" />` +
          `<line x1="-8" y1="-4" x2="8" y2="-4" stroke="${pal.muted}" stroke-width="1.2" />` +
          `<line x1="-4" y1="-8" x2="-4" y2="0" stroke="${pal.muted}" stroke-width="1.2" />` +
          `<line x1="4" y1="-8" x2="4" y2="0" stroke="${pal.muted}" stroke-width="1.2" />` +
          `</g>`
        );
      case "washer":
        return (
          `<g transform="translate(${fmt(x)},${fmt(y)})">` +
          `<rect x="-13" y="-30" width="26" height="26" rx="2" fill="${f}" stroke="${c}" stroke-width="1.6" />` +
          `<circle cx="0" cy="-16" r="7" fill="none" stroke="${pal.muted}" stroke-width="1.4" />` +
          `</g>`
        );
      default:
        return `<circle cx="${fmt(x)}" cy="${fmt(y - 8)}" r="8" fill="${f}" stroke="${c}" stroke-width="1.6" />`;
    }
  }

  function renderHeaderAndFooter(title, subtitle, legendItems, pal, revealSolution, solutionLabels, isViolation) {
    let out = "";
    // Top title bar
    out += `<rect x="12" y="10" width="696" height="42" rx="7" fill="${pal.panel}" stroke="${pal.slabStroke}" stroke-width="1" opacity="0.95" />`;

    // Legend pills in top-right (measure first so title/subtitle never collide)
    let lx = 696;
    let legendSvg = "";
    if (legendItems && legendItems.length) {
      for (let i = legendItems.length - 1; i >= 0; i--) {
        const item = legendItems[i];
        const tw = item.label.length * 5.9 + 20;
        lx -= tw + 5;
        legendSvg += `<rect x="${fmt(lx)}" y="19" width="${fmt(tw)}" height="22" rx="11" fill="${pal.bg}" stroke="${pal.slabStroke}" stroke-width="1" />`;
        legendSvg += `<circle cx="${fmt(lx + 10)}" cy="30" r="4" fill="${item.color}" />`;
        legendSvg += `<text x="${fmt(lx + 18)}" y="33.5" fill="${pal.text}" font-family="system-ui, sans-serif" font-size="9.8" font-weight="600">${esc(item.label)}</text>`;
      }
    }

    const titleStr = String(title || "Isometric Plumbing Diagram");
    const subStr = String(subtitle || "");
    const maxHeaderW = Math.max(180, lx - 34);
    const titleFont = Math.min(13.5, Math.max(9.5, maxHeaderW / Math.max(1, titleStr.length * 0.56)));
    const subFont = Math.min(10.8, Math.max(8.8, maxHeaderW / Math.max(1, subStr.length * 0.54)));

    out += `<text x="24" y="29" fill="${pal.text}" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="${fmt(titleFont)}" font-weight="700">${esc(titleStr)}</text>`;
    if (subStr) {
      out += `<text x="24" y="45" fill="${pal.muted}" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="${fmt(subFont)}" font-weight="500">${esc(subStr)}</text>`;
    }
    out += legendSvg;

    // Bottom solution strip when revealSolution is true
    if (revealSolution && Array.isArray(solutionLabels) && solutionLabels.length > 0) {
      const joined = solutionLabels
        .map((s) => (typeof s === "string" ? s : s.text))
        .filter(Boolean)
        .join("   |   ");
      const solColor = isViolation ? pal.danger : pal.water;
      const solPrefix = isViolation ? "VIOLATION" : "SOLUTION";
      out += `<rect x="12" y="378" width="696" height="32" rx="6" fill="${pal.panel}" stroke="${solColor}" stroke-width="1.5" />`;
      out += `<text x="24" y="398" fill="${solColor}" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="11.2" font-weight="700">${solPrefix}: ${esc(joined)}</text>`;
    } else if (!revealSolution) {
      out += `<text x="24" y="404" fill="${pal.muted}" font-family="system-ui, sans-serif" font-size="10.5" font-style="italic">30° Isometric Diagram — Dashed "?" markers indicate exam target values</text>`;
    }
    return out;
  }

  // --------------------------------------------------------------------------
  // TEMPLATE 1: horizontal-branch
  // --------------------------------------------------------------------------
  function tplHorizontalBranch(params, pal, reveal) {
    const p = makeProj(140, 215, 1);
    const fixtures = Array.isArray(params.fixtures) ? params.fixtures : [];
    const n = Math.max(1, fixtures.length);
    const span = Math.min(340, Math.max(200, n * 80));
    let svg = "";

    // Floor reference plane
    svg += poly(
      [p(-30, -40, 0), p(span + 60, -40, 0), p(span + 60, 120, 0), p(-30, 120, 0)],
      `fill="${pal.slab}" stroke="${pal.slabStroke}" stroke-width="1" opacity="0.45"`
    );

    // Main horizontal branch running along +X at z=0, y=55
    const bStart = p(0, 55, 0);
    const bEnd = p(span + 45, 55, 0);
    const stackTop = p(span + 45, 55, 105);
    const stackBot = p(span + 45, 55, -75);

    svg += pipeRun([stackBot, bEnd], pal.drain, 7);
    svg += pipeRun([bEnd, stackTop], pal.vent, 5);
    svg += pipeRun([bStart, bEnd], pal.drain, 6.5);
    svg += flowArrow(bStart, bEnd, pal.text);

    // Plot each fixture group evenly along the horizontal branch
    fixtures.forEach((fx, idx) => {
      const xPos = 30 + ((span - 30) * idx) / Math.max(1, n - 1 || 1);
      const branchPt = p(xPos, 55, 0);
      const fixPt = p(xPos, -5, 18);
      const trapPt = p(xPos, 18, 0);

      svg += pipeRun([fixPt, p(xPos, -5, 0), trapPt, branchPt], pal.drain, 4);
      svg += jointDot(branchPt, pal.drain, 4.2);
      svg += drawFixtureIcon(fixPt, fx.type || "lav", pal);

      // Dry vent line up if requested
      if (fx.vent !== false) {
        const vTop = p(xPos, 18, 78);
        svg += pipeRun([trapPt, vTop], pal.vent, 3);
        svg += jointDot(trapPt, pal.vent, 3.2);
      }

      // Fixture callout badge staggered across 3 vertical tiers to prevent collisions
      const countPrefix = fx.count && fx.count > 1 ? `${fx.count}× ` : "";
      const dfuText = reveal && fx.dfu !== undefined ? ` (${fx.dfu} DFU)` : "";
      const rateText = fx.note ? ` [${fx.note}]` : "";
      const lbl = `${countPrefix}${fx.label || "Fixture"}${rateText}${dfuText}`;
      const tiers = [76, 108, 140];
      const bx = fixPt.x;
      const by = tiers[idx % 3];
      svg += leaderLabel(fixPt, bx, by, lbl, pal.drain, pal, { fontSize: 10.5 });
    });

    // Branch size / slope / DFU target badge
    const isViolation = Boolean(params.violation);
    const slopeStr = params.slope ? `Slope: ${params.slope}` : "Branch Drain";
    const targetText = reveal
      ? params.solvedLabel || "Verified"
      : params.targetLabel || "Size / Total DFU: ?";
    const targetColor = reveal ? (isViolation ? pal.danger : pal.water) : pal.warn;
    svg += labelBox(220, 326, slopeStr, pal.muted, pal.panel, { fontSize: 11 });
    svg += leaderLabel(
      p(span * 0.55, 55, 0),
      460,
      332,
      targetText,
      targetColor,
      pal,
      { dashed: !reveal, fontSize: 12 }
    );
    svg += labelBox(stackTop.x + 15, stackTop.y - 12, "Vent / Stack", pal.vent, pal.panel, {
      fontSize: 10.5,
    });

    return {
      body: svg,
      isViolation,
      legend: [
        { label: "Drain", color: pal.drain },
        { label: "Vent", color: pal.vent },
      ],
    };
  }

  // --------------------------------------------------------------------------
  // TEMPLATE 2: building-drain
  // --------------------------------------------------------------------------
  function tplBuildingDrain(params, pal, reveal) {
    const p = makeProj(110, 235, 1);
    const isViolation = Boolean(params.violation || params.jointInsideWall);
    const badgeColor = reveal ? (isViolation ? pal.danger : pal.water) : pal.warn;
    let svg = "";

    // Basement slab + exterior grade
    svg += poly(
      [p(0, -60, 0), p(255, -60, 0), p(255, 95, 0), p(0, 95, 0)],
      `fill="${pal.slab}" stroke="${pal.slabStroke}" stroke-width="1" opacity="0.55"`
    );
    // Exterior foundation wall cut
    svg += poly(
      [p(245, -60, 0), p(262, -60, 0), p(262, 95, 0), p(245, 95, 0)],
      `fill="${pal.warn}" stroke="${pal.slabStroke}" stroke-width="1" opacity="0.22"`
    );
    svg += poly(
      [p(245, -60, 0), p(245, 95, 0), p(245, 95, 85), p(245, -60, 85)],
      `fill="${pal.slab}" stroke="${pal.slabStroke}" stroke-width="1.2" opacity="0.45"`
    );

    // Building drain -> wall penetration -> building sewer
    const stackBase = p(45, 25, 0);
    const stackTop = p(45, 25, 95);
    const jctPt = p(225, 25, 0);
    const wallPt = p(253, 25, 0);
    const sewerEnd = p(420, 25, 0);

    // Optional upstream branch
    const brStart = p(80, -45, 0);
    const brJoin = p(130, 25, 0);
    svg += pipeRun([brStart, p(105, 25, 0), brJoin], pal.drain, 5);
    svg += jointDot(brJoin, pal.drain, 4);

    // Main stack + building drain + sewer
    svg += pipeRun([stackTop, stackBase, wallPt], pal.drain, 7.5);
    svg += pipeRun([wallPt, sewerEnd], pal.drain, 7.5, false);
    svg += flowArrow(stackBase, jctPt, pal.text);
    svg += flowArrow(wallPt, sewerEnd, pal.text);

    // Foundation wall sleeve indicator if specified
    if (params.showSleeve) {
      const sleeveColor = isViolation && reveal ? pal.danger : pal.warn;
      svg += `<rect x="${fmt(wallPt.x - 16)}" y="${fmt(wallPt.y - 10)}" width="32" height="20" rx="3" fill="none" stroke="${sleeveColor}" stroke-width="2" stroke-dasharray="4 2" />`;
      if (params.jointInsideWall) {
        svg += jointDot(wallPt, sleeveColor, 5.5);
      }
      svg += leaderLabel(
        wallPt,
        515,
        80,
        reveal ? params.sleeveSolved || "2 Sizes Larger / No Joints" : params.sleeveLabel || "Foundation Penetration: ?",
        sleeveColor,
        pal,
        { dashed: !reveal }
      );
    }

    // Optional sump/ejector pump feeding building drain (Ohio 709.3 / 712.2)
    if (params.showSump) {
      const sumpPt = p(135, 75, -18);
      const sumpJoin = p(165, 25, 0);
      const sumpColor = reveal && isViolation ? pal.danger : pal.storm;
      svg += `<rect x="${fmt(sumpPt.x - 16)}" y="${fmt(sumpPt.y - 12)}" width="32" height="28" rx="4" fill="${pal.panel}" stroke="${sumpColor}" stroke-width="1.6" />`;
      svg += pipeRun([sumpPt, p(135, 75, 25), p(165, 25, 25), sumpJoin], sumpColor, 4);
      svg += jointDot(sumpJoin, sumpColor, 4);
      svg += leaderLabel(
        sumpPt,
        188,
        360,
        params.sumpLabel || "Sump Pump Discharge",
        sumpColor,
        pal,
        { fontSize: 10, anchor: "start" }
      );
    }

    // Cleanout marker at junction or target
    if (params.showCleanout !== false) {
      const coPt = p(225, 25, 22);
      svg += pipeRun([jctPt, coPt], pal.drain, 4);
      svg += `<rect x="${fmt(coPt.x - 5)}" y="${fmt(coPt.y - 5)}" width="10" height="8" rx="2" fill="${pal.warn}" stroke="${pal.panel}" stroke-width="1" />`;
      if (params.cleanoutTarget) {
        svg += leaderLabel(
          coPt,
          475,
          126,
          reveal ? params.solvedLabel || "Cleanout at Drain/Sewer Junction" : "Required Cleanout Location: ?",
          badgeColor,
          pal,
          { dashed: !reveal }
        );
      } else {
        svg += leaderLabel(coPt, 415, 134, "Junction Cleanout", pal.muted, pal, { fontSize: 10.5 });
      }
    }

    // Info tags
    const loadStr = params.loadLabel || "Building Load";
    const slopeStr = params.slope ? `Slope: ${params.slope}` : "";
    svg += leaderLabel(stackBase, 160, 80, loadStr, pal.drain, pal, { fontSize: 11 });
    if (slopeStr) {
      svg += labelBox(125, 294, slopeStr, pal.muted, pal.panel, { fontSize: 11 });
    }
    if (!params.cleanoutTarget && !params.showSleeve) {
      const tTxt = reveal ? params.solvedLabel || "Verified" : params.targetLabel || "Min Pipe Size: ?";
      const tFont = tTxt.length > 42 ? 10.5 : 11.5;
      svg += leaderLabel(
        p(320, 25, 0),
        params.showSump ? 555 : 515,
        params.showSump ? 324 : 336,
        tTxt,
        badgeColor,
        pal,
        { dashed: !reveal, fontSize: tFont }
      );
    }
    svg += labelBox(125, 326, "Building Drain (Inside)", pal.text, pal.panel, { fontSize: 10.5 });
    svg += labelBox(p(375, 25, 0).x, 224, "Building Sewer (Outside)", pal.text, pal.panel, { fontSize: 10.5 });

    return {
      body: svg,
      isViolation,
      legend: [
        { label: "Sanitary Drain", color: pal.drain },
        { label: "Cleanout / Wall", color: pal.warn },
      ],
    };
  }

  // --------------------------------------------------------------------------
  // TEMPLATE 3: stack-intervals
  // --------------------------------------------------------------------------
  function tplStackIntervals(params, pal, reveal) {
    const intervals = Math.max(2, Math.min(6, num(params.intervals, 4)));
    const p = makeProj(260, 344, 1);
    let svg = "";

    const stepZ = Math.floor(174 / intervals);
    const stackBot = p(0, 0, 0);
    const stackTop = p(0, 0, intervals * stepZ + 28);
    const ventBot = p(85, 0, 10);
    const ventTop = p(85, 0, intervals * stepZ + 28);

    // Drainage stack + parallel vent stack + base sweep
    const baseOut = p(135, 0, 0);
    svg += pipeRun([stackTop, p(0, 0, 15), p(18, 0, 0), baseOut], pal.drain, 7.5);
    svg += flowArrow(p(18, 0, 0), baseOut, pal.text);

    // Stack vent extension or parallel vent stack
    if (params.showVentStack !== false) {
      svg += pipeRun([p(0, 0, 8), ventBot, ventTop], pal.vent, 4.5);
      svg += pipeRun([stackTop, ventTop], pal.vent, 4.5);
      svg += jointDot(ventBot, pal.vent, 4);
    }

    // Draw floor planes & branch intervals
    for (let i = 1; i <= intervals; i++) {
      const z = i * stepZ;
      svg += poly(
        [p(-115, -35, z), p(30, -35, z), p(30, 35, z), p(-115, 35, z)],
        `fill="${pal.slab}" stroke="${pal.slabStroke}" stroke-width="1" opacity="0.32"`
      );
      const brEnd = p(-105, 0, z);
      const brJoin = p(0, 0, z);
      svg += pipeRun([brEnd, brJoin], pal.drain, 4.5);
      svg += jointDot(brJoin, pal.drain, 4.2);

      // Show fixture icon on top/bottom or labeled floor
      const flLabel = (params.floorLabels && params.floorLabels[i - 1]) || `Floor ${i}`;
      svg += labelBox(brEnd.x - 56, brEnd.y - 2, flLabel, pal.muted, pal.panel, { fontSize: 10 });
    }

    const isViolation = Boolean(params.violation);
    const badgeColor = reveal ? (isViolation ? pal.danger : pal.water) : pal.warn;

    // Optional relief vent badge (for >10 branch intervals or yoke)
    if (params.showRelief) {
      const defaultReliefFloor = Math.max(1, Math.round(intervals * 0.4));
      const rFloor = Math.max(1, Math.min(intervals, num(params.reliefFloor, defaultReliefFloor)));
      const rZ = rFloor * stepZ;
      const rMid = p(42, 0, rZ);
      svg += pipeRun([p(0, 0, rZ), p(85, 0, rZ)], pal.warn, 4);
      svg += jointDot(p(0, 0, rZ), pal.warn, 3.8);
      svg += jointDot(p(85, 0, rZ), pal.warn, 3.8);
      svg += leaderLabel(
        rMid,
        520,
        210,
        reveal ? params.solvedLabel || "Relief Vent Required" : params.targetLabel || "Vent Requirement: ?",
        badgeColor,
        pal,
        { dashed: !reveal }
      );
    }

    // Stack and Vent labels
    svg += labelBox(490, 82, params.stackLabel || `Soil Stack (${intervals} Intervals)`, pal.drain, pal.panel, {
      fontSize: 11.5,
    });
    if (params.devLength) {
      svg += labelBox(525, 118, `Vent Dev. Length: ${params.devLength}`, pal.vent, pal.panel, { fontSize: 11 });
    }
    if (params.existingLoad) {
      svg += labelBox(150, 344, `Existing Load: ${params.existingLoad}`, pal.muted, pal.panel, { fontSize: 11 });
    }
    if (!params.showRelief) {
      const targetText = reveal ? params.solvedLabel || "Verified" : params.targetLabel || "Max Stack DFU: ?";
      svg += leaderLabel(
        p(0, 0, Math.round(intervals * stepZ * 0.5)),
        525,
        295,
        targetText,
        badgeColor,
        pal,
        { dashed: !reveal, fontSize: 12 }
      );
    }

    return {
      body: svg,
      isViolation,
      legend: [
        { label: "Soil Stack", color: pal.drain },
        { label: "Vent Stack", color: pal.vent },
      ],
    };
  }

  // --------------------------------------------------------------------------
  // TEMPLATE 4: wet-vent
  // --------------------------------------------------------------------------
  function tplWetVent(params, pal, reveal) {
    const groups = num(params.groups, 1);
    const isViolation = Boolean(params.violation);
    const dryFromEfd = params.dryVentSource === "efd";
    const bathType = params.bathType || "tub";
    const badgeColor = reveal ? (isViolation ? pal.danger : pal.water) : pal.warn;
    const p = makeProj(140, 235, 1);
    let svg = "";

    svg += poly(
      [p(-20, -65, 0), p(340, -65, 0), p(340, 95, 0), p(-20, 95, 0)],
      `fill="${pal.slab}" stroke="${pal.slabStroke}" stroke-width="1" opacity="0.4"`
    );

    // Wet-vented horizontal branch from lavatory -> bath/sink -> WC -> main
    const lavJct = p(35, 30, 0);
    const tubJct = p(135, 30, 0);
    const wcJct = p(245, 30, 0);
    const mainEnd = p(330, 30, 0);

    // Lavatory branch (dry vent attaches here unless dryVentSource === "efd")
    const lavFix = p(35, -25, 22);
    const lavTrap = p(35, 0, 0);
    const dryVentTop = p(35, 0, 115);
    svg += pipeRun([lavFix, p(35, -25, 0), lavTrap, lavJct], pal.drain, 4);
    if (!dryFromEfd) {
      svg += pipeRun([lavTrap, dryVentTop], pal.vent, 4);
      svg += jointDot(lavTrap, pal.vent, 3.8);
    }
    svg += drawFixtureIcon(lavFix, "lav", pal);

    // Wet-vent segment highlight halo
    svg += pipeRun([lavJct, wcJct], pal.vent, 11);
    svg += pipeRun([lavJct, wcJct], pal.drain, 5.5);
    svg += pipeRun([wcJct, mainEnd], pal.drain, 7.5);
    svg += flowArrow(lavJct, mainEnd, pal.text);

    // Bathtub / shower / non-bathroom sink connecting into wet vent
    const tubFix = p(135, -30, 12);
    const bathColor = bathType === "sink" && isViolation && reveal ? pal.danger : pal.drain;
    svg += pipeRun([tubFix, p(135, -30, 0), tubJct], bathColor, 4.5);
    svg += jointDot(tubJct, bathColor, 4);
    svg += drawFixtureIcon(tubFix, bathType, pal, bathType === "sink" && isViolation && reveal ? pal.danger : undefined);

    // Second bathroom group or emergency floor drain if specified
    let dryAnchorPt = dryVentTop;
    const dryVentColor = dryFromEfd && isViolation && reveal ? pal.danger : pal.vent;
    if (groups >= 2) {
      const g2Lav = p(185, 78, 18);
      const g2Tub = p(215, 78, 12);
      svg += pipeRun([g2Lav, p(185, 78, 0), p(185, 30, 0)], pal.drain, 4);
      svg += pipeRun([g2Tub, p(215, 78, 0), p(215, 30, 0)], pal.drain, 4);
      svg += drawFixtureIcon(g2Lav, "lav", pal);
      svg += drawFixtureIcon(g2Tub, "shower", pal);
      svg += labelBox(225, 336, "Group 2 (Lav + Shower + WC)", pal.muted, pal.panel, { fontSize: 10.5 });
    } else if (params.showEfd || dryFromEfd) {
      const efdPt = p(185, 75, 0);
      svg += pipeRun([efdPt, p(185, 30, 0)], pal.drain, 4);
      svg += drawFixtureIcon(efdPt, "fd", pal);
      if (dryFromEfd) {
        const efdVentTop = p(185, 75, 130);
        svg += pipeRun([efdPt, efdVentTop], dryVentColor, 4.2);
        svg += jointDot(efdPt, dryVentColor, 4.2);
        dryAnchorPt = efdVentTop;
        svg += leaderLabel(efdPt, 128, 336, "Emergency Floor Drain", dryVentColor, pal, { fontSize: 10.5 });
      } else {
        svg += leaderLabel(efdPt, 240, 334, "Emergency Floor Drain", pal.muted, pal, { fontSize: 10.5 });
      }
    }

    // Water closet connecting at downstream end
    const wcFix = p(245, -28, 14);
    svg += pipeRun([wcFix, p(245, -28, 0), wcJct], pal.drain, 6.5);
    svg += jointDot(wcJct, pal.drain, 4.5);
    svg += drawFixtureIcon(wcFix, "wc", pal);

    // Callouts staggered cleanly across vertical bands to avoid any overlap
    svg += leaderLabel(
      dryAnchorPt,
      dryFromEfd ? 245 : 130,
      74,
      params.dryVentLabel || (dryFromEfd ? "Dry Vent Off EFD" : "Dry Vent Connection"),
      dryVentColor,
      pal,
      { fontSize: 10.5 }
    );
    svg += leaderLabel(
      lavFix,
      145,
      106,
      params.lavLabel || "Lavatory (1 DFU)",
      pal.drain,
      pal,
      { fontSize: 10.5 }
    );
    const defaultBathLabel = bathType === "sink" ? "Kitchen Sink" : bathType === "shower" ? "Shower (2 DFU)" : "Bathtub / Shower (2 DFU)";
    svg += leaderLabel(
      tubFix,
      395,
      138,
      params.bathLabel || defaultBathLabel,
      bathColor,
      pal,
      { fontSize: 10.5 }
    );
    svg += leaderLabel(
      wcFix,
      565,
      170,
      params.wcLabel || "Water Closet (Downstream)",
      pal.drain,
      pal,
      { fontSize: 10.5 }
    );

    const wetLabel = reveal
      ? params.solvedLabel || "Wet Vent Verified"
      : params.targetLabel || "Wet Vent Segment: ?";
    svg += leaderLabel(
      p(140, 30, 0),
      500,
      328,
      wetLabel,
      badgeColor,
      pal,
      { dashed: !reveal, fontSize: 12 }
    );

    return {
      body: svg,
      isViolation,
      legend: [
        { label: "Wet Vent (Drain+Vent)", color: pal.vent },
        { label: "Drainage", color: pal.drain },
      ],
    };
  }

  // --------------------------------------------------------------------------
  // TEMPLATE 5: circuit-vent
  // --------------------------------------------------------------------------
  function tplCircuitVent(params, pal, reveal) {
    const count = Math.max(2, Math.min(8, num(params.count, 8)));
    const p = makeProj(105, 245, 1);
    let svg = "";

    svg += poly(
      [p(-15, -45, 0), p(390, -45, 0), p(390, 85, 0), p(-15, 85, 0)],
      `fill="${pal.slab}" stroke="${pal.slabStroke}" stroke-width="1" opacity="0.4"`
    );

    const startPt = p(20, 35, 0);
    const endPt = p(365, 35, 0);
    const stackBot = p(365, 35, -60);
    const stackTop = p(365, 35, 120);

    svg += pipeRun([stackBot, endPt], pal.drain, 7.5);
    svg += pipeRun([endPt, stackTop], pal.vent, 5);
    svg += pipeRun([startPt, endPt], pal.drain, 7);
    svg += flowArrow(startPt, endPt, pal.text);

    // Draw battery of fixtures (numbered 1 = upstream ... N = downstream)
    const xs = [];
    for (let i = 0; i < count; i++) {
      const x = 25 + (i * 290) / (count - 1);
      xs.push(x);
      const jct = p(x, 35, 0);
      const fx = p(x, -15, 14);
      svg += pipeRun([fx, p(x, -15, 0), jct], pal.drain, 5);
      svg += jointDot(jct, pal.drain, 3.8);
      svg += drawFixtureIcon(fx, params.fixtureType || "wc", pal);
      if (i === 0 || i === 1 || i === count - 2 || i === count - 1) {
        svg += `<text x="${fmt(fx.x)}" y="${fmt(fx.y - 36)}" text-anchor="middle" fill="${pal.muted}" font-family="ui-monospace, monospace" font-size="10" font-weight="700">#${i + 1}</text>`;
      }
    }

    // Circuit vent placement mode
    const posMode = params.ventPosition || "upstream";
    if (posMode === "query") {
      // Show candidate zones A (between #1 & #2) and B (between #N-1 & #N) neutrally
      const zoneUp = p((xs[0] + xs[1]) / 2, 35, 0);
      const zoneDown = p((xs[count - 2] + xs[count - 1]) / 2, 35, 0);
      if (reveal) {
        const upTop = p((xs[0] + xs[1]) / 2, 35, 110);
        svg += pipeRun([zoneUp, upTop, stackTop], pal.water, 4.5);
        svg += jointDot(zoneUp, pal.water, 4.5);
        svg += leaderLabel(upTop, 220, 78, "Correct: Between 2 Most Upstream (#1 & #2)", pal.water, pal);
      } else {
        svg += `<circle cx="${fmt(zoneUp.x)}" cy="${fmt(zoneUp.y)}" r="10" fill="none" stroke="${pal.warn}" stroke-width="2" stroke-dasharray="3 2" />`;
        svg += `<circle cx="${fmt(zoneDown.x)}" cy="${fmt(zoneDown.y)}" r="10" fill="none" stroke="${pal.warn}" stroke-width="2" stroke-dasharray="3 2" />`;
        svg += leaderLabel(zoneUp, 155, 86, "Position A (Upstream)?", pal.warn, pal, { dashed: true });
        svg += leaderLabel(zoneDown, 445, 86, "Position B (Downstream)?", pal.warn, pal, { dashed: true });
      }
    } else {
      const vx =
        posMode === "downstream"
          ? (xs[count - 2] + xs[count - 1]) / 2
          : posMode === "midpoint"
          ? xs[Math.floor(count / 2)]
          : (xs[0] + xs[1]) / 2;
      const vBase = p(vx, 35, 0);
      const vTop = p(vx, 35, 112);
      const vColor = posMode === "downstream" && reveal ? pal.danger : pal.vent;
      svg += pipeRun([vBase, vTop, stackTop], vColor, 4.5);
      svg += jointDot(vBase, vColor, 4.2);
      svg += leaderLabel(vTop, 235, 80, params.ventLabel || "Circuit Vent", vColor, pal, { fontSize: 11 });
    }

    const isViolation = Boolean(params.violation || posMode === "downstream");
    // Optional relief vent downstream of last fixture
    if (params.showRelief) {
      const rx = xs[count - 1] + 28;
      const rBase = p(rx, 35, 0);
      const rTop = p(rx, 35, 95);
      const rColor = reveal ? (isViolation ? pal.danger : pal.water) : pal.warn;
      svg += pipeRun([rBase, rTop, p(365, 35, 95)], rColor, 4, !reveal);
      svg += jointDot(rBase, rColor, 4);
      svg += leaderLabel(
        rTop,
        545,
        142,
        reveal ? params.solvedLabel || "Relief Vent (914.4)" : params.targetLabel || "Relief Vent: ?",
        rColor,
        pal,
        { dashed: !reveal }
      );
    }

    svg += labelBox(135, 354, `Upstream (${count} Fixtures on Uniform Horizontal Branch)`, pal.muted, pal.panel, {
      fontSize: 9.8,
    });
    svg += labelBox(585, 354, "Downstream to Stack", pal.muted, pal.panel, { fontSize: 10.5 });

    return {
      body: svg,
      isViolation,
      legend: [
        { label: "Battery Branch", color: pal.drain },
        { label: "Circuit / Stack Vent", color: pal.vent },
      ],
    };
  }

  // --------------------------------------------------------------------------
  // TEMPLATE 6: island-vent
  // --------------------------------------------------------------------------
  function tplIslandVent(params, pal, reveal) {
    const p = makeProj(200, 255, 1);
    let svg = "";

    // Island counter wireframe + floor slab
    svg += poly(
      [p(-65, -45, 0), p(85, -45, 0), p(85, 55, 0), p(-65, 55, 0)],
      `fill="${pal.slab}" stroke="${pal.slabStroke}" stroke-width="1" opacity="0.45"`
    );
    svg += poly(
      [p(-45, -30, 82), p(55, -30, 82), p(55, 30, 82), p(-45, 30, 82)],
      `fill="${pal.panel}" stroke="${pal.slabStroke}" stroke-width="1.3" opacity="0.8"`
    );

    const sinkPt = p(0, 0, 82);
    const trapPt = p(0, 0, 48);
    const teePt = p(30, 0, 48);
    const loopTop = p(30, 0, 92);
    const loopDown = p(55, 0, 92);
    const drainBase = p(30, 0, -20);
    const footBase = p(55, 0, -20);
    const drainOut = p(220, 0, -20);
    const footWall = p(175, -55, -20);
    const footRise = p(175, -55, 130);

    // Island loop & drain
    svg += drawFixtureIcon(sinkPt, "sink", pal);
    svg += pipeRun([sinkPt, trapPt, teePt, drainBase, drainOut], pal.drain, 5.5);
    svg += pipeRun([teePt, loopTop, loopDown, footBase, footWall, footRise], pal.vent, 4.5);
    // Foot vent drain tie-in (wye below floor)
    svg += pipeRun([footBase, p(75, 0, -20)], pal.drain, 4);
    svg += jointDot(teePt, pal.drain, 4.2);
    svg += jointDot(footBase, pal.vent, 4);
    svg += flowArrow(drainBase, drainOut, pal.text);

    // Cleanouts
    svg += jointDot(p(30, 0, 18), pal.warn, 4.2);
    svg += jointDot(p(55, 0, 18), pal.warn, 4.2);

    // Flood rim line
    svg += linePts(p(-55, 0, 82), p(75, 0, 82), `stroke="${pal.warn}" stroke-width="1.2" stroke-dasharray="5 3"`);

    svg += leaderLabel(loopTop, 175, 86, "Loop Above Drainboard / Flood Rim", pal.vent, pal, { fontSize: 10.5 });
    svg += leaderLabel(footRise, 540, 88, "Foot Vent Rises >=6\" Above Rim in Nearest Wall", pal.vent, pal, {
      fontSize: 10.5,
    });
    svg += leaderLabel(p(30, 0, 18), 130, 295, "Cleanout Required Below Rim", pal.warn, pal, { fontSize: 10.5 });

    const isViolation = Boolean(params.violation);
    const targetText = reveal ? params.solvedLabel || "Island Fixture Vent (IPC 916)" : params.targetLabel || "Vent Method: ?";
    svg += leaderLabel(
      footBase,
      495,
      328,
      targetText,
      reveal ? (isViolation ? pal.danger : pal.water) : pal.warn,
      pal,
      { dashed: !reveal, fontSize: 11.5 }
    );

    return {
      body: svg,
      isViolation,
      legend: [
        { label: "Island Drain", color: pal.drain },
        { label: "Loop / Foot Vent", color: pal.vent },
        { label: "Cleanout", color: pal.warn },
      ],
    };
  }

  // --------------------------------------------------------------------------
  // TEMPLATE 7: vent-elevation
  // --------------------------------------------------------------------------
  function tplVentElevation(params, pal, reveal) {
    // Crisp 3D isometric + elevation cross-section showing centerline, flood rim, +6", and roof
    const p = makeProj(140, 270, 1);
    let svg = "";

    const mode = params.mode || "centerline"; // "centerline" | "flood-rim" | "roof-ext"
    const connState = params.connection || "at-centerline"; // "above" | "at-centerline" | "below-rim"

    // Horizontal drain
    const dStart = p(0, 0, 0);
    const dEnd = p(310, 0, 0);
    svg += pipeRun([dStart, dEnd], pal.drain, 12);
    // Dashed centerline of horizontal drain
    svg += linePts(dStart, dEnd, `stroke="${pal.warn}" stroke-width="1.4" stroke-dasharray="6 4"`);

    // Fixture + Flood level rim line
    const fixPt = p(45, 0, 78);
    svg += pipeRun([fixPt, p(45, 0, 46), p(45, 0, 0)], pal.drain, 5);
    svg += drawFixtureIcon(fixPt, params.fixtureType || "lav", pal);

    const rimY = p(0, 0, 78).y;
    const plus6Y = p(0, 0, 112).y;
    svg += `<line x1="75" y1="${fmt(rimY)}" x2="540" y2="${fmt(rimY)}" stroke="${pal.muted}" stroke-width="1.3" stroke-dasharray="5 4" />`;
    svg += `<text x="546" y="${fmt(rimY + 4)}" fill="${pal.muted}" font-family="ui-monospace, monospace" font-size="10.5">Flood Level Rim</text>`;

    svg += `<line x1="210" y1="${fmt(plus6Y)}" x2="540" y2="${fmt(plus6Y)}" stroke="${pal.vent}" stroke-width="1.2" stroke-dasharray="3 3" />`;
    svg += `<text x="546" y="${fmt(plus6Y + 4)}" fill="${pal.vent}" font-family="ui-monospace, monospace" font-size="10.5">+6" Above Rim</text>`;

    let isViolation = Boolean(params.violation);
    if (mode === "roof-ext") {
      // Roof deck & vertical vent extension
      const roofY = p(0, 0, 145).y;
      const vBase = p(215, 0, 4);
      const vRoof = p(215, 0, 145);
      const vTop = p(215, 0, 200);
      svg += `<line x1="170" y1="${fmt(roofY)}" x2="510" y2="${fmt(roofY)}" stroke="${pal.slabStroke}" stroke-width="6" />`;
      svg += `<text x="435" y="${fmt(roofY - 8)}" fill="${pal.text}" font-family="ui-monospace, monospace" font-size="11">Roof Surface</text>`;
      svg += pipeRun([vBase, vRoof, vTop], isViolation && reveal ? pal.danger : pal.vent, 7);
      svg += jointDot(vBase, isViolation && reveal ? pal.danger : pal.vent, 4);
      const hTxt = reveal ? params.solvedLabel || "12 in. Min (Ohio OPC 903.1.1)" : params.targetLabel || "Min Extension Above Roof: ?";
      svg += leaderLabel(
        p(215, 0, 175),
        500,
        96,
        hTxt,
        reveal ? (isViolation ? pal.danger : pal.water) : pal.warn,
        pal,
        { dashed: !reveal }
      );
    } else if (mode === "flood-rim") {
      const takeoff = p(165, 0, 4);
      const stackX = 285;
      const badHeight = connState === "below-rim";
      isViolation = Boolean(params.violation || badHeight);
      const hOffsetZ = badHeight ? 52 : 114;
      const risePt = p(165, 0, hOffsetZ);
      const tiePt = p(stackX, 0, hOffsetZ);
      const stackBot = p(stackX, 0, 0);
      const stackTop = p(stackX, 0, 165);
      const vColor = isViolation && reveal ? pal.danger : pal.vent;

      svg += pipeRun([stackBot, stackTop], pal.vent, 6);
      svg += pipeRun([takeoff, risePt, tiePt], vColor, 5);
      svg += jointDot(takeoff, vColor, 4);
      svg += jointDot(tiePt, vColor, 4.5);

      if (params.ventLabel) {
        svg += leaderLabel(
          p(225, 0, hOffsetZ),
          335,
          96,
          params.ventLabel,
          vColor,
          pal,
          { fontSize: 10.5 }
        );
      }

      const tTxt = reveal
        ? params.solvedLabel || (isViolation ? "Violation: Vent Sizing / Tie-In Noncompliant" : "Compliant (>=6\" Above Rim)")
        : params.targetLabel || "Vent Tie-In Height: ?";
      svg += leaderLabel(
        risePt,
        475,
        320,
        tTxt,
        reveal ? (isViolation ? pal.danger : pal.water) : pal.warn,
        pal,
        { dashed: !reveal }
      );
    } else {
      // Centerline inspection mode
      const vZ = connState === "above" ? 10 : connState === "below" ? -6 : 0;
      const takeoff = p(190, 0, vZ);
      const outSide = p(225, -45, vZ);
      const riseTop = p(225, -45, 130);
      const badConn = connState !== "above";
      isViolation = Boolean(params.violation || badConn);
      const vColor = isViolation && reveal ? pal.danger : pal.vent;

      svg += pipeRun([takeoff, outSide, riseTop], vColor, 5);
      svg += jointDot(takeoff, vColor, 5);

      const connDesc =
        connState === "above"
          ? "Takeoff ABOVE Horizontal Centerline"
          : connState === "at-centerline"
          ? "Takeoff AT Exact Centerline (Same Elevation)"
          : "Takeoff BELOW Centerline";
      svg += leaderLabel(takeoff, 485, 295, connDesc, pal.text, pal, { fontSize: 10.5 });

      const tTxt = reveal
        ? params.solvedLabel || (isViolation ? "Violation: Must Connect ABOVE Centerline (905.3)" : "Compliant (IPC 905.3)")
        : params.targetLabel || "Connection Compliance: ?";
      svg += leaderLabel(
        outSide,
        495,
        336,
        tTxt,
        reveal ? (isViolation ? pal.danger : pal.water) : pal.warn,
        pal,
        { dashed: !reveal }
      );
    }

    const drainLabel = params.drainLabel || (params.pipeSize ? `${params.pipeSize} Horizontal Drain` : "Horizontal Drain + Centerline");
    svg += labelBox(130, 326, drainLabel, pal.drain, pal.panel, { fontSize: 10.5 });
    return {
      body: svg,
      isViolation,
      legend: [
        { label: "Drain", color: pal.drain },
        { label: "Dry Vent", color: pal.vent },
        { label: "Centerline / Limit", color: pal.warn },
      ],
    };
  }

  // --------------------------------------------------------------------------
  // TEMPLATE 8: trap-arm
  // --------------------------------------------------------------------------
  function tplTrapArm(params, pal, reveal) {
    const p = makeProj(145, 240, 1);
    let svg = "";

    const fixPt = p(25, 0, 75);
    const inletPt = p(25, 0, 38);
    const trapDip = p(45, 0, 18);
    const weirPt = p(68, 0, 36);
    const ventConn = p(255, 0, 18);
    const stackBot = p(255, 0, -45);
    const stackTop = p(255, 0, 135);

    // Fixture + trap + sloped trap arm + sanitary tee at vent stack
    svg += drawFixtureIcon(fixPt, params.fixtureType || "lav", pal);
    svg += pipeRun([fixPt, inletPt, trapDip, weirPt], pal.drain, 5.5);
    svg += pipeRun([weirPt, ventConn], pal.drain, 5.5);
    svg += pipeRun([stackBot, ventConn], pal.drain, 6.5);
    svg += pipeRun([ventConn, stackTop], pal.vent, 5.5);
    svg += jointDot(ventConn, pal.vent, 4.8);

    // Trap seal vertical brace
    svg += `<line x1="${fmt(trapDip.x - 24)}" y1="${fmt(trapDip.y)}" x2="${fmt(trapDip.x - 24)}" y2="${fmt(weirPt.y)}" stroke="${pal.storm}" stroke-width="1.5" />`;
    svg += leaderLabel(
      { x: trapDip.x - 24, y: (trapDip.y + weirPt.y) / 2 },
      115,
      298,
      params.sealLabel || "Trap Seal (2\"–4\")",
      pal.storm,
      pal,
      { fontSize: 10.5 }
    );

    // Trap arm developed length dimension line (weir to inner edge of vent)
    const dimA = { x: weirPt.x, y: weirPt.y - 36 };
    const dimB = { x: ventConn.x - 4, y: weirPt.y - 36 };
    svg += linePts(weirPt, dimA, `stroke="${pal.warn}" stroke-width="1.1" stroke-dasharray="3 2"`);
    svg += linePts(ventConn, dimB, `stroke="${pal.warn}" stroke-width="1.1" stroke-dasharray="3 2"`);
    svg += linePts(dimA, dimB, `stroke="${pal.warn}" stroke-width="1.8"`);

    const armSpec = params.pipeLabel || "Trap Arm";
    svg += labelBox((dimA.x + dimB.x) / 2, dimA.y - 14, armSpec, pal.drain, pal.panel, { fontSize: 11 });

    // Optional Ohio 1002.1.1 / 1002.1.2 fixture-to-trap dimensions
    if (params.showFixtureOffsets) {
      svg += leaderLabel(
        inletPt,
        145,
        122,
        params.offsetLabel || "Max Vertical <=24\" / Horiz <=30\" (Ohio)",
        pal.warn,
        pal,
        { fontSize: 10.5 }
      );
    }

    const isViolation = Boolean(params.violation);
    const tTxt = reveal ? params.solvedLabel || "Table 909.1 Verified" : params.targetLabel || "Max Trap-to-Vent Distance: ?";
    svg += leaderLabel(
      ventConn,
      495,
      324,
      tTxt,
      reveal ? (isViolation ? pal.danger : pal.water) : pal.warn,
      pal,
      { dashed: !reveal, fontSize: 12 }
    );

    return {
      body: svg,
      isViolation,
      legend: [
        { label: "Trap & Arm", color: pal.drain },
        { label: "Vent Stack", color: pal.vent },
        { label: "Dimension / Limit", color: pal.warn },
      ],
    };
  }

  // --------------------------------------------------------------------------
  // TEMPLATE 9: fitting-transition
  // --------------------------------------------------------------------------
  function tplFittingTransition(params, pal, reveal) {
    const p = makeProj(260, 215, 1);
    const direction = params.direction || "horizontal-to-horizontal"; // "vertical-to-horizontal" | "horizontal-to-horizontal" | "horizontal-to-vertical"
    const fitting = params.fitting || "mystery"; // "sanitary-tee" | "quarter-bend" | "long-sweep" | "combo-wye" | "double-santee" | "mystery"
    const isViolation = Boolean(params.violation);
    const sizeText = params.pipeSize || "4-inch";

    let svg = "";
    let aIn, center, bOut, extraBranch = null;

    if (direction === "vertical-to-horizontal") {
      aIn = p(0, 0, 125);
      center = p(0, 0, 0);
      bOut = p(165, 0, 0);
      svg += poly(
        [p(-70, -60, 0), p(185, -60, 0), p(185, 65, 0), p(-70, 65, 0)],
        `fill="${pal.slab}" stroke="${pal.slabStroke}" stroke-width="1" opacity="0.4"`
      );
    } else if (direction === "horizontal-to-vertical") {
      aIn = p(-130, 0, 32);
      center = p(0, 0, 32);
      bOut = p(0, 0, -95);
    } else {
      // horizontal-to-horizontal
      aIn = p(-135, 0, 0);
      center = p(15, 0, 0);
      bOut = p(15, 140, 0);
      svg += poly(
        [p(-155, -50, 0), p(110, -50, 0), p(110, 155, 0), p(-155, 155, 0)],
        `fill="${pal.slab}" stroke="${pal.slabStroke}" stroke-width="1" opacity="0.4"`
      );
    }

    const fitColor =
      fitting === "mystery"
        ? reveal
          ? pal.water
          : pal.warn
        : reveal
        ? isViolation
          ? pal.danger
          : pal.water
        : pal.drain;

    // Draw main lines into fitting
    svg += pipeRun([aIn, center], pal.drain, 8.5);
    svg += pipeRun([center, bOut], pal.drain, 8.5);
    svg += flowArrow(aIn, center, pal.text);
    svg += flowArrow(center, bOut, pal.text);

    // Draw recognizable fitting contour at `center`
    if (fitting === "long-sweep" || fitting === "combo-wye") {
      const cA =
        direction === "vertical-to-horizontal"
          ? p(0, 0, 48)
          : direction === "horizontal-to-vertical"
          ? p(-48, 0, 32)
          : p(-45, 0, 0);
      const cB =
        direction === "vertical-to-horizontal"
          ? p(48, 0, 0)
          : direction === "horizontal-to-vertical"
          ? p(0, 0, -16)
          : p(15, 45, 0);
      svg += pathD(
        `M${fmt(cA.x)},${fmt(cA.y)} Q${fmt(center.x)},${fmt(center.y)} ${fmt(cB.x)},${fmt(cB.y)}`,
        `fill="none" stroke="${fitColor}" stroke-width="12" stroke-linecap="round"`
      );
      if (fitting === "combo-wye") {
        const cleanEnd = direction === "vertical-to-horizontal" ? p(0, 0, -25) : p(42, 0, 0);
        svg += pipeRun([center, cleanEnd], pal.drain, 6);
      }
    } else if (fitting === "quarter-bend" || fitting === "short-sweep") {
      svg += `<circle cx="${fmt(center.x)}" cy="${fmt(center.y)}" r="15" fill="${pal.panel}" stroke="${fitColor}" stroke-width="3" />`;
      svg += `<path d="M${fmt(center.x - 10)},${fmt(center.y - 6)} L${fmt(center.x + 2)},${fmt(center.y)} L${fmt(center.x + 2)},${fmt(center.y + 10)}" fill="none" stroke="${fitColor}" stroke-width="3" />`;
    } else if (fitting === "sanitary-tee" || fitting === "double-sanitary-tee") {
      if (direction === "horizontal-to-vertical") {
        const ventTop = p(0, 0, 118);
        svg += pipeRun([center, ventTop], pal.vent, 7);
        if (fitting === "double-sanitary-tee") {
          extraBranch = p(130, 0, 32);
          svg += pipeRun([extraBranch, center], pal.drain, 8.5);
          svg += flowArrow(extraBranch, center, pal.text);
          svg += labelBox(aIn.x - 10, aIn.y + 24, "WC 1", pal.drain, pal.panel, { fontSize: 9.5, height: 18, minWidth: 38 });
          svg += labelBox(extraBranch.x + 12, extraBranch.y + 24, "WC 2", pal.drain, pal.panel, { fontSize: 9.5, height: 18, minWidth: 38 });
        }
      } else {
        const ventTop = direction === "vertical-to-horizontal" ? p(0, 0, -28) : p(15, -35, 0);
        svg += pipeRun([center, ventTop], pal.drain, 7);
        if (fitting === "double-sanitary-tee") {
          extraBranch = p(15, 70, 0);
          svg += pipeRun([extraBranch, center], pal.drain, 7);
        }
      }
      svg += `<rect x="${fmt(center.x - 14)}" y="${fmt(center.y - 14)}" width="28" height="28" rx="4" fill="${pal.panel}" stroke="${fitColor}" stroke-width="2.6" />`;
    } else {
      // Mystery fitting highlight
      svg += `<circle cx="${fmt(center.x)}" cy="${fmt(center.y)}" r="18" fill="${pal.panel}" stroke="${fitColor}" stroke-width="2.5" stroke-dasharray="5 3" />`;
      svg += `<text x="${fmt(center.x)}" y="${fmt(center.y + 5)}" text-anchor="middle" fill="${fitColor}" font-family="ui-monospace, monospace" font-size="16" font-weight="700">${reveal ? "OK" : "?"}</text>`;
    }

    const dirLabels = {
      "vertical-to-horizontal": "Vertical-to-Horizontal Transition",
      "horizontal-to-horizontal": "Horizontal-to-Horizontal Turn",
      "horizontal-to-vertical": "Horizontal-to-Vertical Drop",
    };

    svg += labelBox(185, 74, `${sizeText} — ${dirLabels[direction] || direction}`, pal.drain, pal.panel, {
      fontSize: 11,
    });

    const fitText =
      params.fittingLabel ||
      (fitting === "mystery" ? "Required Fitting: ?" : `Fitting Shown: ${fitting.replace(/-/g, " ").toUpperCase()}`);
    svg += leaderLabel(center, 520, 126, fitText, pal.text, pal, { fontSize: 11 });

    const verdictText = reveal
      ? params.solvedLabel || (isViolation ? "CODE VIOLATION (Table 706.3)" : "COMPLIANT (Table 706.3)")
      : params.targetLabel || "Select Correct Fitting / Verdict: ?";
    svg += leaderLabel(
      center,
      505,
      326,
      verdictText,
      reveal ? (isViolation ? pal.danger : pal.water) : pal.warn,
      pal,
      { dashed: !reveal, fontSize: 11.5 }
    );

    return {
      body: svg,
      isViolation,
      legend: [
        { label: "Drainage Line", color: pal.drain },
        { label: "Transition Point", color: pal.warn },
      ],
    };
  }

  // --------------------------------------------------------------------------
  // TEMPLATE 10: cleanout-layout
  // --------------------------------------------------------------------------
  function tplCleanoutLayout(params, pal, reveal) {
    const p = makeProj(105, 240, 1);
    let svg = "";

    const a = p(0, 0, 0);
    const b = p(175, 0, 0);
    const c = p(290, 80, 0);
    const d = p(415, 80, 0);

    svg += pipeRun([a, b, c, d], pal.drain, 7.5);
    svg += flowArrow(a, b, pal.text);
    svg += flowArrow(c, d, pal.text);

    const isViolation = Boolean(params.violation);
    const zoneColor = reveal && isViolation ? pal.danger : pal.warn;
    // Cleanout plug + clearance zone box
    const coBase = p(175, 0, 0);
    const coTop = p(175, 0, 34);
    svg += pipeRun([coBase, coTop], pal.drain, 5);
    svg += `<rect x="${fmt(coTop.x - 6)}" y="${fmt(coTop.y - 6)}" width="12" height="10" rx="2" fill="${zoneColor}" />`;

    // Working clearance zone
    svg += poly(
      [p(145, -45, 0), p(205, -45, 0), p(205, -5, 0), p(145, -5, 0)],
      `fill="${zoneColor}" stroke="${zoneColor}" stroke-width="1.3" stroke-dasharray="4 3" opacity="0.24"`
    );

    svg += labelBox(155, 88, params.pipeLabel || "Horizontal Building Drain", pal.drain, pal.panel, { fontSize: 11 });
    svg += leaderLabel(
      coTop,
      465,
      115,
      params.featureLabel || "Cleanout & Working Clearance",
      zoneColor,
      pal,
      { fontSize: 11 }
    );

    const tTxt = reveal ? params.solvedLabel || "IPC Section 708 Verified" : params.targetLabel || "Cleanout Requirement: ?";
    svg += leaderLabel(
      b,
      465,
      326,
      tTxt,
      reveal ? (isViolation ? pal.danger : pal.water) : pal.warn,
      pal,
      { dashed: !reveal, fontSize: 11.5 }
    );

    return {
      body: svg,
      isViolation,
      legend: [
        { label: "Drain", color: pal.drain },
        { label: "Cleanout / Clearance", color: pal.warn },
      ],
    };
  }

  // --------------------------------------------------------------------------
  // TEMPLATE 11: roof-storm
  // --------------------------------------------------------------------------
  function tplRoofStorm(params, pal, reveal) {
    const p = makeProj(140, 260, 1);
    let svg = "";

    // 3D Isometric Roof Deck with Parapet Wall
    svg += poly(
      [p(-10, -55, 130), p(285, -55, 130), p(285, 55, 130), p(-10, 55, 130)],
      `fill="${pal.slab}" stroke="${pal.slabStroke}" stroke-width="1.5" opacity="0.72"`
    );
    // Parapet front/side lip
    svg += poly(
      [p(-10, 55, 130), p(285, 55, 130), p(285, 55, 148), p(-10, 55, 148)],
      `fill="${pal.slab}" stroke="${pal.slabStroke}" stroke-width="1.3" opacity="0.88"`
    );

    // Primary Roof Drain + Vertical Leader + Horizontal Storm Drain
    const priDrain = p(95, 0, 130);
    const leaderBot = p(95, 0, 0);
    const stormOut = p(345, 0, 0);

    svg += `<ellipse cx="${fmt(priDrain.x)}" cy="${fmt(priDrain.y)}" rx="12" ry="6.5" fill="${pal.panel}" stroke="${pal.storm}" stroke-width="2" />`;
    svg += pipeRun([priDrain, leaderBot, stormOut], pal.storm, 7);
    svg += flowArrow(leaderBot, stormOut, pal.text);

    const isViolation = Boolean(params.violation);
    // Secondary (Emergency) Roof Drain or Scupper
    const secDrain = p(210, 15, 134);
    const secColor = reveal && isViolation ? pal.danger : pal.warn;
    svg += `<ellipse cx="${fmt(secDrain.x)}" cy="${fmt(secDrain.y)}" rx="10" ry="5.5" fill="${pal.panel}" stroke="${secColor}" stroke-width="1.8" />`;
    if (params.showImproperTie) {
      const tiePt = p(210, 0, 0);
      svg += pipeRun([secDrain, p(210, 15, 22), tiePt], secColor, 4.5, !reveal);
      svg += jointDot(tiePt, secColor, 5);
    } else {
      const secBot = p(210, 15, 22);
      const secOut = p(335, 35, 22);
      svg += pipeRun([secDrain, secBot, secOut], secColor, 4.5, true);
    }

    if (params.showScupper) {
      const scup = p(265, 55, 138);
      svg += `<rect x="${fmt(scup.x - 10)}" y="${fmt(scup.y - 8)}" width="20" height="10" fill="${pal.warn}" stroke="${pal.panel}" stroke-width="1.2" />`;
      svg += leaderLabel(scup, 555, 115, "Emergency Scupper", pal.warn, pal, { fontSize: 10.5 });
    }

    // Labels
    svg += labelBox(160, 86, params.roofLabel || "Roof Area & Rainfall Rate", pal.text, pal.panel, { fontSize: 11 });
    svg += leaderLabel(priDrain, 135, 290, params.leaderLabel || "Primary Leader / Drain", pal.storm, pal, {
      fontSize: 10.5,
    });
    if (!params.showScupper) {
      svg += leaderLabel(secDrain, 540, 108, params.secondaryLabel || "Secondary Overflow (+2\" Rim)", secColor, pal, {
        fontSize: 10.5,
      });
    }
    const tTxt = reveal ? params.solvedLabel || "IPC Ch. 11 Verified" : params.targetLabel || "Storm Sizing Target: ?";
    svg += leaderLabel(
      p(215, 0, 0),
      505,
      328,
      tTxt,
      reveal ? (isViolation ? pal.danger : pal.water) : pal.warn,
      pal,
      { dashed: !reveal, fontSize: 12 }
    );

    return {
      body: svg,
      isViolation,
      legend: [
        { label: "Primary Storm", color: pal.storm },
        { label: "Secondary Overflow", color: pal.warn },
      ],
    };
  }

  // --------------------------------------------------------------------------
  // TEMPLATE 12: water-supply
  // --------------------------------------------------------------------------
  function tplWaterSupply(params, pal, reveal) {
    const p = makeProj(115, 250, 1);
    let svg = "";

    const mainIn = p(0, 0, 0);
    const meterPt = p(55, 0, 0);
    const whBase = p(135, 35, 0);
    const whCold = p(135, 0, 0);
    const splitPt = p(215, 0, 0);

    // Cold main
    svg += pipeRun([mainIn, meterPt, whCold, splitPt, p(350, 0, 0)], pal.water, 5.5);
    svg += flowArrow(mainIn, meterPt, pal.text);

    // Meter / Check / PRV node
    svg += `<rect x="${fmt(meterPt.x - 10)}" y="${fmt(meterPt.y - 10)}" width="20" height="20" rx="3" fill="${pal.panel}" stroke="${pal.water}" stroke-width="1.8" />`;
    svg += leaderLabel(meterPt, 95, 328, params.entryLabel || "Service + Check/PRV", pal.water, pal, {
      fontSize: 10,
    });

    // Water Heater + Thermal Expansion Tank option
    svg += `<rect x="${fmt(whBase.x - 15)}" y="${fmt(whBase.y - 52)}" width="30" height="52" rx="5" fill="${pal.panel}" stroke="${pal.hot}" stroke-width="1.8" />`;
    svg += `<text x="${fmt(whBase.x)}" y="${fmt(whBase.y - 22)}" text-anchor="middle" fill="${pal.hot}" font-family="ui-monospace, monospace" font-size="10" font-weight="700">WH</text>`;
    svg += pipeRun([whCold, p(135, 35, -8), whBase], pal.water, 4);
    svg += pipeRun([p(135, 35, -52), p(215, 18, 65), p(350, 18, 65)], pal.hot, 4.5);

    if (params.showExpansion) {
      const expPt = p(115, -35, 25);
      svg += pipeRun([p(115, 0, 0), expPt], pal.water, 3.5);
      svg += `<ellipse cx="${fmt(expPt.x)}" cy="${fmt(expPt.y - 12)}" rx="10" ry="14" fill="${pal.panel}" stroke="${pal.water}" stroke-width="1.6" />`;
      svg += leaderLabel(expPt, 180, 96, "Thermal Expansion Tank", pal.water, pal, { fontSize: 10.5 });
    }

    // Risers serving bathroom groups / fixtures (spaced 56 units apart so BG badges never touch)
    const branches = num(params.groups, 3);
    for (let i = 0; i < Math.min(4, branches); i++) {
      const rx = 205 + i * 56;
      const rBase = p(rx, 0, 0);
      const rTop = p(rx, 0, 105);
      svg += pipeRun([rBase, rTop], pal.water, 4);
      svg += jointDot(rBase, pal.water, 3.5);
      svg += labelBox(rTop.x, rTop.y - 14, `BG ${i + 1}`, pal.muted, pal.panel, { fontSize: 9.5 });
    }

    if (params.materialNote) {
      svg += labelBox(225, 92, params.materialNote, pal.hot, pal.panel, { fontSize: 10.5 });
    }
    if (params.loadLabel) {
      svg += labelBox(485, 100, params.loadLabel, pal.water, pal.panel, { fontSize: 11 });
    }

    const isViolation = Boolean(params.violation);
    const tTxt = reveal ? params.solvedLabel || "IPC Ch. 6 / Appendix E Verified" : params.targetLabel || "Sizing Criteria / Check: ?";
    svg += leaderLabel(
      splitPt,
      495,
      328,
      tTxt,
      reveal ? (isViolation ? pal.danger : pal.water) : pal.warn,
      pal,
      { dashed: !reveal, fontSize: 11.5 }
    );

    return {
      body: svg,
      isViolation,
      legend: [
        { label: "Cold Potable", color: pal.water },
        { label: "Hot Potable", color: pal.hot },
      ],
    };
  }

  // --------------------------------------------------------------------------
  // TEMPLATE 13: indirect-special (Combo W&V, Indirect Air Gap, Grease, Sump)
  // --------------------------------------------------------------------------
  function tplIndirectSpecial(params, pal, reveal) {
    const p = makeProj(140, 245, 1);
    let svg = "";
    const kind = params.kind || "combo-wv"; // "combo-wv" | "air-gap" | "grease" | "waste-stack"
    const isViolation = Boolean(params.violation);
    const badgeColor = reveal ? (isViolation ? pal.danger : pal.water) : pal.warn;

    if (kind === "air-gap") {
      const wells = Math.max(1, Math.min(4, num(params.wells, 1)));
      const rimZ = 22;
      if (wells > 1) {
        const maxX = 20 + (wells - 1) * 60;
        // 3D isometric multi-compartment sink deck
        svg += poly(
          [p(-10, -22, 128), p(maxX + 32, -22, 128), p(maxX + 32, 22, 128), p(-10, 22, 128)],
          `fill="${pal.slab}" stroke="${pal.slabStroke}" stroke-width="1.5" opacity="0.85"`
        );
        // Elongated floor sink waste receptor below
        svg += poly(
          [p(-8, -20, rimZ), p(maxX + 30, -20, rimZ), p(maxX + 30, 20, rimZ), p(-8, 20, rimZ)],
          `fill="${pal.panel}" stroke="${pal.storm}" stroke-width="1.8"`
        );
        svg += poly(
          [p(-8, 20, rimZ), p(maxX + 30, 20, rimZ), p(maxX + 24, 20, -24), p(-2, 20, -24)],
          `fill="${pal.panel}" stroke="${pal.storm}" stroke-width="1.5" opacity="0.9"`
        );
        svg += pipeRun([p(maxX + 24, 0, -24), p(maxX + 115, 0, -24)], pal.drain, 6.5);
        svg += flowArrow(p(maxX + 24, 0, -24), p(maxX + 115, 0, -24), pal.text);

        for (let w = 0; w < wells; w++) {
          const wx = 20 + w * 60;
          const basin = p(wx, 0, 128);
          const pipeEnd = p(wx, 0, 56);
          svg += `<ellipse cx="${fmt(basin.x)}" cy="${fmt(basin.y)}" rx="16" ry="8" fill="${pal.panel}" stroke="${pal.text}" stroke-width="1.4" />`;
          svg += pipeRun([p(wx, 0, 118), pipeEnd], pal.drain, 5);
        }
        const lastEnd = p(maxX, 0, 56);
        const lastRec = p(maxX, 0, rimZ);
        svg += `<line x1="${fmt(lastEnd.x + 22)}" y1="${fmt(lastEnd.y)}" x2="${fmt(lastEnd.x + 22)}" y2="${fmt(lastRec.y)}" stroke="${pal.warn}" stroke-width="2" />`;
        svg += labelBox(160, 86, reveal ? `${wells} Independent Indirect Waste Pipes` : `${wells}-Compartment Sink`, pal.drain, pal.panel, { fontSize: 10.5 });
        svg += labelBox(175, 344, "Floor Sink Waste Receptor", pal.storm, pal.panel, { fontSize: 10.5 });
        svg += leaderLabel(
          { x: lastEnd.x + 22, y: (lastEnd.y + lastRec.y) / 2 },
          495,
          205,
          reveal ? params.solvedLabel || "Each Well Independent via Air Gap" : params.targetLabel || "Multi-Well Indirect Discharge: ?",
          badgeColor,
          pal,
          { dashed: !reveal, fontSize: 11 }
        );
      } else {
        const pipeTop = p(75, 0, 115);
        const pipeEnd = p(75, 0, 55);
        const recTop = p(75, 0, rimZ);
        const recBot = p(75, 0, -25);
        const out = p(260, 0, -25);
        const gapColor = reveal && isViolation ? pal.danger : pal.warn;

        svg += pipeRun([p(0, 0, 115), pipeTop, pipeEnd], pal.drain, 6);
        svg += `<polygon points="${fmt(recTop.x - 32)},${fmt(recTop.y)} ${fmt(recTop.x + 32)},${fmt(recTop.y)} ${fmt(recBot.x + 24)},${fmt(recBot.y)} ${fmt(recBot.x - 24)},${fmt(recBot.y)}" fill="${pal.panel}" stroke="${pal.storm}" stroke-width="2" />`;
        svg += pipeRun([recBot, p(120, 0, -25), out], pal.drain, 6);
        svg += `<line x1="${fmt(pipeEnd.x + 18)}" y1="${fmt(pipeEnd.y)}" x2="${fmt(pipeEnd.x + 18)}" y2="${fmt(recTop.y)}" stroke="${gapColor}" stroke-width="2" />`;
        svg += leaderLabel(
          { x: pipeEnd.x + 18, y: (pipeEnd.y + recTop.y) / 2 },
          455,
          155,
          reveal ? params.solvedLabel || "Min Air Gap = 2× Effective Opening" : params.targetLabel || "Min Air Gap: ?",
          badgeColor,
          pal,
          { dashed: !reveal }
        );
      }
    } else if (kind === "grease") {
      const inStart = p(0, 0, 25);
      const giPt = p(145, 0, 0);
      const outEnd = p(320, 0, 0);
      svg += pipeRun([inStart, giPt], pal.drain, 6);
      svg += `<rect x="${fmt(giPt.x - 38)}" y="${fmt(giPt.y - 22)}" width="76" height="44" rx="5" fill="${pal.panel}" stroke="${pal.warn}" stroke-width="2" />`;
      svg += `<text x="${fmt(giPt.x)}" y="${fmt(giPt.y + 4)}" text-anchor="middle" fill="${pal.warn}" font-family="ui-monospace, monospace" font-size="11" font-weight="700">GREASE INT.</text>`;
      svg += pipeRun([giPt, outEnd], pal.drain, 6);
      svg += flowArrow(inStart, giPt, pal.text);
      svg += labelBox(185, 118, params.upstreamLabel || "Upstream Drain Slope: ?", badgeColor, pal.panel, {
        dashed: !reveal,
      });
      svg += leaderLabel(
        giPt,
        495,
        326,
        reveal ? params.solvedLabel || "Gravity Retention: 30 Min (1003.3.7)" : params.targetLabel || "Interceptor Sizing: ?",
        badgeColor,
        pal,
        { dashed: !reveal }
      );
    } else {
      // Combination waste & vent (Table 915.2.2) or waste stack vent (913)
      const bStart = p(0, 0, 0);
      const bEnd = p(310, 0, 0);
      const dryRise = p(290, 0, 125);
      svg += poly(
        [p(-20, -45, 0), p(330, -45, 0), p(330, 55, 0), p(-20, 55, 0)],
        `fill="${pal.slab}" stroke="${pal.slabStroke}" stroke-width="1" opacity="0.4"`
      );
      svg += pipeRun([bStart, bEnd], pal.vent, 13);
      svg += pipeRun([bStart, bEnd], pal.drain, 6.5);
      svg += pipeRun([p(290, 0, 0), dryRise], pal.vent, 5);
      svg += flowArrow(bStart, bEnd, pal.text);

      const drops = num(params.drops, 3);
      for (let i = 0; i < drops; i++) {
        const dx = 35 + i * 80;
        const fxPt = p(dx, 0, 55);
        const jPt = p(dx, 0, 0);
        svg += pipeRun([fxPt, jPt], pal.drain, 4.5);
        svg += jointDot(jPt, pal.drain, 4);
        svg += drawFixtureIcon(fxPt, i === 0 ? "fd" : "sink", pal);
      }

      svg += labelBox(185, 92, params.systemLabel || "Combination Waste & Vent Horizontal Run", pal.vent, pal.panel, {
        fontSize: 11,
      });
      svg += leaderLabel(
        p(145, 0, 0),
        490,
        326,
        reveal ? params.solvedLabel || "IPC Section 915 / Table 915.2.2" : params.targetLabel || "Sizing / Limit: ?",
        badgeColor,
        pal,
        { dashed: !reveal, fontSize: 11.5 }
      );
    }

    return {
      body: svg,
      isViolation,
      legend: [
        { label: "Drain / Waste", color: pal.drain },
        { label: "Vent / Air Space", color: pal.vent },
        { label: "Target / Limit", color: pal.warn },
      ],
    };
  }

  // --------------------------------------------------------------------------
  // TEMPLATE 14: trench-separation (Water Service vs Building Sewer, OPC 603.2)
  // --------------------------------------------------------------------------
  function tplTrenchSeparation(params, pal, reveal) {
    const p = makeProj(145, 245, 1);
    const isViolation = Boolean(params.violation);
    const badgeColor = reveal ? (isViolation ? pal.danger : pal.water) : pal.warn;
    let svg = "";

    // Undisturbed / compacted earth trench plane
    svg += poly(
      [p(-20, -85, -10), p(315, -85, -10), p(315, 95, -10), p(-20, 95, -10)],
      `fill="${pal.slab}" stroke="${pal.slabStroke}" stroke-width="1.2" opacity="0.48"`
    );
    // Grade surface line above trench
    svg += linePts(p(-15, -85, 65), p(310, -85, 65), `stroke="${pal.muted}" stroke-width="1.4" stroke-dasharray="6 4"`);
    svg += `<text x="${fmt(p(20, -85, 74).x)}" y="${fmt(p(20, -85, 74).y)}" fill="${pal.muted}" font-family="ui-monospace, monospace" font-size="10">Finish Grade</text>`;

    // Potable Water Service (equal elevation by default)
    const wStart = p(0, -45, 0);
    const wEnd = p(295, -45, 0);
    svg += pipeRun([wStart, wEnd], pal.water, 6.5);
    svg += flowArrow(wStart, wEnd, pal.text);

    // Building Sewer (parallel in trench)
    const sStart = p(0, 55, 0);
    const sEnd = p(295, 55, 0);
    svg += pipeRun([sStart, sEnd], pal.drain, 8);
    svg += flowArrow(sStart, sEnd, pal.text);

    // Horizontal separation dimension line across undisturbed earth
    const dimW = p(145, -45, 0);
    const dimS = p(145, 55, 0);
    const sepColor = reveal && isViolation ? pal.danger : pal.warn;
    svg += linePts(dimW, dimS, `stroke="${sepColor}" stroke-width="2" stroke-dasharray="4 3"`);
    svg += jointDot(dimW, sepColor, 4);
    svg += jointDot(dimS, sepColor, 4);

    svg += leaderLabel(
      p(70, -45, 0),
      195,
      86,
      params.waterLabel || "Potable Water Service",
      pal.water,
      pal,
      { fontSize: 10.5 }
    );
    svg += leaderLabel(
      p(70, 55, 0),
      175,
      332,
      params.sewerLabel || "Building Sewer (Non-Table 702.2)",
      pal.drain,
      pal,
      { fontSize: 10.5 }
    );
    svg += leaderLabel(
      p(145, 5, 0),
      505,
      118,
      params.spacingLabel || "Equal Elevation Trench (3 ft Shown, No Sleeve)",
      sepColor,
      pal,
      { fontSize: 10.5 }
    );

    const tTxt = reveal
      ? params.solvedLabel || "5 ft Min Horizontal Separation (Ohio 603.2)"
      : params.targetLabel || "Min Undisturbed Earth Separation: ?";
    svg += leaderLabel(
      p(215, 5, 0),
      500,
      326,
      tTxt,
      badgeColor,
      pal,
      { dashed: !reveal, fontSize: 11.5 }
    );

    return {
      body: svg,
      isViolation,
      legend: [
        { label: "Water Service", color: pal.water },
        { label: "Building Sewer", color: pal.drain },
        { label: "Separation", color: pal.warn },
      ],
    };
  }

  const TEMPLATES = {
    "horizontal-branch": tplHorizontalBranch,
    "building-drain": tplBuildingDrain,
    "stack-intervals": tplStackIntervals,
    "wet-vent": tplWetVent,
    "circuit-vent": tplCircuitVent,
    "island-vent": tplIslandVent,
    "vent-elevation": tplVentElevation,
    "trap-arm": tplTrapArm,
    "fitting-transition": tplFittingTransition,
    "cleanout-layout": tplCleanoutLayout,
    "roof-storm": tplRoofStorm,
    "water-supply": tplWaterSupply,
    "indirect-special": tplIndirectSpecial,
    "trench-separation": tplTrenchSeparation,
  };

  function render(diagramSpec, opts) {
    const spec = diagramSpec && typeof diagramSpec === "object" ? diagramSpec : {};
    const options = opts && typeof opts === "object" ? opts : {};
    const reveal = Boolean(options.revealSolution);
    const pal = getPalette(options);
    const clipId = `iso-clip-${++clipSeq}`;

    const tplName = TEMPLATES[spec.template] ? spec.template : "horizontal-branch";
    const fn = TEMPLATES[tplName];
    const params = spec.params && typeof spec.params === "object" ? spec.params : {};
    const title = spec.title || "Plumbing Isometric Analysis";
    const subtitle = spec.subtitle || "";
    const solutionLabels = Array.isArray(spec.solutionLabels) ? spec.solutionLabels : [];

    const rendered = fn(params, pal, reveal);
    const headerFooter = renderHeaderAndFooter(
      title,
      subtitle,
      rendered.legend,
      pal,
      reveal,
      solutionLabels,
      Boolean(rendered.isViolation || params.violation)
    );

    return (
      `<svg viewBox="0 0 720 420" class="iso-svg" role="img" aria-label="${esc(title)}">` +
      `<defs><clipPath id="${clipId}"><rect x="0" y="0" width="720" height="420" rx="10" /></clipPath></defs>` +
      drawIsoGrid(pal, clipId) +
      rendered.body +
      headerFooter +
      `</svg>`
    );
  }

  const PlumbingIsometrics = {
    render: render,
    templates: Object.keys(TEMPLATES),
  };

  if (typeof window !== "undefined") {
    window.PlumbingIsometrics = PlumbingIsometrics;
  }
  if (typeof globalThis !== "undefined") {
    globalThis.PlumbingIsometrics = PlumbingIsometrics;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = PlumbingIsometrics;
  }
})(typeof window !== "undefined" ? window : globalThis);
