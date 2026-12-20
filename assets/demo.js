/* Holo website: the deck animation in the hero. */
(function () {
  'use strict';

  var canvas = document.getElementById('deck');
  if (!canvas || !canvas.getContext) return;

  var W = 1200, H = 720, CELL = 60, SIZE = 168;
  var ORIGIN = { x: 1085, y: 640 };
  var SLOTS = [
    { x: 300, y: 300, r: -0.07 },
    { x: 560, y: 250, r: 0.05 },
    { x: 800, y: 330, r: -0.04 },
    { x: 430, y: 500, r: 0.06 },
    { x: 690, y: 520, r: -0.05 }
  ];
  var PILE = { x: 560, y: 380 };
  var CYCLE = 12.6;
  var reduced = (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) ||
    canvas.hasAttribute('data-still') || /[?&]still\b/.test(window.location.search);

  var scale = Math.max(1, Math.min(2, (canvas.clientWidth * (window.devicePixelRatio || 1)) / W));
  canvas.width = Math.round(W * scale);
  canvas.height = Math.round(H * scale);
  var ctx = canvas.getContext('2d');

  function layer(w, h) {
    var c = document.createElement('canvas');
    c.width = Math.round(w * scale);
    c.height = Math.round(h * scale);
    var g = c.getContext('2d');
    g.setTransform(scale, 0, 0, scale, 0, 0);
    return { c: c, g: g };
  }

  function rounded(g, x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  }

  /* Grid, drawn once and reused every frame. */
  var grid = layer(W, H);
  (function () {
    var g = grid.g, x, y;
    for (x = 0; x <= W; x += CELL) {
      var majorX = (x / CELL) % 4 === 0;
      g.fillStyle = majorX ? 'rgba(236,255,190,0.95)' : 'rgba(214,255,130,0.5)';
      g.fillRect(x - (majorX ? 0.75 : 0.5), 0, majorX ? 1.5 : 1, H);
    }
    for (y = 0; y <= H; y += CELL) {
      var majorY = (y / CELL) % 4 === 0;
      g.fillStyle = majorY ? 'rgba(236,255,190,0.95)' : 'rgba(214,255,130,0.5)';
      g.fillRect(0, y - (majorY ? 0.75 : 0.5), W, majorY ? 1.5 : 1);
    }
    g.fillStyle = '#ffffff';
    for (x = 0; x <= W; x += CELL * 4) {
      for (y = 0; y <= H; y += CELL * 4) {
        g.fillRect(x - 9, y - 1, 18, 2);
        g.fillRect(x - 1, y - 9, 2, 18);
      }
    }
  })();

  var lit = layer(W, H);

  /* Card faces. */
  function face(draw) {
    var l = layer(SIZE, SIZE);
    l.g.save();
    rounded(l.g, 0, 0, SIZE, SIZE, 20);
    l.g.clip();
    draw(l.g);
    l.g.restore();
    return l.c;
  }

  function sky(g, a, b, c) {
    var s = g.createLinearGradient(0, 0, 0, SIZE);
    s.addColorStop(0, a);
    s.addColorStop(0.6, b);
    s.addColorStop(1, c);
    g.fillStyle = s;
    g.fillRect(0, 0, SIZE, SIZE);
  }

  function ridge(g, base, height, color, seed) {
    g.fillStyle = color;
    g.beginPath();
    g.moveTo(0, SIZE);
    for (var x = 0; x <= SIZE; x += 6) {
      var n = Math.sin(x * 0.045 + seed) * 0.6 + Math.sin(x * 0.11 + seed * 2.3) * 0.4;
      g.lineTo(x, base - (n * 0.5 + 0.5) * height);
    }
    g.lineTo(SIZE, SIZE);
    g.closePath();
    g.fill();
  }

  var faces = [
    face(function (g) {
      sky(g, '#2a1a5e', '#d9577a', '#ffb36b');
      g.fillStyle = '#ffe9b0';
      g.beginPath(); g.arc(112, 78, 22, 0, 6.3); g.fill();
      ridge(g, 132, 34, '#5b2a63', 1.2);
      ridge(g, 156, 30, '#2a163f', 3.1);
    }),
    face(function (g) {
      sky(g, '#0c2f3a', '#1f7a70', '#b7e37a');
      ridge(g, 110, 44, '#17524d', 0.4);
      ridge(g, 138, 38, '#0f3a34', 2.2);
      ridge(g, 162, 26, '#082320', 4.4);
    }),
    face(function (g) {
      g.fillStyle = '#f3f5ef';
      g.fillRect(0, 0, SIZE, SIZE);
      g.fillStyle = '#11150e';
      g.fillRect(24, 26, 78, 9);
      g.fillStyle = '#b9bfb2';
      for (var i = 0; i < 6; i++) g.fillRect(24, 52 + i * 13, i % 3 === 2 ? 76 : 120, 5);
      g.fillStyle = '#e5482d';
      rounded(g, 24, 132, 44, 20, 5); g.fill();
      g.fillStyle = '#ffffff';
      g.font = '700 11px -apple-system, Helvetica, Arial, sans-serif';
      g.fillText('PDF', 35, 146);
    }),
    face(function (g) {
      sky(g, '#081a3a', '#1c4f9c', '#7fc4ff');
      ridge(g, 120, 30, '#12356f', 5.2);
      ridge(g, 150, 34, '#0a2148', 0.9);
      g.fillStyle = 'rgba(0,0,0,0.5)';
      g.beginPath(); g.arc(84, 84, 27, 0, 6.3); g.fill();
      g.fillStyle = '#ffffff';
      g.beginPath(); g.moveTo(76, 70); g.lineTo(100, 84); g.lineTo(76, 98); g.closePath(); g.fill();
    }),
    face(function (g) {
      g.fillStyle = '#0d110a';
      g.fillRect(0, 0, SIZE, SIZE);
      g.strokeStyle = '#c7ff3d';
      g.lineWidth = 3;
      g.beginPath(); g.arc(84, 70, 28, 0, 6.3); g.stroke();
      g.beginPath(); g.ellipse(84, 70, 12, 28, 0, 0, 6.3); g.stroke();
      g.beginPath(); g.moveTo(56, 70); g.lineTo(112, 70); g.stroke();
      g.fillStyle = '#eef3e9';
      g.font = '600 14px -apple-system, Helvetica, Arial, sans-serif';
      g.textAlign = 'center';
      g.fillText('cdav.io', 84, 128);
      g.fillStyle = '#7d8676';
      g.font = '500 11px -apple-system, Helvetica, Arial, sans-serif';
      g.fillText('Link', 84, 146);
    })
  ];

  var phoneCard = document.getElementById('phoneCard');
  var faceURLs = faces.map(function (c) { try { return c.toDataURL('image/png'); } catch (e) { return ''; } });
  function showOnPhone(i) {
    if (phoneCard && faceURLs[i]) phoneCard.style.backgroundImage = 'url(' + faceURLs[i] + ')';
  }

  var cards = [], ripples = [], cycleStart = 0, launched = 0, stacked = false, leaving = false;

  function reset(now) {
    cards = [];
    ripples = [];
    cycleStart = now;
    launched = 0;
    stacked = false;
    leaving = false;
    showOnPhone(0);
  }

  function launch(i, now) {
    var s = SLOTS[i];
    cards.push({ face: faces[i], slot: s, x: ORIGIN.x, y: ORIGIN.y, tx: s.x, ty: s.y, r: 0.5, tr: s.r, t0: now, landed: false, alpha: 1, trail: [] });
  }

  function swipePhone(next) {
    if (!phoneCard) return;
    phoneCard.classList.add('fly');
    setTimeout(function () {
      phoneCard.classList.add('rise');
      phoneCard.classList.remove('fly');
      showOnPhone(next);
      void phoneCard.offsetWidth;
      phoneCard.classList.remove('rise');
    }, 470);
  }

  function ease(t) { return 1 - Math.pow(1 - t, 3); }

  function update(now, dt) {
    var t = now - cycleStart;

    while (launched < SLOTS.length && t > 0.5 + launched * 1.25) {
      launch(launched, now);
      launched++;
    }
    if (!stacked && t > 8.0) {
      stacked = true;
      cards.forEach(function (c, i) { c.tx = PILE.x + i * 7 - 14; c.ty = PILE.y - i * 5 + 10; c.tr = (i - 2) * 0.06; });
      ripples.push({ x: PILE.x, y: PILE.y, t0: now, power: 1.3 });
    }
    if (!leaving && t > 10.3) {
      leaving = true;
      cards.forEach(function (c, i) { c.tx = SLOTS[i].x; c.ty = SLOTS[i].y; c.tr = SLOTS[i].r; });
    }
    if (t > CYCLE) reset(now);

    cards.forEach(function (c) {
      if (!c.landed) {
        var p = Math.min(1, (now - c.t0) / 0.95), e = ease(p);
        var mx = (ORIGIN.x + c.slot.x) / 2 + 40, my = Math.min(ORIGIN.y, c.slot.y) - 170;
        var u = 1 - e;
        c.x = u * u * ORIGIN.x + 2 * u * e * mx + e * e * c.slot.x;
        c.y = u * u * ORIGIN.y + 2 * u * e * my + e * e * c.slot.y;
        c.r = 0.5 * (1 - e) + c.slot.r * e;
        c.s = 0.36 + 0.64 * e;
        c.p = p;
        c.trail.push({ x: c.x, y: c.y });
        if (c.trail.length > 16) c.trail.shift();
        if (p >= 1) { c.landed = true; c.landT = now; ripples.push({ x: c.x, y: c.y, t0: now, power: 1 }); }
      } else {
        var k = Math.min(1, dt * 7);
        c.x += (c.tx - c.x) * k;
        c.y += (c.ty - c.y) * k;
        c.r += (c.tr - c.r) * k;
        c.s = 1;
        if (c.trail.length) c.trail.shift();
      }
      if (t > CYCLE - 0.9) c.alpha = Math.max(0, (CYCLE - t) / 0.9);
    });

    ripples = ripples.filter(function (r) { return now - r.t0 < 1.5; });
  }

  function glow(g, x, y, radius, strength) {
    var rg = g.createRadialGradient(x, y, 0, x, y, radius);
    rg.addColorStop(0, 'rgba(255,255,255,' + strength + ')');
    rg.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = rg;
    g.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  }

  function draw(now) {
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#040603';
    ctx.fillRect(0, 0, W, H);

    ctx.globalAlpha = 0.11;
    ctx.drawImage(grid.c, 0, 0, W, H);
    ctx.globalAlpha = 1;

    /* Lit pass: lights are painted first, then the grid is kept only where they fall. */
    var g = lit.g;
    g.globalCompositeOperation = 'source-over';
    g.clearRect(0, 0, W, H);
    var sweep = ((now * 0.11) % 1.5) * W - W * 0.25;
    var band = g.createLinearGradient(sweep - 260, 0, sweep + 260, 0);
    band.addColorStop(0, 'rgba(255,255,255,0)');
    band.addColorStop(0.5, 'rgba(255,255,255,0.20)');
    band.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = band;
    g.fillRect(0, 0, W, H);
    glow(g, ORIGIN.x, ORIGIN.y, 300, 0.35 + 0.1 * Math.sin(now * 2.2));
    cards.forEach(function (c) {
      var pulse = c.landed ? Math.max(0, 1 - (now - c.landT) / 0.8) : 0;
      glow(g, c.x, c.y, 230 + pulse * 120, (c.landed ? 0.62 : 0.5) * c.alpha + pulse * 0.3);
    });
    ripples.forEach(function (r) {
      var p = (now - r.t0) / 1.5, radius = 40 + p * 430 * r.power;
      g.strokeStyle = 'rgba(255,255,255,' + (1 - p) * 0.9 + ')';
      g.lineWidth = 46 * (1 - p) + 10;
      g.beginPath(); g.arc(r.x, r.y, radius, 0, 6.3); g.stroke();
    });
    g.globalCompositeOperation = 'source-in';
    g.drawImage(grid.c, 0, 0, W, H);

    ctx.globalCompositeOperation = 'lighter';
    ctx.drawImage(lit.c, 0, 0, W, H);

    /* Soft floor glow under each card. */
    cards.forEach(function (c) {
      var rg = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, 190);
      rg.addColorStop(0, 'rgba(199,255,61,' + 0.16 * c.alpha + ')');
      rg.addColorStop(1, 'rgba(199,255,61,0)');
      ctx.fillStyle = rg;
      ctx.fillRect(c.x - 190, c.y - 190, 380, 380);
    });

    /* Flight trails. */
    cards.forEach(function (c) {
      for (var i = 1; i < c.trail.length; i++) {
        var a = i / c.trail.length;
        ctx.strokeStyle = 'rgba(199,255,61,' + a * 0.55 + ')';
        ctx.lineWidth = a * 12;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(c.trail[i - 1].x, c.trail[i - 1].y);
        ctx.lineTo(c.trail[i].x, c.trail[i].y);
        ctx.stroke();
      }
    });

    ctx.globalCompositeOperation = 'source-over';
    cards.forEach(function (c) {
      var half = SIZE / 2;
      ctx.save();
      ctx.globalAlpha = c.alpha;
      ctx.translate(c.x, c.y);
      ctx.rotate(c.r);
      ctx.scale(c.s, c.s);
      ctx.shadowColor = 'rgba(199,255,61,0.5)';
      ctx.shadowBlur = 34 * scale;
      ctx.drawImage(c.face, -half, -half, SIZE, SIZE);
      ctx.shadowBlur = 0;
      if (!c.landed || now - c.landT < 0.6) {
        var veil = c.landed ? 1 - (now - c.landT) / 0.6 : 1;
        ctx.save();
        rounded(ctx, -half, -half, SIZE, SIZE, 20);
        ctx.clip();
        ctx.fillStyle = 'rgba(199,255,61,' + 0.3 * veil + ')';
        for (var y = -half; y < half; y += 5) ctx.fillRect(-half, y, SIZE, 2);
        ctx.restore();
      }
      rounded(ctx, -half, -half, SIZE, SIZE, 20);
      ctx.strokeStyle = 'rgba(255,255,255,0.34)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();
    });

    /* Vignette. */
    var v = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, W * 0.72);
    v.addColorStop(0, 'rgba(0,0,0,0)');
    v.addColorStop(1, 'rgba(0,0,0,0.72)');
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, W, H);
  }

  if (reduced) {
    reset(0);
    SLOTS.forEach(function (s, i) {
      cards.push({ face: faces[i], slot: s, x: s.x, y: s.y, tx: s.x, ty: s.y, r: s.r, tr: s.r, s: 1, landed: true, landT: -9, alpha: 1, trail: [] });
    });
    ripples.push({ x: SLOTS[4].x, y: SLOTS[4].y, t0: 2.55, power: 1 });
    cards[4].landT = 2.55;
    draw(3);
    return;
  }

  var running = false, visible = true, last = 0, clock = 0, swiped = 0;

  function frame(stamp) {
    if (!running) return;
    var dt = Math.min(0.05, (stamp - last) / 1000 || 0);
    last = stamp;
    clock += dt;
    var t = clock - cycleStart;
    if (swiped < SLOTS.length && t > 0.25 + swiped * 1.25) {
      swiped++;
      swipePhone(swiped % SLOTS.length);
    }
    var before = cycleStart;
    update(clock, dt);
    if (cycleStart !== before) swiped = 0;
    draw(clock);
    pendingFrame = requestAnimationFrame(frame);
  }

  // One frame is ever waiting: a tab that was hidden keeps its last request, and coming back
  // must not add a second loop beside it.
  var pendingFrame = 0;
  function setRunning(on) {
    if (on === running) return;
    running = on;
    cancelAnimationFrame(pendingFrame);
    if (on) { last = performance.now(); pendingFrame = requestAnimationFrame(frame); }
  }

  reset(0);
  draw(0);

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      setRunning(visible && !document.hidden);
    }, { threshold: 0.05 }).observe(canvas);
  } else {
    setRunning(true);
  }
  document.addEventListener('visibilitychange', function () { setRunning(visible && !document.hidden); });
})();
