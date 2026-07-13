// Renders the Euphratica-vs-S&P record chart into #record-chart from window.RECORD_DATA.
// Two series, one axis; S&P dashed + direct labels so identity never relies on color alone.
(function () {
  var host = document.getElementById('record-chart');
  if (!host || !window.RECORD_DATA || !window.RECORD_DATA.length) return;

  var L = host.getAttribute('data-lang') === 'zh'
    ? { port: 'Euphratica 模拟账本', spy: '标普500', axis: '累计收益(%)', note: '未注资模拟组合 · 逐日盯市' }
    : { port: 'Euphratica Paper Book', spy: 'S&P 500', axis: 'Cumulative return (%)', note: 'Unfunded paper portfolio · marked daily' };

  var GOLD = '#D4B87A', BLUE = '#8A9BB8', GRID = 'rgba(212,184,122,0.10)',
      INK = '#9A917E', MUTED = '#6B6358';
  var data = window.RECORD_DATA;
  var W = 860, H = 380, M = { t: 30, r: 150, b: 40, l: 52 };
  var iw = W - M.l - M.r, ih = H - M.t - M.b;

  var vals = [];
  data.forEach(function (d) { vals.push(d[1], d[2]); });
  var yMin = Math.min(0, Math.floor(Math.min.apply(null, vals) / 5) * 5);
  var yMax = Math.ceil(Math.max.apply(null, vals) / 25) * 25;
  var x = function (i) { return M.l + (i / (data.length - 1)) * iw; };
  var y = function (v) { return M.t + ih - ((v - yMin) / (yMax - yMin)) * ih; };

  function path(idx) {
    var s = '';
    data.forEach(function (d, i) { s += (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(d[idx]).toFixed(1); });
    return s;
  }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto;display:block" role="img" aria-label="' +
          esc(L.port) + ' vs ' + esc(L.spy) + '">';

  // gridlines + y labels
  for (var g = yMin; g <= yMax; g += 25) {
    s += '<line x1="' + M.l + '" x2="' + (W - M.r) + '" y1="' + y(g) + '" y2="' + y(g) +
         '" stroke="' + (g === 0 ? 'rgba(212,184,122,0.28)' : GRID) + '" stroke-width="1"/>';
    s += '<text x="' + (M.l - 10) + '" y="' + (y(g) + 4) + '" text-anchor="end" font-size="11" fill="' + MUTED + '" font-family="Georgia,serif">' + g + '%</text>';
  }
  // month ticks
  var seen = {};
  data.forEach(function (d, i) {
    var m = d[0].slice(0, 7);
    if (!seen[m]) {
      seen[m] = 1;
      var lbl = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m.slice(5)];
      s += '<text x="' + x(i) + '" y="' + (H - 14) + '" font-size="11" fill="' + MUTED + '" font-family="Georgia,serif">' + lbl + '</text>';
    }
  });
  // series: SPY dashed under, Euphratica solid over
  s += '<path d="' + path(2) + '" fill="none" stroke="' + BLUE + '" stroke-width="2" stroke-dasharray="6 5"/>';
  s += '<path d="' + path(1) + '" fill="none" stroke="' + GOLD + '" stroke-width="2"/>';
  // end direct labels
  var lastP = data[data.length - 1];
  s += '<text x="' + (W - M.r + 10) + '" y="' + (y(lastP[1]) + 4) + '" font-size="13" fill="' + GOLD + '" font-family="Georgia,serif">' +
       (lastP[1] >= 0 ? '+' : '') + lastP[1].toFixed(0) + '% ' + esc(L.port) + '</text>';
  s += '<text x="' + (W - M.r + 10) + '" y="' + (y(lastP[2]) + 4) + '" font-size="13" fill="' + BLUE + '" font-family="Georgia,serif">' +
       (lastP[2] >= 0 ? '+' : '') + lastP[2].toFixed(0) + '% ' + esc(L.spy) + '</text>';
  // legend
  s += '<line x1="' + M.l + '" x2="' + (M.l + 22) + '" y1="14" y2="14" stroke="' + GOLD + '" stroke-width="2"/>' +
       '<text x="' + (M.l + 30) + '" y="18" font-size="12" fill="' + INK + '" font-family="Georgia,serif">' + esc(L.port) + '</text>';
  var lx2 = M.l + 46 + L.port.length * 7.2;
  s += '<line x1="' + lx2 + '" x2="' + (lx2 + 22) + '" y1="14" y2="14" stroke="' + BLUE + '" stroke-width="2" stroke-dasharray="6 5"/>' +
       '<text x="' + (lx2 + 30) + '" y="18" font-size="12" fill="' + INK + '" font-family="Georgia,serif">' + esc(L.spy) + '</text>';
  // hover crosshair (populated on move)
  s += '<line id="rc-cross" y1="' + M.t + '" y2="' + (M.t + ih) + '" stroke="rgba(232,228,220,0.25)" stroke-width="1" visibility="hidden"/>';
  s += '<circle id="rc-dot1" r="3.5" fill="' + GOLD + '" visibility="hidden"/>';
  s += '<circle id="rc-dot2" r="3.5" fill="' + BLUE + '" visibility="hidden"/>';
  s += '<rect id="rc-overlay" x="' + M.l + '" y="' + M.t + '" width="' + iw + '" height="' + ih + '" fill="transparent" style="cursor:crosshair"/>';
  s += '</svg>';
  s += '<div class="rc-tooltip" id="rc-tip" style="display:none"></div>';
  s += '<p class="rc-note">' + esc(L.note) + '</p>';
  host.innerHTML = s;

  var svg = host.querySelector('svg'), tip = host.querySelector('#rc-tip'),
      cross = host.querySelector('#rc-cross'), d1 = host.querySelector('#rc-dot1'), d2 = host.querySelector('#rc-dot2'),
      overlay = host.querySelector('#rc-overlay');

  overlay.addEventListener('mousemove', function (ev) {
    var r = svg.getBoundingClientRect();
    var px = (ev.clientX - r.left) * (W / r.width);
    var i = Math.round(((px - M.l) / iw) * (data.length - 1));
    i = Math.max(0, Math.min(data.length - 1, i));
    var d = data[i], cx = x(i);
    cross.setAttribute('x1', cx); cross.setAttribute('x2', cx); cross.setAttribute('visibility', 'visible');
    d1.setAttribute('cx', cx); d1.setAttribute('cy', y(d[1])); d1.setAttribute('visibility', 'visible');
    d2.setAttribute('cx', cx); d2.setAttribute('cy', y(d[2])); d2.setAttribute('visibility', 'visible');
    tip.style.display = 'block';
    tip.innerHTML = '<b>' + d[0] + '</b><br>' + esc(L.port) + ': ' + (d[1] >= 0 ? '+' : '') + d[1].toFixed(1) + '%<br>' +
                    esc(L.spy) + ': ' + (d[2] >= 0 ? '+' : '') + d[2].toFixed(1) + '%';
    var hx = (cx / W) * r.width;
    tip.style.left = Math.min(r.width - 170, Math.max(0, hx + 14)) + 'px';
    tip.style.top = '48px';
  });
  overlay.addEventListener('mouseleave', function () {
    tip.style.display = 'none';
    cross.setAttribute('visibility', 'hidden');
    d1.setAttribute('visibility', 'hidden');
    d2.setAttribute('visibility', 'hidden');
  });
})();
