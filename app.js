const G = window.GRACIA;
const $ = (s) => document.querySelector(s);
const STEP = 0.42; // segundos entre cada ingrediente
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const money = (n) => (typeof n === 'number' ? '$' + n : n);
const priceText = (p) => typeof p === 'number' ? money(p) : Object.entries(p).map(([k, v]) => `${k} ${money(v)}`).join(' · ');
const wa = (text) => `https://wa.me/${G.whatsapp}?text=${encodeURIComponent(text)}`;
const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

/* ---------- Horario (hora de Sonora, sin horario de verano) ---------- */
function hoursLabel(day, h) { // day: 0=Dom..6=Sáb, h: hora decimal
  const opens = (d) => (d === 0 ? 12 : 9);
  if (h >= opens(day) && h < 23) return { open: true, text: 'Abierto · cierra 11 pm' };
  if (h < opens(day)) return { open: false, text: `Abre hoy a las ${opens(day) === 12 ? '12 pm' : '9 am'}` };
  return { open: false, text: `Abre mañana a las ${opens((day + 1) % 7) === 12 ? '12 pm' : '9 am'}` };
}
console.assert(hoursLabel(1, 10).open && !hoursLabel(0, 10).open && hoursLabel(0, 10).text.includes('12 pm')
  && hoursLabel(6, 23.5).text.includes('mañana a las 12') && hoursLabel(2, 8).text.includes('hoy a las 9'), 'hoursLabel');
{
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Hermosillo', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' })
    .formatToParts(new Date()).map((x) => [x.type, x.value]));
  const s = hoursLabel(['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), (+p.hour % 24) + p.minute / 60);
  $('#status').textContent = s.text;
  $('#status').classList.toggle('open', s.open);
}

/* ---------- Ilustraciones animadas ---------- */
let uid = 0;
const at = (i, extra = 0) => `style="--d:${(0.25 + i * STEP + extra).toFixed(2)}s"`;

// Pieza suelta (pizza, papitas). El <g> anima; la figura conserva su rotate().
function piece(s, x, y, rot, c, delay) {
  const shape = {
    circle: `<circle cx="${x}" cy="${y}" r="11" fill="${c}" stroke="rgba(0,0,0,.15)"/>`,
    small: `<circle cx="${x}" cy="${y}" r="5" fill="${c}" stroke="rgba(0,0,0,.15)"/>`,
    square: `<rect x="${x - 8}" y="${y - 8}" width="16" height="16" rx="3" fill="${c}" transform="rotate(${rot} ${x} ${y})"/>`,
    strip: `<rect x="${x - 12}" y="${y - 3}" width="24" height="6" rx="3" fill="${c}" transform="rotate(${rot} ${x} ${y})"/>`,
    tri: `<polygon points="${x},${y - 9} ${x + 8},${y + 6} ${x - 8},${y + 6}" fill="${c}" transform="rotate(${rot} ${x} ${y})"/>`,
    leaf: `<ellipse cx="${x}" cy="${y}" rx="10" ry="5" fill="${c}" transform="rotate(${rot} ${x} ${y})"/>`,
    ring: `<circle cx="${x}" cy="${y}" r="7" fill="none" stroke="${c}" stroke-width="3.5"/>`,
    dot: `<circle cx="${x}" cy="${y}" r="2.2" fill="${c}"/>`,
  }[s] || '';
  return `<g class="drop" style="--d:${delay.toFixed(2)}s">${shape}</g>`;
}

// Números con línea guía; se separan si quedarían encimados.
function badges(list, bx, ex) {
  list.sort((a, b) => b.y - a.y).forEach((bd, k, arr) => { bd.ty = bd.y; if (k && arr[k - 1].y - bd.y < 22) bd.y = arr[k - 1].y - 22; });
  // la línea va del número a la capa real (diagonal si el número se tuvo que recorrer)
  return list.map((bd) => `<g class="badge" ${at(bd.i)}><polyline points="${bx + 10},${bd.y} ${bx + 16},${bd.y} ${ex},${bd.ty}" fill="none" stroke="#3d4829" stroke-width="1.5"/><circle cx="${bx}" cy="${bd.y}" r="10" fill="#3d4829"/><text x="${bx}" y="${bd.y + 4}" text-anchor="middle" font-size="11" font-weight="700" font-family="Montserrat, sans-serif" fill="#fff">${bd.i + 1}</text></g>`).join('');
}

function vessel(b) {
  const id = 'c' + uid++;
  const taza = b.kind === 'taza';
  const yBot = taza ? 206 : 215, yTop = taza ? 96 : 64, rim = taza ? 80 : 28;
  const inner = taza ? 'M96 82 L101 192 Q103 206 119 206 L191 206 Q207 206 209 192 L214 82Z' : 'M101 28 L118.5 215 L201.5 215 L219 28Z';
  const outline = taza ? 'M93 80 L98 193 Q100 210 119 210 L191 210 Q210 210 212 193 L217 80' : 'M98 28 L116 214 Q117 218 121 218 L199 218 Q203 218 204 214 L222 28';
  const L = b.layers;
  const W = L.reduce((a, l) => a + (l.ice ? 0 : l.h || 1), 0);
  let y = yBot, liquid = '', ice = '', streams = '';
  const marks = [];
  L.forEach((l, i) => {
    if (l.ice) {
      ice += [[128, 182, 12], [162, 192, -8], [184, 158, 20], [132, 136, -15], [170, 114, 6], [146, 90, 25]]
        .map(([x, yy, r], k) => `<g class="drop" ${at(i, k * 0.05)}><rect x="${x - 13}" y="${yy - 13}" width="26" height="26" rx="5" transform="rotate(${r} ${x} ${yy})" fill="rgba(255,255,255,.4)" stroke="rgba(255,255,255,.9)" stroke-width="1.5"/></g>`).join('');
      marks.push({ i, y: yBot - 30 });
      return;
    }
    const hh = ((yBot - yTop) * (l.h || 1)) / W;
    y -= hh;
    liquid += `<rect class="pour" ${at(i, 0.12)} x="80" y="${y.toFixed(1)}" width="160" height="${(hh + 1.5).toFixed(1)}" fill="${l.c}"/>`;
    // chorro que cae desde arriba mientras se llena la capa
    streams += `<rect class="stream" ${at(i)} x="${taza ? 152 : 156}" y="-4" width="7" height="${(y + 4).toFixed(1)}" rx="3.5" fill="${l.c}"/>`;
    marks.push({ i, y: y + hh / 2 });
  });

  let tops = '', surface = yTop;
  const l = taza ? 104 : 106, r = taza ? 206 : 214;
  b.top.forEach((t, j) => {
    const k = L.length + j;
    if (t.s === 'cream') {
      const puffs = [];
      for (let x = l + 8; x <= r - 8; x += 17) puffs.push([x, surface - 4, 14]);
      for (let x = l + 22; x <= r - 22; x += 20) puffs.push([x, surface - 20, 16]);
      puffs.push([150, surface - 36, 14], [170, surface - 36, 14], [160, surface - 50, 11]);
      tops += `<g class="grow" ${at(k)}>${puffs.map(([cx, cy, rr]) => `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="${t.c}" stroke="rgba(60,40,20,.2)" stroke-width="1.5"/>`).join('')}</g>`;
      surface -= 34;
    } else if (t.s === 'drizzle') {
      let p = `M${l + 16} ${surface}`;
      for (let x = l + 16, n = 0; x < r - 16; x += 13, n++) p += ` Q${x + 6.5} ${surface + (n % 2 ? -14 : 16)} ${x + 13} ${surface}`;
      tops += `<path class="draw" ${at(k)} pathLength="1" d="${p}" stroke="${t.c}" stroke-width="4" stroke-linecap="round" fill="none"/>`;
    } else if (t.s === 'slice') {
      const sx = r + 2, sy = rim + 4;
      const half = (rr) => `M${sx - rr} ${sy} A${rr} ${rr} 0 0 1 ${sx + rr} ${sy}Z`; // media rodaja, corte hacia abajo
      tops += `<g class="drop" ${at(k)}><g transform="rotate(-24 ${sx} ${sy})"><path d="${half(22)}" fill="${t.c}"/><path d="${half(18)}" fill="#fff7dc" opacity=".6"/>${[40, 90, 140].map((a) => `<line x1="${sx}" y1="${sy}" x2="${(sx + 17 * Math.cos(a * Math.PI / 180)).toFixed(1)}" y2="${(sy - 17 * Math.sin(a * Math.PI / 180)).toFixed(1)}" stroke="${t.c}" stroke-width="2"/>`).join('')}</g></g>`;
    } else {
      tops += Array.from({ length: 16 }, (_, n) => `<circle class="drop" ${at(k, n * 0.02)} cx="${l + 10 + ((n * 37) % (r - l - 20))}" cy="${surface - 4 + ((n * 13) % 14) - 7}" r="2.3" fill="${t.c}"/>`).join('');
    }
  });

  const steam = taza ? [130, 160, 190].map((x, k) => `<path class="steam" ${at(L.length + b.top.length, 0.2 + k * 0.5)} d="M${x} ${surface - 14} c-10 -12 10 -20 0 -34 c-8 -10 6 -16 0 -26" stroke="#a6ab8f" stroke-width="3.5" stroke-linecap="round" fill="none"/>`).join('') : '';

  return `<svg viewBox="0 0 320 240" role="img" aria-hidden="true">
    <ellipse cx="160" cy="${taza ? 216 : 223}" rx="${taza ? 96 : 72}" ry="${taza ? 10 : 7}" fill="${taza ? '#fbf9f0' : 'rgba(40,48,30,.12)'}" ${taza ? 'stroke="rgba(40,48,30,.25)" stroke-width="2"' : ''}/>
    <clipPath id="${id}"><path d="${inner}"/></clipPath>
    <path d="${inner}" fill="rgba(255,255,255,.5)"/>
    ${streams}
    <g clip-path="url(#${id})">${liquid}${ice}</g>
    ${tops}${steam}
    ${taza ? '<path d="M215 104 C254 104 254 176 210 174" stroke="rgba(40,48,30,.35)" stroke-width="8" fill="none" stroke-linecap="round"/>' : ''}
    <path d="${outline}" stroke="rgba(40,48,30,.4)" stroke-width="3" fill="none" stroke-linejoin="round"/>
    <path d="${taza ? 'M106 96 L110 186' : 'M110 44 L124 200'}" stroke="rgba(255,255,255,.75)" stroke-width="5" stroke-linecap="round"/>
    ${badges(marks, taza ? 64 : 70, taza ? 96 : 104)}
  </svg>`;
}

function pizza(b) {
  const cx = 160, cy = 120, radii = [104, 90, 85];
  let out = b.layers.map((l, i) => `<g class="disc" ${at(i)}><circle cx="${cx}" cy="${cy}" r="${radii[i] || 80}" fill="${l.c}"/>${i === 0 ? `<circle cx="${cx}" cy="${cy}" r="93" fill="none" stroke="rgba(130,70,20,.25)" stroke-width="3"/>` : ''}${i === 2 ? [[-30, -20], [25, 30], [35, -35], [-40, 35], [0, 5]].map(([x, y]) => `<circle cx="${cx + x}" cy="${cy + y}" r="14" fill="rgba(255,255,255,.35)"/>`).join('') : ''}</g>`).join('');
  const per = b.top.length > 4 ? 6 : 8;
  b.top.forEach((t, j) => {
    const n = t.s === 'dot' ? per * 2 : per;
    for (let k = 0; k < n; k++) {
      const a = k * 2.39996 + j * 1.3, rad = 16 + ((k * 41 + j * 29) % 58);
      out += piece(t.s, +(cx + Math.cos(a) * rad).toFixed(1), +(cy + Math.sin(a) * rad).toFixed(1), (k * 47 + j * 31) % 360, t.c, 0.25 + (b.layers.length + j) * STEP + k * 0.04);
    }
  });
  return `<svg viewBox="0 0 320 240" role="img" aria-hidden="true"><circle cx="${cx}" cy="${cy}" r="114" fill="#cfa877"/><circle cx="${cx}" cy="${cy}" r="114" fill="none" stroke="rgba(90,55,25,.25)" stroke-width="3"/>${out}</svg>`;
}

function stack(b) {
  const W = b.layers.reduce((a, l) => a + (l.h || 1), 0);
  const unit = Math.min(26, 168 / W), x0 = 50, x1 = 230;
  let y = 208, out = '';
  const marks = [];
  b.layers.forEach((l, i) => {
    const hh = unit * (l.h || 1);
    y -= hh;
    let s;
    if (l.s === 'bread') s = `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="${hh}" rx="${Math.min(hh / 2, 18)}" fill="${l.c}" stroke="rgba(110,70,30,.35)" stroke-width="2"/>`;
    else if (l.s === 'wavy') {
      let p = `M${x0 - 4} ${y + hh}`;
      for (let x = x0 - 4, n = 0; x <= x1 + 4; x += 12, n++) p += ` L${x} ${n % 2 ? y : y + hh * 0.45}`;
      s = `<path d="${p} L${x1 + 4} ${y + hh}Z" fill="${l.c}" stroke-linejoin="round"/>`;
    } else if (l.s === 'round') {
      s = Array.from({ length: 7 }, (_, n) => `<ellipse cx="${x0 + 14 + n * 25.5}" cy="${y + hh / 2}" rx="13" ry="${hh / 2 + 0.5}" fill="${l.c}" stroke="rgba(0,0,0,.12)"/>`).join('');
    } else s = `<rect x="${x0 + 3}" y="${y}" width="${x1 - x0 - 6}" height="${hh + 0.5}" rx="4" fill="${l.c}"/>`;
    out += `<g class="drop" ${at(i)}>${s}</g>`;
    marks.push({ i, y: y + hh / 2 });
  });
  b.top.forEach((t, j) => {
    for (let k = 0; k < 7; k++) out += piece(t.s, 266 + ((k * 17 + j * 9) % 34) - 17, 205 - (k % 3) * 7 - j * 8, (k * 53) % 360, t.c, 0.25 + (b.layers.length + j) * STEP + k * 0.05);
  });
  return `<svg viewBox="0 0 320 240" role="img" aria-hidden="true"><ellipse cx="170" cy="214" rx="142" ry="13" fill="#fbf9f0" stroke="rgba(40,48,30,.25)" stroke-width="2"/>${out}${badges(marks, 26, x0)}</svg>`;
}

const draw = (b) => ({ pizza, stack }[b.kind] || vessel)(b);

/* ---------- Menú ---------- */
const built = [];
G.categories.forEach((cat) => cat.items.forEach((it) => { it.cat = cat.name; if (it.build) built.push(it); }));

$('#order').href = wa('Hola Gracia, quiero hacer un pedido para recoger.');
$('#maps').href = G.maps;
$('#ig').href = G.instagram;
$('#address').textContent = G.address;

$('#carousel').innerHTML = built.filter((it) => it.feat).map((it) => `
  <button class="card" data-i="${built.indexOf(it)}">
    <span class="art static">${draw(it.build)}</span>
    <strong>${esc(it.name)}</strong>
    <span>${esc(priceText(it.price))}</span>
  </button>`).join('');

const priceCell = (p) => typeof p === 'number' ? `<span class="price">${money(p)}</span>`
  : `<span class="price two">${Object.values(p).map((v) => `<span>${money(v)}</span>`).join('')}</span>`;

$('#chips').innerHTML = G.categories.map((c) => `<a href="#${c.id}">${esc(c.name)}</a>`).join('') + '<a href="#extras">Extras</a>';
$('#sections').innerHTML = G.categories.map((c) => {
  const sizes = c.items.find((it) => typeof it.price === 'object');
  return `
  <section class="cat${c.dark ? ' dark' : ''}" id="${c.id}">
    <div class="cat-head"><h3>${esc(c.name)}</h3>${sizes ? `<span class="price two sizes">${Object.keys(sizes.price).map((k) => `<span>${k}</span>`).join('')}</span>` : ''}</div>
    <ul>${c.items.map((it) => `
      <li class="item" data-search="${esc(norm(it.name + ' ' + it.desc))}">
        <div>
          <h4>${esc(it.name)}</h4>
          ${it.desc ? `<p>${esc(it.desc)}</p>` : ''}
          ${it.build ? `<button class="tag" data-i="${built.indexOf(it)}">Míralo por dentro</button>` : ''}
        </div>
        ${priceCell(it.price)}
      </li>`).join('')}
    </ul>
    ${c.pills ? `<div class="pills"><p>${esc(c.pills.title)}</p><ul>${c.pills.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
    ${c.note ? `<p class="note">${esc(c.note)}</p>` : ''}
  </section>`;
}).join('');

$('#extras').innerHTML = `<h3>Personaliza tu bebida</h3><div class="extras-grid">${G.extras.map((t) => `
  <div><h4>${esc(t.title)}</h4><ul>${t.items.map(([n, p]) => `<li><span>${esc(n)}</span><span>${money(p)}</span></li>`).join('')}</ul></div>`).join('')}</div>
  ${G.notes.map((n) => `<p class="note">${esc(n)}</p>`).join('')}`;

/* ---------- Barra de categorías: flechas, bordes difuminados y categoría activa ---------- */
const chips = $('#chips');
function chipEdges() {
  const max = chips.scrollWidth - chips.clientWidth, l = chips.scrollLeft > 2, r = chips.scrollLeft < max - 2;
  chips.style.setProperty('--ml', l ? '28px' : '0px');
  chips.style.setProperty('--mr', r ? '28px' : '0px');
  $('#cprev').hidden = !l;
  $('#cnext').hidden = !r;
}
chips.addEventListener('scroll', chipEdges, { passive: true });
addEventListener('resize', chipEdges);
chipEdges();
$('#cprev').onclick = () => chips.scrollBy({ left: -chips.clientWidth * 0.7, behavior: 'smooth' });
$('#cnext').onclick = () => chips.scrollBy({ left: chips.clientWidth * 0.7, behavior: 'smooth' });

// marca la categoría que está a media pantalla y la centra en la barra
const spy = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (!e.isIntersecting) return;
  const a = chips.querySelector(`a[href="#${e.target.id}"]`);
  if (!a || a.classList.contains('active')) return;
  chips.querySelectorAll('.active').forEach((x) => x.classList.remove('active'));
  a.classList.add('active');
  chips.scrollTo({ left: a.offsetLeft - chips.clientWidth / 2 + a.offsetWidth / 2, behavior: 'smooth' });
}), { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('.cat, #extras').forEach((s) => spy.observe(s));

$('#q').addEventListener('input', (e) => {
  const q = norm(e.target.value.trim());
  let any = false;
  document.querySelectorAll('.cat').forEach((sec) => {
    let n = 0;
    sec.querySelectorAll('.item').forEach((li) => { const hit = li.dataset.search.includes(q); li.hidden = !hit; n += hit; });
    sec.hidden = !n; any ||= !!n;
  });
  $('#extras').hidden = !!q;
  $('#empty').hidden = any;
});

/* ---------- Hoja de detalle ---------- */
const sheet = $('#sheet');
let cur = 0;
function show(i) {
  cur = (i + built.length) % built.length;
  const it = built[cur], b = it.build;
  $('#count').textContent = `${cur + 1} / ${built.length}`;
  $('#sh-cat').textContent = it.cat;
  $('#sh-name').textContent = it.name;
  $('#stage').innerHTML = draw(b);
  const [where, extra] = { vaso: ['En el vaso', 'Encima'], taza: ['En la taza', 'Encima'], pizza: ['La base', 'Encima'], stack: ['Por dentro', 'Lo acompaña'] }[b.kind];
  const sw = (c, ice) => `<span class="sw${ice ? ' ice' : ''}" style="background:${c}"></span>`;
  $('#legend').innerHTML = `
    <div><p class="eyebrow">${where}</p><ol>${b.layers.map((l, i) => `<li ${at(i)}><b>${i + 1}</b>${sw(l.c, l.ice)}${esc(l.n)}</li>`).join('')}</ol></div>
    ${b.top.length ? `<div><p class="eyebrow">${extra}</p><ul>${b.top.map((t, j) => `<li ${at(b.layers.length + j)}>${sw(t.c)}${esc(t.n)}</li>`).join('')}</ul></div>` : ''}`;
  $('#sh-desc').textContent = it.desc;
  $('#sh-price').textContent = priceText(it.price);
  $('#sh-order').href = wa(`Hola Gracia, quiero ordenar: ${it.name}`);
}
document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-i]');
  if (!t) return;
  show(+t.dataset.i);
  if (!sheet.open) sheet.showModal();
});
$('#prev').onclick = () => show(cur - 1);
$('#next').onclick = () => show(cur + 1);
$('#close').onclick = () => sheet.close();
$('#stage').onclick = () => show(cur); // repetir la animación
sheet.addEventListener('click', (e) => { if (e.target === sheet) sheet.close(); }); // tocar fuera cierra
