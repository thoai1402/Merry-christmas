/* Ông già Noel + tuần lộc bay ngang màn hình từ trái sang phải,
   thả hộp quà xuống giữa màn hình khi bay qua chính giữa. */
(function(){
  "use strict";
  var C = window.NOEL_CONFIG, el = document.getElementById("santa");

  function leg(x, b, col){
    var p1 = "M"+x+" 44 L"+(x-7)+" 58 L"+(x-17)+" 70", p2 = "M"+x+" 44 L"+(x+5)+" 58 L"+(x+14)+" 72", p3 = "M"+x+" 44 L"+(x-3)+" 56 L"+(x-2)+" 66";
    return '<path d="'+p1+'" fill="none" stroke="'+col+'" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"><animate attributeName="d" values="'+[p1,p3,p2,p3,p1].join(";")+'" dur=".6s" begin="'+b+'" repeatCount="indefinite"/></path>';
  }
  function deer(nose){
    var glow = nose === "#ff2a2a" ? ' style="filter:drop-shadow(0 0 6px #ff2a2a)"' : '';
    return '<g>' + leg(44,"-.3s","#4e3218") + leg(72,"0s","#4e3218") +
      '<path d="M30 30 Q52 20 78 27 Q90 34 82 45 Q60 54 38 47 Q24 42 30 30 Z" fill="url(#dr)"/>' +
      '<ellipse cx="56" cy="46" rx="22" ry="5" fill="#d9b98a" opacity=".7"/><ellipse cx="83" cy="30" rx="5" ry="4" fill="#fff"/>' +
      leg(38,"0s","#6f4623") + leg(66,"-.3s","#6f4623") +
      '<path d="M32 32 Q26 18 20 12 L31 6 Q40 20 47 31 Z" fill="#8f5c2e"/><path d="M30 30 Q34 44 43 41 Q38 35 37 28 Z" fill="#f4ead8"/>' +
      '<ellipse cx="14" cy="13" rx="12" ry="7" fill="#a06a38" transform="rotate(-20 14 13)"/><ellipse cx="5" cy="17" rx="5.5" ry="4" fill="#d2ad82"/>' +
      '<circle cx="2" cy="17" r="3" fill="'+nose+'"'+glow+'/><path d="M22 9 Q31 0 27 13 Z" fill="#8f5c2e"/>' +
      '<circle cx="13" cy="11" r="2" fill="#1a1008"/><circle cx="12.4" cy="10.4" r=".7" fill="#fff"/>' +
      '<path d="M18 5 Q12 -8 22 -15 M16 -3 L7 -9 M20 -10 L28 -13 M24 5 Q28 -6 36 -10 M28 -2 L37 0 M32 -7 L34 -15" stroke="#cdb98e" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
      '<path d="M42 30 Q47 40 51 46" stroke="#b3202e" stroke-width="3" fill="none"/><circle cx="46" cy="39" r="2.6" fill="#ffd23f"/></g>';
  }
  var sp = "";
  for (var i = 0; i < 7; i++) sp += '<circle cx="'+(330+i*7)+'" cy="'+(66+(i%3)*9)+'" r="2" fill="#fff6b0"><animate attributeName="opacity" values="1;0;1" dur="'+(.7+i*.15)+'s" repeatCount="indefinite"/></circle>';

  el.innerHTML = '<svg viewBox="0 -16 360 120"><defs>' +
    '<linearGradient id="dr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b07440"/><stop offset="1" stop-color="#6a4121"/></linearGradient>' +
    '<linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d02a3a"/><stop offset="1" stop-color="#7d1019"/></linearGradient>' +
    '<linearGradient id="cr" x1="0" x2="1"><stop offset="0" stop-color="#b3202e"/><stop offset=".5" stop-color="#e0364a"/><stop offset="1" stop-color="#a01826"/></linearGradient></defs>' +
    '<g transform="translate(0,8)">' + deer("#ff2a2a") + '</g><g transform="translate(88,14)">' + deer("#3b2a1a") + '</g>' +
    '<path d="M46 48 Q135 52 219 60 M134 54 L219 60" stroke="#3a2410" stroke-width="1.6" fill="none"/>' +
    '<g transform="translate(30,0)">' +
    '<rect x="252" y="38" width="14" height="14" fill="#3a86ff"/><rect x="258" y="38" width="3" height="14" fill="#fff"/>' +
    '<rect x="268" y="32" width="14" height="14" fill="#ffd23f"/><rect x="274" y="32" width="3" height="14" fill="#d62839"/>' +
    '<ellipse cx="268" cy="66" rx="21" ry="17" fill="#8a5a2b"/><path d="M252 54 Q268 46 284 54" stroke="#5a3a1a" stroke-width="3" fill="none"/>' +
    '<path d="M208 74 L212 50 Q225 42 238 50 L242 74 Z" fill="url(#cr)"/><rect x="223" y="48" width="4" height="26" fill="#fff" opacity=".9"/><rect x="208" y="69" width="34" height="6" rx="3" fill="#fff"/>' +
    '<rect x="210" y="61" width="30" height="4" fill="#1a1a1a"/><rect x="221" y="60" width="8" height="6" fill="#ffd23f"/><ellipse cx="225" cy="49" rx="11" ry="4" fill="#fff"/>' +
    '<path d="M212 54 L190 60" stroke="#c42a3a" stroke-width="6" stroke-linecap="round"/><circle cx="189" cy="60" r="3.8" fill="#1a1a1a"/>' +
    '<circle cx="225" cy="40" r="9" fill="#f1c4a0"/><circle cx="219" cy="43" r="2.2" fill="#e8837a" opacity=".7"/><circle cx="231" cy="43" r="2.2" fill="#e8837a" opacity=".7"/>' +
    '<circle cx="221" cy="39" r="1.2" fill="#222"/><circle cx="228" cy="39" r="1.2" fill="#222"/><path d="M219 36 L223 37 M226 37 L230 36" stroke="#fff" stroke-width="1.5"/>' +
    '<path d="M215 41 Q213 58 225 63 Q237 58 235 41 Q230 48 225 46 Q220 48 215 41 Z" fill="#fff"/><path d="M218 43 Q225 39 232 43 Q225 48 218 43Z" fill="#fff"/>' +
    '<path d="M216 36 Q222 12 245 26 Q238 28 235 36 Z" fill="url(#cr)"/><circle cx="246" cy="26" r="4.5" fill="#fff"/><rect x="214" y="33" width="23" height="6" rx="3" fill="#fff"/>' +
    '<path d="M160 68 Q163 64 172 64 L292 64 L284 90 L170 90 Q160 88 160 68 Z" fill="url(#wd)" stroke="#5e0a12" stroke-width="1.5"/>' +
    '<path d="M166 77 L288 77" stroke="#ffd23f" stroke-width="2.5"/>' +
    '<path d="M185 90 L185 97 M270 90 L270 97" stroke="#c9a227" stroke-width="3"/>' +
    '<path d="M168 97 L292 97 M168 97 Q146 97 150 80 Q150 74 156 76" stroke="#d9b238" stroke-width="4" fill="none" stroke-linecap="round"/>' + sp + '</g></svg>';

  function run(){
    var W = innerWidth, H = innerHeight, w = el.offsetWidth, h = el.offsetHeight;
    var dur = C.santaDurationSec * 1000, t0 = performance.now(), dropped = false;
    el.style.display = "block"; w = el.offsetWidth; h = el.offsetHeight;
    (function step(now){
      var u = (now - t0) / dur;
      if (u >= 1) { el.style.display = "none"; document.dispatchEvent(new CustomEvent("santa:gone")); return; }
      var x = -w + u * (W + 2 * w), y = H * .09 + Math.sin(u * Math.PI * 4) * H * .012;
      el.style.transform = "translate3d(" + x + "px," + y + "px,0)";
      if (!dropped && x + w * .3 >= W / 2) {
        dropped = true;
        document.dispatchEvent(new CustomEvent("santa:drop", {detail: {y: y + h * .72}}));
      }
      requestAnimationFrame(step);
    })(t0);
  }
  document.addEventListener("tree:complete", function(){ setTimeout(run, C.santaDelayMs); });
})();
