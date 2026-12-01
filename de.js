/* Dé unique de l'écosystème Korhogo (1er déc. 2026, Mauk Tenieb) : le dé rose translucide de la borne (de-a/b/c.webp), dessiné face par face.
   Tous les jeux l'emploient : Insert Koin (accueil, Puck, Katabatik, borne), Kabine. IKDe.svg(face) rend la face 0-5 en SVG, IKDe.url(face) en image,
   IKDe.img(face) en Image pour un canvas ; tout élément [data-d="⚀".."⚅"] reçoit la variable CSS --de-face de sa face. */
(function () {
  if (window.IKDe) return;
  var GL = '⚀⚁⚂⚃⚄⚅', P = [[[12, 12]], [[7, 7], [17, 17]], [[7, 7], [12, 12], [17, 17]], [[7, 7], [17, 7], [7, 17], [17, 17]], [[7, 7], [17, 7], [12, 12], [7, 17], [17, 17]], [[7, 6.5], [17, 6.5], [7, 12], [17, 12], [7, 17.5], [17, 17.5]]], n = 0;
  function svg(f, cls) {
    f = Math.max(0, Math.min(5, f | 0)); var k = 'ikde' + (n++);
    var pips = P[f].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + (p[1] + .35) + '" r="2.05" fill="#7a1342" fill-opacity=".35"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="2" fill="#fff8fb"/>'; }).join('');
    var ghost = P[5 - f].map(function (p) { return '<circle cx="' + (p[0] + 1.2) + '" cy="' + (p[1] - 1) + '" r="1.7" fill="#ff9cc4" fill-opacity=".32"/>'; }).join('');
    return '<svg class="ik-de' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="' + k + 'a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f27aa9"/><stop offset=".5" stop-color="#c93a74"/><stop offset="1" stop-color="#7d1440"/></linearGradient>' +
      '<radialGradient id="' + k + 'b" cx=".32" cy=".26" r=".55"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>' +
      '<rect x="1.6" y="1.6" width="20.8" height="20.8" rx="3.6" fill="url(#' + k + 'a)" fill-opacity=".86" stroke="#8e1f4f" stroke-width=".7"/>' +
      '<rect x="2.6" y="2.6" width="18.8" height="18.8" rx="2.9" fill="none" stroke="#ffc2da" stroke-opacity=".45" stroke-width=".6"/>' + ghost + '' +
      '<rect x="1.6" y="1.6" width="20.8" height="20.8" rx="3.6" fill="url(#' + k + 'b)"/>' + pips + '</svg>';
  }
  var urls = [], imgs = [];
  function url(f) { f = Math.max(0, Math.min(5, f | 0)); return urls[f] || (urls[f] = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg(f).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" '))); }
  function img(f) { f = Math.max(0, Math.min(5, f | 0)); if (!imgs[f]) { imgs[f] = new Image(); imgs[f].src = url(f); } return imgs[f]; }
  try {
    var st = document.createElement('style');
    st.textContent = GL.split('').map(function (g, i) { return '[data-d="' + g + '"]{--de-face:url("' + url(i) + '")}'; }).join('') + '.ik-de{width:1em;height:1em;display:inline-block;vertical-align:-.14em;filter:drop-shadow(0 1px 1px rgba(0,0,0,.35))}';
    (document.head || document.documentElement).appendChild(st);
    for (var i = 0; i < 6; i++) img(i);
  } catch (e) {}
  window.IKDe = { svg: svg, url: url, img: img, glyphes: GL, photos: ['de-a.webp', 'de-b.webp', 'de-c.webp'] };
})();
