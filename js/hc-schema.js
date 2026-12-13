/* Schéma « même angle » de la hauteur de cible (vue de côté). Sert au schéma vivant de la page
   et, lancé avec node, à fabriquer le schéma fixe (lettres HT, HC, HD, DC, DD). */
function hcSchema(ht, hd, dc, dd, o) {
  o = o || {};
  var W = 720, H = 330, G = 262, X0 = 172, X1 = 580;
  var top = Math.max(ht, hd, 120) + 30, k = (G - 26) / top;
  function y(h) { return G - h * k; }
  var hc = (hd - ht) * dc / dd + ht, xt = X0 + (X1 - X0) * dc / dd;
  var c = o.c || { txt: 'var(--txt,#1b2430)', mut: 'var(--mut,#5a6676)', line: 'var(--line,#d3d9e1)', acc: 'var(--acc,#12938a)', bg: 'none', card: 'var(--bg2,#f4f6f8)' };
  var L = o.L || { ht: 'HT', hc: 'HC', hd: 'HD', dc: 'DC', dd: 'DD' };
  var f = 'font-family="Arial, Helvetica, sans-serif"';
  function t(x, yy, s, col, a, w, sz) { return '<text x="' + x.toFixed(1) + '" y="' + yy.toFixed(1) + '" ' + f + ' font-size="' + (sz || 24) + '" font-weight="' + (w || 700) + '" fill="' + col + '" text-anchor="' + (a || 'middle') + '">' + s + '</text>'; }
  function vdim(x, h, col, lab, side) {
    var yy = y(h);
    return '<line x1="' + x + '" y1="' + G + '" x2="' + x + '" y2="' + (yy + 7).toFixed(1) + '" stroke="' + col + '" stroke-width="2"/>' +
      '<path d="M' + (x - 5) + ' ' + (yy + 9).toFixed(1) + 'L' + x + ' ' + yy.toFixed(1) + 'L' + (x + 5) + ' ' + (yy + 9).toFixed(1) + '" fill="none" stroke="' + col + '" stroke-width="2"/>' +
      t(x + (side < 0 ? -9 : 9), (yy + G) / 2 + 8, lab, col, side < 0 ? 'end' : 'start');
  }
  function hdim(x1, x2, yy, col, lab) {
    return '<line x1="' + x1 + '" y1="' + yy + '" x2="' + x2.toFixed(1) + '" y2="' + yy + '" stroke="' + col + '" stroke-width="2"/>' +
      '<path d="M' + (x1 + 9) + ' ' + (yy - 5) + 'L' + x1 + ' ' + yy + 'L' + (x1 + 9) + ' ' + (yy + 5) + 'M' + (x2 - 9).toFixed(1) + ' ' + (yy - 5) + 'L' + x2.toFixed(1) + ' ' + yy + 'L' + (x2 - 9).toFixed(1) + ' ' + (yy + 5) + '" fill="none" stroke="' + col + '" stroke-width="2"/>' +
      t((x1 + x2) / 2, yy - 7, lab, col, 'middle', 700, 21);
  }
  function cible(x, h, r, col, post) {
    var yy = y(h);
    return '<line x1="' + x.toFixed(1) + '" y1="' + G + '" x2="' + x.toFixed(1) + '" y2="' + (yy + r).toFixed(1) + '" stroke="' + post + '" stroke-width="4" stroke-linecap="round"/>' +
      '<rect x="' + (x - r - 4).toFixed(1) + '" y="' + (yy - r - 4).toFixed(1) + '" width="' + (2 * r + 8) + '" height="' + (2 * r + 8) + '" rx="3" fill="#fff" stroke="' + post + '" stroke-width="1.5"/>' +
      '<circle cx="' + x.toFixed(1) + '" cy="' + yy.toFixed(1) + '" r="' + r + '" fill="' + col + '"/>' +
      '<circle cx="' + x.toFixed(1) + '" cy="' + yy.toFixed(1) + '" r="' + (r * 0.35).toFixed(1) + '" fill="none" stroke="#fff" stroke-width="1.5"/>';
  }
  var ex = X0, ey = y(ht);
  // tireur de profil, bras tendu vers les cibles
  var hy = ey, sk = c.txt;
  var tireur = '<g fill="none" stroke="' + sk + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">' +
    '<line x1="' + (ex - 16) + '" y1="' + (hy + 26) + '" x2="' + (ex - 16) + '" y2="' + (G - 62 * k * 0 - (G - hy) * 0.48).toFixed(1) + '"/>' +
    '<path d="M' + (ex - 16) + ' ' + (G - (G - hy) * 0.48).toFixed(1) + 'L' + (ex - 26) + ' ' + G + 'M' + (ex - 16) + ' ' + (G - (G - hy) * 0.48).toFixed(1) + 'L' + (ex - 4) + ' ' + G + '"/>' +
    '<path d="M' + (ex - 16) + ' ' + (hy + 30) + 'L' + (ex + 34) + ' ' + (hy + 6) + '"/>' +
    '</g><circle cx="' + (ex - 12) + '" cy="' + (hy - 2) + '" r="12" fill="' + sk + '"/>' +
    '<circle cx="' + ex + '" cy="' + ey.toFixed(1) + '" r="4.5" fill="' + c.acc + '" stroke="#fff" stroke-width="1.5"/>' +
    '<rect x="' + (ex + 30) + '" y="' + (hy + 1) + '" width="16" height="6" rx="2" fill="' + sk + '"/>';
  var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '"' + (o.attr || '') + '>' +
    (c.bg !== 'none' ? '<rect width="' + W + '" height="' + H + '" fill="' + c.bg + '"/>' : '') +
    '<rect x="0" y="' + G + '" width="' + W + '" height="' + (H - G) + '" fill="' + c.card + '"/>' +
    '<line x1="0" y1="' + G + '" x2="' + W + '" y2="' + G + '" stroke="' + c.mut + '" stroke-width="2"/>' +
    // horizontale des yeux et ligne de visée
    '<line x1="' + ex + '" y1="' + ey.toFixed(1) + '" x2="' + X1 + '" y2="' + ey.toFixed(1) + '" stroke="' + c.line + '" stroke-width="1.5" stroke-dasharray="3 5"/>' +
    '<line x1="' + ex + '" y1="' + ey.toFixed(1) + '" x2="' + X1 + '" y2="' + y(hd).toFixed(1) + '" stroke="' + c.acc + '" stroke-width="2.5" stroke-dasharray="9 6"/>' +
    cible(X1, hd, 13, '#1b2430', c.mut) + cible(xt, hc, Math.max(5, 13 * dc / dd), c.acc, c.acc) +
    tireur +
    vdim(22, ht, c.txt, L.ht, 1) + (xt - 26 < X0 + 120 ? vdim(xt + 26, hc, c.acc, L.hc, 1) : vdim(xt - 26, hc, c.acc, L.hc, -1)) + vdim(X1 + 44, hd, c.txt, L.hd, 1) +
    hdim(ex, xt, G + 30, c.acc, L.dc) + hdim(ex, X1, G + 60, c.txt, L.dd) +
    '</svg>';
  return s;
}
if (typeof module !== 'undefined') module.exports = hcSchema;
