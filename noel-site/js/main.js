/* Kết nối các phần: tuyết rơi, lời nhắc, hộp quà, thư. */
(function(){
  "use strict";
  var C = window.NOEL_CONFIG, T = C.texts;
  function $(id){ return document.getElementById(id); }
  function pick(a){ return a[Math.floor(Math.random() * a.length)]; }
  function esc(t){ var d = document.createElement("div"); d.textContent = t; return d.innerHTML; }

  $("hint").textContent = T.hint;

  for (var i = 0; i < 36; i++) {
    var f = document.createElement("div"); f.className = "flake"; f.textContent = "❄";
    f.style.left = Math.random() * 100 + "%"; f.style.fontSize = (8 + Math.random() * 12) + "px";
    f.style.opacity = .4 + Math.random() * .5; f.style.animationDuration = (7 + Math.random() * 8) + "s";
    f.style.animationDelay = -Math.random() * 12 + "s"; document.body.appendChild(f);
  }

  var gift = null, letter = null, given = false, g = $("gift");

  document.addEventListener("tree:complete", function(){ $("hint").textContent = T.treeDone; });

  document.addEventListener("santa:drop", function(e){
    if (given || gift) return;
    gift = pick(C.gifts); letter = pick(C.letters);
    $("hint").textContent = T.santaPassed;
    $("boxEmoji").style.filter = "hue-rotate(" + Math.floor(Math.random() * 360) + "deg) drop-shadow(0 0 14px rgba(255,220,120,.85))";
    var y0 = e.detail.y;
    g.style.top = y0 + "px";
    g.style.setProperty("--dy", (innerHeight * C.giftLandAt - y0) + "px");
    g.classList.remove("ready"); g.hidden = false;
  });
  g.addEventListener("animationend", function(e){ if (e.animationName === "fall") g.classList.add("ready"); });

  g.addEventListener("click", function(){
    if (!gift || !g.classList.contains("ready")) return;
    g.hidden = true;
    $("card").innerHTML =
      '<div class="gift">' + gift.emoji + '</div>' +
      '<div class="gname">' + esc(gift.name) + '</div>' +
      '<h2>' + esc(letter.title) + '</h2>' +
      '<p>' + esc(letter.body) + '</p>' +
      '<p class="from">' + esc(letter.from) + '</p>' +
      '<button type="button" id="closeBtn">' + esc(T.thanks) + '</button>';
    $("modal").classList.add("on"); $("closeBtn").focus();
    $("closeBtn").onclick = function(){
      $("modal").classList.remove("on"); gift = null; given = true; $("hint").textContent = T.gotGift;
    };
  });
})();
