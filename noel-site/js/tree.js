/* Cây thông bằng vệt ánh sáng: các hạt sáng xếp theo xoắn ốc quanh hình nón.
   Kéo chuột/vuốt để xoay — nét sáng của mỗi hạt để lại vệt khi chuyển động.
   Xoay đủ số vòng thì cây "mọc" từ gốc lên ngọn. */
(function(){
  "use strict";
  var C = window.NOEL_CONFIG, TAU = Math.PI * 2;
  var cv = document.getElementById("tree"), ctx = cv.getContext("2d");
  var bar = document.getElementById("bar"), hud = document.getElementById("hud");
  var W, H, cx, baseY, TH, R, F, bgFade, bgSolid;
  var theta = 0, vel = 0, drag = false, lastX = 0, lastT = 0;
  var progress = 0, shown = 0, forceSpin = false, done = false, starA = 0;
  var PX, PY, PS, PZ, cT = Math.cos(.18), sT = Math.sin(.18);
  var P = [], S = [], stars = [];

  function rnd(a, b){ return a + Math.random() * (b - a); }

  function build(){
    var SC = ["#38f59a", "#ffd86b", "#22d889", "#ffb703", "#7dffc3", "#ffffff"], i, s, t;
    for (s = 0; s < 6; s++) for (i = 0; i < 200; i++) {
      var h = i / 200; P.push({h: h, rr: 1 - h * .96, a: s * TAU / 6 + h * TAU * 7, c: SC[s], w: 1.3, k: 0});
    }
    for (t = 0; t < 10; t++) { var hh = .06 + t * .095; for (i = 0; i < 50; i++) P.push({h: hh, rr: (1 - hh * .96) * 1.03, a: i / 50 * TAU, c: "#1fbf75", w: 1, k: 0}); }
    var OC = ["#ff4d6d", "#ffd86b", "#4dc3ff", "#ffffff", "#ff9bd2"];
    for (i = 0; i < 220; i++) { var oh = Math.pow(Math.random(), .9) * .95; P.push({h: oh, rr: (1 - oh * .96) * rnd(.9, 1.04), a: rnd(0, TAU), c: OC[i % 5], w: 2.4, k: 1, ph: rnd(0, 6.28)}); }
    // gốc cây: thân thon xoắn nhẹ, chân loe, vân vỏ, rễ toả ra và vòng tuyết (y tính theo TH, âm là dưới đáy tán lá)
    var TC = ["#8a5a2b", "#b9803f", "#e0a85a", "#ffcf8a"], u, ba, by, ra;
    for (s = 0; s < 14; s++) for (i = 0; i < 34; i++) {
      u = i / 33;
      P.push({h: 0, v: u * .07, y: -.1 + .1 * u, rr: .075 + .06 * Math.pow(1 - u, 3), a: s * TAU / 14 + u * 1.2, c: TC[s % 4], w: 1.7, k: 0});
    }
    for (t = 0; t < 36; t++) {
      ba = rnd(0, TAU); by = rnd(-.09, -.01); u = (by + .1) / .1;
      for (i = 0; i < 6; i++) P.push({h: 0, v: u * .07, y: by, rr: .08 + .045 * Math.pow(1 - u, 3), a: ba + i * .05, c: "#a8692f", w: 1.4, k: 0});
    }
    for (s = 0; s < 6; s++) {
      ra = s * TAU / 6 + rnd(-.3, .3);
      for (i = 0; i < 20; i++) { u = i / 19; P.push({h: 0, v: .01 + u * .05, y: -.1 + .03 * Math.pow(1 - u, 2), rr: .09 + u * .2, a: ra + Math.sin(u * 3) * .25, c: "#d9964a", w: 1.5, k: 0}); }
    }
    for (i = 0; i < 70; i++) P.push({h: 0, v: .05, y: -.1, rr: .34 + rnd(-.02, .02), a: i / 70 * TAU, c: "#cfe0ff", w: 1.1, k: 0});
    // trang trí dưới gốc: hộp quà, gậy kẹo, bóng và tuyết lấp lánh
    var RV = 0;
    function pt(x, z, y, c, w){ P.push({h: 0, v: RV, y: y, rr: Math.hypot(x, z), a: Math.atan2(z, x), c: c, w: w, k: 0}); }
    function seg(x1, z1, y1, x2, z2, y2, n, c, w){ for (var q = 0; q <= n; q++) { var f = q / n; pt(x1 + (x2 - x1) * f, z1 + (z2 - z1) * f, y1 + (y2 - y1) * f, c, w); } }
    function box(cx, cz, w, rot, yb, c1, c2){
      var hh = w * .34, hw = w / 2, co = Math.cos(rot), si = Math.sin(rot), e;
      var V = [[-hw, -hw], [hw, -hw], [hw, hw], [-hw, hw]].map(function(v){ return [cx + v[0] * co - v[1] * si, cz + v[0] * si + v[1] * co]; });
      for (e = 0; e < 4; e++) {
        var A = V[e], B = V[(e + 1) % 4], mx = (A[0] + B[0]) / 2, mz = (A[1] + B[1]) / 2;
        seg(A[0], A[1], yb, B[0], B[1], yb, 6, c1, 1.5);
        seg(A[0], A[1], yb + hh, B[0], B[1], yb + hh, 6, c1, 1.5);
        seg(A[0], A[1], yb, A[0], A[1], yb + hh, 6, c1, 1.5);
        seg(mx, mz, yb, mx, mz, yb + hh, 5, c2, 1.6);
      }
      seg((V[0][0] + V[1][0]) / 2, (V[0][1] + V[1][1]) / 2, yb + hh, (V[2][0] + V[3][0]) / 2, (V[2][1] + V[3][1]) / 2, yb + hh, 6, c2, 1.6);
      seg((V[1][0] + V[2][0]) / 2, (V[1][1] + V[2][1]) / 2, yb + hh, (V[3][0] + V[0][0]) / 2, (V[3][1] + V[0][1]) / 2, yb + hh, 6, c2, 1.6);
      P.push({h: 0, v: RV, y: yb + hh, rr: Math.hypot(cx, cz), a: Math.atan2(cz, cx), c: c2, w: 3, k: 1, ph: rnd(0, 6.28)});
    }
    function cane(cx, cz){
      var top = -.1 + .15, rad = .035, q, k;
      for (q = 0; q <= 14; q++) pt(cx, cz, -.1 + .15 * q / 14, q % 4 < 2 ? "#ff3b4e" : "#ffffff", 1.8);
      for (q = 0; q <= 10; q++) { k = Math.PI * q / 10; pt(cx + rad - rad * Math.cos(k), cz, top + rad * .34 * Math.sin(k), q % 4 < 2 ? "#ff3b4e" : "#ffffff", 1.8); }
    }
    [[-.5, .3, .2, .3, "#ff4d6d", "#ffd86b"], [.45, .4, .16, -.5, "#4dc3ff", "#ffffff"], [.64, -.12, .22, .2, "#38f59a", "#ff4d6d"],
     [-.2, .62, .14, .9, "#ffd86b", "#ff4d6d"], [-.68, -.22, .17, -.3, "#c58bff", "#ffd86b"], [.1, -.56, .18, .1, "#ff9bd2", "#ffffff"]
    ].forEach(function(b, n){ RV = .08 + n * .012; box(b[0], b[1], b[2], b[3], -.1, b[4], b[5]); });
    RV = .15; box(-.5, .3, .11, .8, -.1 + .2 * .34, "#ffd86b", "#ff4d6d");
    RV = .17; cane(.3, .55); cane(-.62, .12);
    var BC = ["#ff4d6d", "#ffd86b", "#4dc3ff", "#ff9bd2", "#38f59a"];
    for (i = 0; i < 7; i++) P.push({h: 0, v: .18 + Math.random() * .04, y: -.1 + .011, rr: rnd(.4, .8), a: rnd(0, TAU), c: BC[i % 5], w: 3.4, k: 1, ph: rnd(0, 6.28)});
    for (i = 0; i < 90; i++) P.push({h: 0, v: Math.random() * .25, y: -.1, rr: Math.sqrt(Math.random()) * .95, a: rnd(0, TAU), c: "#dfe9ff", w: .9, k: 1, ph: rnd(0, 6.28)});
    for (i = 0; i < 90; i++) stars.push({x: Math.random(), y: Math.random() * .7, ph: rnd(0, 6.28), s: Math.random() < .2 ? 2 : 1});
    // ngôi sao 5 cánh (2 mặt phẳng vuông góc để luôn nhìn thấy)
    var v = [], k;
    for (k = 0; k < 10; k++) { var r = k % 2 ? .45 : 1, a = -Math.PI / 2 + k * Math.PI / 5; v.push([r * Math.cos(a), r * Math.sin(a)]); }
    for (k = 0; k < 10; k++) { var A = v[k], B = v[(k + 1) % 10]; for (i = 0; i < 9; i++) S.push({u: A[0] + (B[0] - A[0]) * i / 9, v: A[1] + (B[1] - A[1]) * i / 9, on: 0}); }
  }

  function resize(){
    var d = Math.min(window.devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    cx = W / 2; TH = Math.min(H * .58, W * 1.0); baseY = H * .8; R = TH * .34; F = TH * 2;
    var g = ctx.createRadialGradient(W / 2, H, 0, W / 2, H, H);
    g.addColorStop(0, "rgba(11,26,74,1)"); g.addColorStop(1, "rgba(3,7,24,1)"); bgSolid = g;
    var f = ctx.createRadialGradient(W / 2, H, 0, W / 2, H, H);
    f.addColorStop(0, "rgba(11,26,74,.16)"); f.addColorStop(1, "rgba(3,7,24,.16)"); bgFade = f;
    ctx.globalCompositeOperation = "source-over"; ctx.fillStyle = bgSolid; ctx.fillRect(0, 0, W, H);
    for (var i = 0; i < P.length; i++) P[i].on = 0;
    for (i = 0; i < S.length; i++) S[i].on = 0;
  }

  function pos(x, y, z){
    var yy = y * cT + z * sT, zz = z * cT - y * sT, s = F / (F + zz);
    PX = cx + x * s; PY = baseY - yy * s; PS = s; PZ = zz;
  }
  function addProg(a){ if (!done) progress = Math.min(1, progress + a / (TAU * C.turnsToComplete)); }

  cv.addEventListener("pointerdown", function(e){
    drag = true; forceSpin = false; lastX = e.clientX; lastT = performance.now(); cv.setPointerCapture(e.pointerId);
  });
  cv.addEventListener("pointermove", function(e){
    if (!drag) return;
    var n = performance.now(), d = (e.clientX - lastX) * .011;
    theta += d; addProg(Math.abs(d));
    vel = Math.max(-9, Math.min(9, d / Math.max(.008, (n - lastT) / 1000)));
    lastX = e.clientX; lastT = n;
  });
  function up(){ drag = false; }
  cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
  document.getElementById("spin").addEventListener("click", function(){ forceSpin = true; });

  var last = performance.now();
  function frame(now){
    var dt = Math.min((now - last) / 1000, .05); last = now;
    if (!drag) {
      var target = forceSpin ? 3.2 : (done ? .4 : 0);
      vel += (target - vel) * Math.min(1, dt * (forceSpin ? 4 : 1.8));
      var d = vel * dt; theta += d; addProg(Math.abs(d));
    }
    shown += (progress - shown) * Math.min(1, dt * 3);
    bar.style.width = (shown * 100).toFixed(1) + "%";
    if (!done && shown > .992) {
      done = true; forceSpin = false; starA = 0;
      hud.classList.add("done");
      document.dispatchEvent(new CustomEvent("tree:complete"));
    }

    ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1;
    ctx.fillStyle = bgFade; ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = "lighter"; ctx.lineCap = "round";

    var i, p;
    for (i = 0; i < stars.length; i++) {
      var st = stars[i]; ctx.globalAlpha = .25 + .45 * Math.abs(Math.sin(now * .0012 + st.ph));
      ctx.fillStyle = "#cfe0ff"; ctx.fillRect(st.x * W, st.y * H, st.s, st.s);
    }
    ctx.save(); ctx.translate(cx, baseY + TH * .1); ctx.scale(1, .2);
    var gl = ctx.createRadialGradient(0, 0, 0, 0, 0, R * 1.6);
    gl.addColorStop(0, "rgba(80,255,170,.22)"); gl.addColorStop(1, "rgba(80,255,170,0)");
    ctx.globalAlpha = Math.min(1, shown * 1.5); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(0, 0, R * 1.6, 0, TAU); ctx.fill(); ctx.restore();

    for (i = 0; i < P.length; i++) {
      p = P[i];
      var rv = p.v !== undefined ? p.v : .15 + .85 * p.h;
      if (rv > shown) { p.on = 0; continue; }
      var ang = p.a + theta, r = p.rr * R;
      pos(r * Math.cos(ang), (p.y !== undefined ? p.y : p.h) * TH, r * Math.sin(ang));
      if (!p.on) { p.on = 1; p.px = PX; p.py = PY; }
      var al = .55 - PZ / (2.4 * R); al = al < .25 ? .25 : al > 1 ? 1 : al;
      if (p.k) al *= .55 + .45 * Math.sin(now * .004 + p.ph);
      var fi = (shown - rv) * 10; if (fi < 1) al *= fi;
      ctx.globalAlpha = al; ctx.strokeStyle = p.c; ctx.lineWidth = p.w * PS * 1.5;
      ctx.beginPath(); ctx.moveTo(p.px, p.py); ctx.lineTo(PX + .01, PY); ctx.stroke();
      if (p.k) { ctx.fillStyle = p.c; ctx.globalAlpha = al * .3; ctx.beginPath(); ctx.arc(PX, PY, (p.w > 2 ? 5 : 2.5) * PS, 0, TAU); ctx.fill(); }
      p.px = PX; p.py = PY;
    }

    if (shown > .9) {
      starA = Math.min(1, (shown - .9) * 10);
      var sr = TH * .06, cy = TH + sr * 1.1, j, q, th;
      for (j = 0; j < 1; j++) {
        th = Math.sin(now * .0008) * .35; // một ngôi sao duy nhất, luôn hướng về người xem, đung đưa nhẹ
        for (i = 0; i < S.length; i++) {
          q = S[i];
          pos(q.u * sr * Math.cos(th), cy + q.v * sr, q.u * sr * Math.sin(th));
          if (!q.on) { q.on = 1; q.px = PX; q.py = PY; }
          ctx.globalAlpha = starA * .65; ctx.strokeStyle = "#ffe08a"; ctx.lineWidth = 1.6 * PS;
          ctx.beginPath(); ctx.moveTo(q.px, q.py); ctx.lineTo(PX + .01, PY); ctx.stroke();
          q.px = PX; q.py = PY;
        }
        if (j === 0) q = null;
      }
      pos(0, cy, 0);
      var sg = ctx.createRadialGradient(PX, PY, 0, PX, PY, TH * .09);
      sg.addColorStop(0, "rgba(255,224,140,.18)"); sg.addColorStop(1, "rgba(255,240,160,0)");
      ctx.globalAlpha = starA * (.8 + .2 * Math.sin(now * .005)); ctx.fillStyle = sg;
      ctx.beginPath(); ctx.arc(PX, PY, TH * .09, 0, TAU); ctx.fill();
      ctx.strokeStyle = "#ffe08a"; ctx.lineWidth = 1.2; ctx.globalAlpha = starA * .14 * (.7 + .3 * Math.sin(now * .006));
      for (j = 0; j < 8; j++) {
        var ra = j * Math.PI / 4 + now * .0004, rl = TH * (j % 2 ? .035 : .06);
        ctx.beginPath(); ctx.moveTo(PX, PY); ctx.lineTo(PX + Math.cos(ra) * rl, PY + Math.sin(ra) * rl); ctx.stroke();
      }
    }
    requestAnimationFrame(frame);
  }

  build(); resize();
  addEventListener("resize", resize);
  requestAnimationFrame(frame);
})();
