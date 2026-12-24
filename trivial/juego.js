'use strict';
/* La Sobremesa. La tele manda (guarda la partida); los móviles envían respuestas.
   Se hablan por varios servidores públicos de mensajes a la vez: con que funcione uno, basta. */
const $app = document.getElementById('app');
const LOCAL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
const BROKERS = LOCAL ? ['ws://localhost:9001'] : ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt', 'wss://mqtt.eclipseprojects.io:443/mqtt', 'wss://test.mosquitto.org:8081/mqtt'];
const PRE = 'la-sobremesa-26/';
const COL = ['#ff8a1f', '#37b0ff', '#8bd13f', '#ff6fae', '#ffd83d', '#b48bff', '#2fd6b5', '#ff5a4d', '#9be1ff', '#d7a36a', '#c6f04f', '#ffb3c7', '#6f8cff', '#e0e0e0', '#ff9e80', '#5ee07f'];
const OPC = ['#c81e3e', '#1769c2', '#b86a00', '#187a46'];
const CATS = {
  geo: ['Geografía', '#0d5c8c'], esp: ['Cultura de España', '#a8221c'], his: ['Historia', '#7a4a16'], cie: ['Ciencia', '#3b2f95'],
  nat: ['Naturaleza', '#1d6b35'], art: ['Arte y libros', '#8a2470'], cin: ['Cine y tele', '#22252e'], mus: ['Música', '#5b1f9c'],
  dep: ['Deportes', '#0b6e63'], com: ['Comida', '#b04310'], nav: ['Navidad', '#7d1028'], len: ['Refranes y palabras', '#34495e'],
  EMO: ['Emojis', '#0f4c81', 'Adivina la película, el cuento o la serie.'],
  VF: ['¿Verdad o trola?', '#006a75', '¿Verdadero o falso? Cuanto antes, más puntos.'],
  NUM: ['A ojo', '#93480a', 'Escribe un número. Gana quien se acerque más.'],
  MAS: ['La más dicha', '#a3164f', 'Escribe lo mismo que los demás. Si coincides con alguien, puntúas.'],
  MEN: ['La menos dicha', '#214b2f', 'Escribe algo que sea correcto y que no ponga nadie más.'],
  QUI: ['¿Quién de la mesa?', '#6a1b8a', 'Vota a una persona. Puntúas si sale la más votada.'],
  TEL: ['Telepatía', '#8f1d6b', 'Tu pareja y tú tenéis que escribir lo mismo. Sin hablar.'],
  CON: ['¿Cuánto os conocéis?', '#a33a1a', 'Uno contesta sobre sí mismo. El otro adivina qué ha puesto.'],
  DIM: ['Dímelo sin decirlo', '#14507a', 'Uno explica la palabra en voz alta sin decirla. Su pareja la escribe.']
};
const DUO = { TEL: 1, CON: 1, DIM: 1 };
const ECOL = ['#ff8a1f', '#37b0ff', '#8bd13f'];
const PESO = { esp: 3, TEL: 3, CON: 3, DIM: 3, MAS: 3, MEN: 3, QUI: 2, NUM: 2, VF: 1.3, EMO: 1.5 };
const COPA = '<svg viewBox="0 0 60 70"><path d="M8 6h44l-6 56a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4z" fill="#fff"/><path d="M11 26h38l-4 34a3 3 0 0 1-3 3H18a3 3 0 0 1-3-3z" fill="#c81e3e"/><ellipse cx="30" cy="26" rx="19" ry="3.5" fill="#e8506b"/></svg>';

const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const rnd = n => Math.floor(Math.random() * n);
const baraja = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
const uid = () => Math.random().toString(36).slice(2, 10);
const lee = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
const pon = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const miles = (n, u) => u === '' ? String(n) : String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

/* ---------- red ---------- */
function red(sub, alRecibir, alConectar) {
  const vistos = {}; let orden = [];
  const cs = BROKERS.map(u => {
    const c = mqtt.connect(u, { clientId: 'ls_' + uid() + uid(), keepalive: 20, reconnectPeriod: 4000, connectTimeout: 8000, clean: true });
    c.on('connect', () => c.subscribe(PRE + sub, () => alConectar()));
    c.on('error', () => {});
    c.on('message', (t, m) => {
      let d; try { d = JSON.parse(m.toString()); } catch (e) { return; }
      if (!d || vistos[d.mid]) return;
      vistos[d.mid] = 1; orden.push(d.mid);
      if (orden.length > 500) delete vistos[orden.shift()];
      alRecibir(d);
    });
    return c;
  });
  return {
    envia(t, d) { d.mid = uid(); const s = JSON.stringify(d); cs.forEach(c => { if (c.connected) c.publish(PRE + t, s); }); },
    vivo: () => cs.some(c => c.connected)
  };
}

/* ---------- comparar palabras ---------- */
function norma(s) {
  return s.toLowerCase().replace(/ñ/g, '\u0001').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\u0001/g, 'ñ')
    .replace(/[^a-z0-9ñ]+/g, ' ').trim().replace(/^(el|la|los|las|un|una|unos|unas) (?=.)/, '').replace(/ /g, '');
}
function dist(a, b) {
  let p = []; for (let j = 0; j <= b.length; j++) p[j] = j;
  for (let i = 1; i <= a.length; i++) {
    const q = [i];
    for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    p = q;
  }
  return p[b.length];
}
const igual = (a, b) => a === b || a + 's' === b || b + 's' === a || a + 'es' === b || b + 'es' === a || (Math.min(a.length, b.length) >= 7 && dist(a, b) <= 1);
function enLista(w, lista) {
  const L = lista.split(',').map(x => x.split('=').map(norma)), n = norma(w);
  for (const l of L) if (l.indexOf(n) >= 0) return l[0];
  if (n.length >= 5) for (const l of L) if (l.some(x => dist(x, n) <= (n.length >= 9 ? 2 : 1))) return l[0];
  return null;
}

/* ====================================================== TELE */
function tele(nombre) {
  let G = lee('ls_tv');
  if (!G || Date.now() - G.ts > 3 * 36e5) G = null;
  const usadas = lee('ls_usadas') || {};
  if (!G) {
    const cfg = { cats: {}, n: 20, t: 30, pena: 'fin', par: 0 };
    Object.keys(CATS).forEach(k => cfg.cats[k] = 1);
    const abc = 'ABCDEFGHJKLMNPRSTUVWXYZ'; let code = ''; for (let i = 0; i < 5; i++) code += abc[rnd(abc.length)];
    G = { code, s: uid(), n: 0, ph: 'lobby', pl: [], host: null, cfg, qi: -1, deck: [], ans: {}, rv: null };
  }
  // Jugador que proyecta desde su propio móvil: contesta tocando esta misma pantalla, que nunca marca lo elegido
  const LOC = nombre ? 'local' : null; let buf = '', falla = false, x2L = false;
  G.pl = G.pl.filter(p => p.id !== 'local' || LOC);
  if (LOC) {
    const y = G.pl.find(p => p.id === LOC);
    if (y) y.nm = nombre; else if (G.pl.length < 6) G.pl.push({ id: LOC, nm: nombre, c: COL.find(c => !G.pl.some(x => x.c === c)), p: 0, d: 0, x: 1, e: 0 });
  }
  const visto = {}; G.pl.forEach(p => visto[p.id] = Date.now());
  let fin = 0, dur = 0, reloj = null, ultHtml = '';
  const url = location.origin + location.pathname + '?sala=' + G.code;
  const N = red(G.code + '/up', recibe, () => pub());
  const vivo = p => p.id === LOC || Date.now() - (visto[p.id] || 0) < 35000;
  const Q = () => G.deck[G.qi];

  // --- sonido
  let AC = null;
  const abre = () => { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); AC.resume(); } catch (e) {} };
  const nota = (f, t, d, v, ty) => { if (!AC) return; try { const o = AC.createOscillator(), g = AC.createGain(), a = AC.currentTime + t; o.type = ty || 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(v || .15, a); g.gain.exponentialRampToValueAtTime(.001, a + d); o.connect(g); g.connect(AC.destination); o.start(a); o.stop(a + d); } catch (e) {} };
  const son = { ding: () => nota(880 + rnd(5) * 110, 0, .25, .1), tic: () => nota(1200, 0, .05, .08, 'square'), intro: () => [392, 523, 659].forEach((f, i) => nota(f, i * .11, .4)), ok: () => [523, 659, 784, 1047].forEach((f, i) => nota(f, i * .09, .5)), fin: () => [523, 523, 523, 698, 880, 1047, 880, 1047].forEach((f, i) => nota(f, i * .16, .6, .18)) };

  // --- estado
  const parejas = () => !!G.cfg.par && G.pl.length >= 4;
  // En la sala, las parejas salen del orden de la lista: 1.º con 2.º, 3.º con 4.º… (si sobra uno, trío)
  function reparte() { const T = Math.max(1, Math.floor(G.pl.length / 2)); G.pl.forEach((p, i) => { p.e = Math.min(i >> 1, T - 1); }); }
  const eq = e => G.pl.filter(p => p.e === e);
  const colr = p => G.cfg.par && (G.par || G.ph === 'lobby') && p.e != null ? ECOL[p.e] : p.c;
  function marcador() {
    const u = G.par ? [0, 1, 2].filter(e => eq(e).length).map(e => { const m = eq(e); return { nm: m.map(p => p.nm).join(' y '), c: ECOL[e], ids: m.map(p => p.id), p: Math.round(m.reduce((s, p) => s + p.p, 0) / m.length), v: m.some(vivo) }; })
      : G.pl.map(p => ({ nm: p.nm, c: p.c, ids: [p.id], p: p.p, v: vivo(p) }));
    return u.sort((a, b) => b.p - a.p);
  }
  function quita() { G.pl = G.pl.filter(p => p.id === LOC || Date.now() - (visto[p.id] || 0) < 60000 || p.p > 0); }
  // Avanza solo; cualquiera puede adelantar o parar desde su móvil
  let kA = '', tA = null;
  function solo() {
    const k = G.s + G.ph + G.qi + (G.pz ? 'p' : '') + (G.ph === 'review' ? JSON.stringify(G.rv) : ''); if (k === kA) return; kA = k; clearTimeout(tA);
    const ms = { reveal: 11000, rank: 11000, review: 25000 }[G.ph]; if (ms && !G.pz) tA = setTimeout(sigue, ms);
  }
  function pub() {
    if (G.ph === 'lobby') { reparte(); G.par = 0; }
    G.n++; G.ts = Date.now(); pon('ls_tv', G);
    const q = Q(), h = G.pl.find(p => p.id === G.host);
    const o = { s: G.s, n: G.n, ph: G.ph, host: G.host, hv: !!(h && vivo(h)), cfg: G.cfg, qi: G.qi, tot: G.deck.length,
      pl: G.pl.map(p => ({ id: p.id, nm: p.nm, c: colr(p), e: p.e, p: p.p, d: p.d || 0, x: p.x })), par: G.par ? 1 : 0, m: marcador(), si: Object.keys(G.ans),
      left: Math.max(0, fin - Date.now()), dur, pn: G.pn || null, pz: G.pz ? 1 : 0 };
    if (q && G.ph !== 'lobby') o.q = { k: q.k, t: q.t, o: q.o, u: q.u, x2: q.x2, pr: q.pr, w: q.w };
    if (G.ph === 'review' || G.ph === 'reveal') o.rv = G.rv;
    N.envia(G.code + '/st', o);
    solo(); pinta();
  }
  function recibe(m) {
    const id = String(m.id || '').slice(0, 12); if (!id || id === 'local') return;
    const antes = visto[id]; visto[id] = Date.now();
    let p = G.pl.find(x => x.id === id);
    if (m.t === 'join') {
      if (m.nm) {
        const nm = String(m.nm).slice(0, 12);
        if (!p) {
          if (G.pl.length >= 6) { N.envia(G.code + '/st', { s: G.s, n: G.n, lleno: id }); return; }
          const c = COL.find(c => !G.pl.some(x => x.c === c)) || COL[0];
          p = { id, nm, c, p: 0, d: 0, x: 1 }; if (G.ph !== 'lobby') p.e = [0, 1, 2].filter(e => eq(e).length).sort((a, b) => eq(a).length - eq(b).length)[0] || 0; G.pl.push(p); son.ding();
          if (!G.host) G.host = id;
        } else p.nm = nm;
      }
      return pub();
    }
    if (!p) return pub();
    if (m.t === 'ping') { if (!antes || Date.now() - antes > 35000 || m.n !== G.n) pub(); return; }
    if (m.t === 'ans') return anota(p, m);
    if (m.t === 'cmd') manda(m);
  }
  function anota(p, m) {
    const id = p.id;
    if (G.ph === 'ask' && m.q === G.qi && !G.ans[id]) {
      const q = Q(), a = typeof m.a === 'string' ? m.a.slice(0, 40).trim() : m.a;
      if (a === '' || a == null) return;
      if (q.k === 'NUM' && !isFinite(a)) return;
      if (q.k === 'DIM' && (q.pr[p.e] === id || !igual(norma(String(a)), norma(q.w[p.e])))) return;
      const x = m.x && p.x ? 1 : 0; if (x) p.x = 0;
      G.ans[id] = { a, l: Math.max(0, fin - Date.now()) / dur, x };
      son.ding();
      if (G.pl.filter(vivo).every(y => G.ans[y.id] || (q.k === 'DIM' && (q.pr[y.e] === y.id || eq(y.e).some(z => G.ans[z.id]))))) cierra(); else pub();
      return true;
    }
  }
  function manda(m) {
    if (m.c === 'cfg' && G.ph === 'lobby') {
      if (m.cat && CATS[m.cat]) { if (G.cfg.cats[m.cat]) { if (Object.keys(G.cfg.cats).length > 1) delete G.cfg.cats[m.cat]; } else G.cfg.cats[m.cat] = 1; }
      if ([10, 20, 30].indexOf(m.n) >= 0) G.cfg.n = m.n;
      if ([12, 20, 30].indexOf(m.tm) >= 0) G.cfg.t = m.tm;
      if (['fin', 'cada'].indexOf(m.pena) >= 0) G.cfg.pena = m.pena;
      if (m.par === 0 || m.par === 1) G.cfg.par = m.par;
      if (m.mez) G.pl = baraja(G.pl);
      if (m.ca && m.cb) { const i = G.pl.findIndex(p => p.id === m.ca), j = G.pl.findIndex(p => p.id === m.cb); if (i >= 0 && j >= 0) { const t = G.pl[i]; G.pl[i] = G.pl[j]; G.pl[j] = t; } }
      return pub();
    }
    if (m.c === 'val' && G.ph === 'review') { const g = G.rv.g[m.i]; if (g) g.ok = !g.ok; return pub(); }
    if (m.c === 'une' && G.ph === 'review') { const a = G.rv.g[m.a], b = G.rv.g[m.b]; if (a && b && a !== b) { b.ids = b.ids.concat(a.ids); b.ok = a.ok || b.ok; G.rv.g.splice(m.a, 1); G.rv.g.sort((x, y) => y.ids.length - x.ids.length); } return pub(); }
    if (m.c === 'pz') { if (G.ph === 'reveal' || G.ph === 'rank' || G.ph === 'review') { G.pz = !G.pz; pub(); } return; }
    if (m.c === 'sal') { if (G.ph !== 'lobby') acaba(); return; }
    if (m.c === 'sig' && (m.ph == null || (m.ph === G.ph && m.q === G.qi))) sigue();
  }
  function sigue() {
    G.pz = 0;
    if (G.ph === 'lobby') empieza();
    else if (G.ph === 'intro') pregunta();
    else if (G.ph === 'ask') cierra();
    else if (G.ph === 'review') puntuaPalabras();
    else if (G.ph === 'reveal') { if (G.qi + 1 >= G.deck.length) acaba(); else if ((G.qi + 1) % 5 === 0) { G.ph = 'rank'; pena(G.cfg.pena === 'cada'); pub(); } else intro(); }
    else if (G.ph === 'rank') intro();
    else if (G.ph === 'end') { G.ph = 'lobby'; G.qi = -1; G.ans = {}; G.pl.forEach(p => { p.p = 0; p.d = 0; p.x = 1; }); quita(); if (!G.pl.some(p => p.id === G.host)) G.host = G.pl.length ? G.pl[0].id : null; pub(); }
  }
  // --- mazo
  function saca(k) {
    const us = usadas[k] = usadas[k] || [];
    const src = { VF: () => VF.split('\n'), NUM: () => NUM.split('\n'), MAS: () => MAS.split('\n'), MEN: () => MENOS, QUI: () => QUIEN.split('\n'), EMO: () => EMOJI.split('\n'), TEL: () => MAS.split('\n'), CON: () => CONOCES.split('\n'), DIM: () => DESCRIBE.split('\n') };
    const L = src[k] ? src[k]() : TRIVIA[k].split('\n');
    let lib = L.map((_, i) => i).filter(i => us.indexOf(i) < 0);
    if (!lib.length) { us.length = 0; lib = L.map((_, i) => i); }
    const i = lib[rnd(lib.length)]; us.push(i); const e = L[i];
    if (k === 'MEN') return { k, t: e[0], li: e[1] };
    if (k === 'MAS' || k === 'TEL') return { k, t: e };
    if (k === 'CON') return { k, t: e.split('|')[0], o: e.split('|').slice(1) };
    if (k === 'DIM') return { k, t: 'Uno describe, el otro escribe', w: [e, saca1(k), saca1(k)] };
    if (k === 'QUI') return { k, t: '¿Quién ' + e + '?' };
    const p = e.split('|');
    if (k === 'VF') return { k, t: p[0], o: ['Verdad', 'Trola'], ok: p[1] === 'V' ? 0 : 1, info: p[2] };
    if (k === 'NUM') return { k, t: p[0], v: +p[1], u: p[2], info: p[3] };
    let malas = p.slice(2);
    if (k === 'EMO') malas = baraja(L.filter(x => x !== e)).slice(0, 3).map(x => x.split('|')[1]);
    const o = baraja([p[1]].concat(malas));
    return { k, t: p[0], o, ok: o.indexOf(p[1]) };
  }
  function saca1(k) { const us = usadas[k], L = DESCRIBE.split('\n'); let l = L.map((_, i) => i).filter(i => us.indexOf(i) < 0); if (!l.length) { us.length = 0; l = L.map((_, i) => i); } const i = l[rnd(l.length)]; us.push(i); return L[i]; }
  function empieza() {
    if (!G.pl.length || (G.cfg.par && G.pl.length < 4)) return;
    G.par = parejas();
    G.s = uid(); G.n = 0; G.pl.forEach(p => { p.p = 0; p.d = 0; p.x = 1; });
    let ks = Object.keys(G.cfg.cats).filter(k => G.par || !DUO[k]); if (!ks.length) ks = Object.keys(CATS).filter(k => !DUO[k]); if (G.pl.length < 3) { const f = ks.filter(k => k !== 'QUI'); if (f.length) ks = f; }
    G.deck = []; let ult = null;
    // Reparte por turnos según peso: así salen todas las pruebas y no solo preguntas de saber
    const debe = {}; ks.forEach(k => debe[k] = Math.random());
    while (G.deck.length < G.cfg.n) {
      ks.forEach(k => debe[k] += PESO[k] || 1);
      const k = ks.slice().sort((a, b) => debe[b] - debe[a]).find(k => k !== ult || ks.length === 1);
      debe[k] -= ks.reduce((s, x) => s + (PESO[x] || 1), 0); ult = k; G.deck.push(saca(k));
    }
    G.deck[G.deck.length - 1].x2 = 1; pon('ls_usadas', usadas);
    G.qi = -1; intro();
  }
  function intro() { G.qi++; G.ph = 'intro'; G.ans = {}; G.rv = null; G.pn = null; buf = ''; falla = false; x2L = false;
    if (Q().k === 'CON' || Q().k === 'DIM') { G.tu = (G.tu || 0) + 1; Q().pr = [0, 1, 2].map(e => { let m = eq(e); if (Q().k === 'DIM' && m.length > 1) m = m.filter(p => p.id !== LOC); return m.length ? m[G.tu % m.length].id : null; }); }
    son.intro(); pub(); clearTimeout(reloj); const s = G.s, i = G.qi; reloj = setTimeout(() => { if (G.ph === 'intro' && G.qi === i && G.s === s) pregunta(); }, DUO[Q().k] ? 8000 : CATS[Q().k][2] ? 5000 : 2800); }
  function pregunta() { clearTimeout(reloj); const k = Q().k; dur = 1000 * (G.cfg.t + (k === 'MAS' || k === 'MEN' || k === 'TEL' ? 15 : k === 'DIM' ? 40 : k === 'CON' ? 5 : k === 'NUM' ? 8 : 0)); fin = Date.now() + dur; G.ph = 'ask'; pub(); }
  const suma = (id, n) => { const p = G.pl.find(x => x.id === id); if (!p) return; const a = G.ans[id]; p.d = Math.round(n * (Q().x2 ? 2 : 1) * (a && a.x ? 2 : 1)); p.p += p.d; };
  function cierra() {
    fin = 0; const q = Q(), ids = Object.keys(G.ans); G.pl.forEach(p => p.d = 0);
    if (q.k === 'MAS' || q.k === 'MEN') {
      const g = [];
      ids.forEach(id => {
        const w = String(G.ans[id].a); let n = norma(w) || w, ok = true;
        if (q.li) { const c = enLista(w, q.li); if (c) n = c; else ok = false; }
        const y = g.find(x => q.li && (ok || x.ok) ? x.n === n : igual(x.n, n));
        if (y) y.ids.push(id); else g.push({ w, n, ids: [id], ok });
      });
      g.sort((a, b) => b.ids.length - a.ids.length);
      G.rv = { g, li: q.li ? 1 : 0 }; G.ph = 'review';
      if (!g.length) return puntuaPalabras();
      return pub();
    }
    G.ph = 'reveal';
    if (DUO[q.k]) {
      G.rv = { tm: [0, 1, 2].filter(e => eq(e).length).map(e => {
        const m = eq(e), dado = m.filter(p => G.ans[p.id]), pr = q.pr && q.pr[e]; let ok = false, txt = [];
        if (q.k === 'DIM') { ok = dado.length > 0; const l = ok ? G.ans[dado[0].id].l : 0; if (ok) m.forEach(p => suma(p.id, 500 + 500 * l)); txt = [q.w[e], ok ? 'Acertado' : 'No ha habido manera']; }
        else if (q.k === 'CON') {
          const a = G.ans[pr], otros = m.filter(p => p.id !== pr && G.ans[p.id]), bien = a ? otros.filter(p => G.ans[p.id].a === a.a) : [];
          ok = bien.length > 0; bien.forEach(p => suma(p.id, 1000)); if (ok) suma(pr, 1000);
          txt = [a && q.o[a.a] || 'Sin respuesta', otros.map(p => p.nm + ' dijo: ' + q.o[G.ans[p.id].a]).join('. ') || 'Nadie ha adivinado'];
          return { e, t: (G.pl.find(p => p.id === pr) || {}).nm + ': ' + txt[0], b: txt[1], ok };
        } else {
          const W = dado.map(p => norma(String(G.ans[p.id].a))), c = dado.filter((p, i) => W.some((w, j) => j !== i && igual(w, W[i])));
          ok = c.length > 0; c.forEach(p => suma(p.id, 1000)); txt = [dado.map(p => G.ans[p.id].a).join(' / ') || 'Sin respuesta', ok ? 'Telepatía pura' : 'Interferencias'];
        }
        return { e, t: txt[0], b: m.map(p => p.nm).join(' y ') + '. ' + txt[1], ok };
      }) };
    } else if (q.k === 'NUM') {
      const r = ids.map(id => ({ id, a: +G.ans[id].a, e: Math.abs(+G.ans[id].a - q.v) })).sort((a, b) => a.e - b.e);
      const es = r.map(x => x.e).filter((x, i, a) => a.indexOf(x) === i), np = G.pl.length;
      r.forEach(x => { const i = es.indexOf(x.e); suma(x.id, (i === 0 ? 1000 : i === 1 && np > 3 ? 600 : i === 2 && np > 5 ? 300 : 0) + (x.e === 0 ? 500 : 0)); });
      G.rv = { v: q.v, info: q.info, r: r.map(x => ({ id: x.id, a: x.a })) };
    } else if (q.k === 'QUI') {
      const v = {}; ids.forEach(id => { const a = G.ans[id].a; (v[a] = v[a] || []).push(id); });
      const max = Math.max.apply(null, [0].concat(Object.keys(v).map(k => v[k].length)));
      Object.keys(v).forEach(k => { if (v[k].length === max && max > 1) v[k].forEach(id => suma(id, 800)); });
      G.rv = { v: Object.keys(v).map(k => ({ id: k, ids: v[k], top: v[k].length === max })).sort((a, b) => b.ids.length - a.ids.length) };
    } else {
      ids.forEach(id => { if (G.ans[id].a === q.ok) suma(id, 500 + 500 * G.ans[id].l); });
      G.rv = { ok: q.ok, info: q.info, por: q.o.map((_, i) => ids.filter(id => G.ans[id].a === i)) };
    }
    son.ok(); pub();
  }
  function puntuaPalabras() {
    const q = Q(), g = G.rv.g.filter(x => x.ok); G.pl.forEach(p => p.d = 0);
    if (q.k === 'MAS') { const max = Math.max.apply(null, [0].concat(g.map(x => x.ids.length))); g.forEach(x => { const l = x.ids.length; x.top = l === max && l > 1; if (l > 1) x.ids.forEach(id => suma(id, x.top ? 1000 : 500)); }); }
    else g.forEach(x => { const l = x.ids.length; x.top = l === 1; x.ids.forEach(id => suma(id, l === 1 ? 1000 : l === 2 ? 500 : l === 3 ? 250 : 100)); });
    G.ph = 'reveal'; son.ok(); pub();
  }
  function pena(si) {
    G.pn = null; const v = marcador().filter(u => u.v); if (!si || v.length < 2) return;
    const min = v[v.length - 1].p; if (v[0].p === min) return;
    G.pn = { ids: v.filter(u => u.p === min).reduce((a, u) => a.concat(u.ids), []) };
  }
  function acaba() { clearTimeout(reloj); G.ph = 'end'; pena(true); son.fin(); pub(); }

  // --- dibujo
  const nm = id => { const p = G.pl.find(x => x.id === id); return p ? esc(p.nm) : '—'; };
  const nms = ids => ids.map(nm).join(', ');
  function luces() {
    const n = Math.max(G.pl.length, 1), y = x => 1.6 + 2.6 * Math.sin(Math.PI * ((x / 100 * 3) % 1));
    let d = 'M0 1.6'; for (let x = 1; x <= 100; x++) d += 'L' + x + ' ' + y(x).toFixed(2);
    let h = '<path d="' + d + '" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width=".22"/>';
    G.pl.forEach((p, i) => {
      const x = (i + .5) * 100 / n, yy = y(x), enc = G.ph === 'ask' ? G.ans[p.id] || (Q().k === 'DIM' && eq(p.e).some(z => G.ans[z.id])) : true;
      h += '<g opacity="' + (vivo(p) ? 1 : .35) + '"><rect x="' + (x - .5) + '" y="' + (yy - .1) + '" width="1" height="1" rx=".2" fill="#2a0a10"/>' +
        (enc ? '<ellipse cx="' + x + '" cy="' + (yy + 2.5) + '" rx="2.6" ry="2.9" fill="' + colr(p) + '" opacity=".3"/>' : '') +
        '<path class="bul" d="M' + (x - .6) + ' ' + (yy + .9) + 'c-1.5 1.5-.9 3.5.6 3.9c1.5-.4 2.1-2.4.6-3.9z" fill="' + (enc ? colr(p) : 'rgba(0,0,0,.35)') + '" stroke="' + colr(p) + '" stroke-width=".18"/>' +
        '<text x="' + x + '" y="' + (yy + 6.5) + '"' + (n > 10 ? ' style="font-size:1.2px"' : '') + '>' + esc(p.nm) + '</text></g>';
    });
    return '<svg class="luces" viewBox="0 0 100 11" preserveAspectRatio="none">' + h + '</svg>';
  }
  function tabla() {
    const o = marcador(), m = Math.max(1, o.length ? o[0].p : 1);
    return '<div class="rank' + (G.par ? ' duo' : '') + '">' + o.map(p => '<div class="fila"><span class="pos">' + (1 + o.filter(x => x.p > p.p).length) + '</span><span class="nom">' + esc(p.nm) + '</span><span class="tub"><i style="width:' + (100 * p.p / m) + '%;background:' + p.c + '"></i></span><span class="pts">' + miles(p.p) + '</span></div>').join('') + '</div>';
  }
  function htmlPena(cl) {
    if (!G.pn) return '';
    return '<div class="' + cl + '">' + COPA + '<div>Chupito para ' + G.pn.ids.map(nm).join(' y ') + '<small>Niños y conductores, de mosto.</small></div></div>';
  }
  const bt = (a, t, c) => '<div class="tb ' + (c || '') + '" data-l="' + a + '">' + t + '</div>';
  function teclado(num) {
    const f = num ? ['12345', '67890'] : ['qwertyuiop', 'asdfghjklñ', 'zxcvbnm'];
    return '<div class="tec">' + f.map((x, i) => '<div>' + x.split('').map(c => bt('t' + c, c)).join('') + (!num && i === 2 ? bt('t ', 'espacio', 'esp') : '') + (i === f.length - 1 ? bt('borra', 'Borrar', 'med') : '') + '</div>').join('') + '<div><span class="pun">' + (buf ? '●'.repeat(Math.min(buf.length, 24)) : falla ? 'No es. Prueba otra.' : 'Escribe aquí: solo se ven puntos') + '</span>' + bt('envia', 'Enviar', 'or med') + '</div></div>';
  }
  function zonaLocal() {
    const q = Q(), p = G.pl.find(x => x.id === LOC); if (!p) return '';
    if (q.k === 'DIM' && (q.pr[p.e] === LOC || eq(p.e).some(z => G.ans[z.id]))) return '';
    if (q.k === 'QUI') return '<div class="votos">' + G.pl.map(x => bt('v' + x.id, esc(x.nm))).join('') + '</div>';
    return G.ans[LOC] ? '' : teclado(q.k === 'NUM');
  }
  // La respuesta del que proyecta entra aquí. A propósito, no hay ninguna señal de qué ha tocado.
  function toca(a) {
    const q = Q(), p = G.pl.find(x => x.id === LOC); if (!p) return;
    if (a === 'sig') return sigue();
    if (a === 'par') return manda({ c: 'cfg', par: G.cfg.par ? 0 : 1 });
    if (a[0] === 'g' && G.ph === 'review') return manda({ c: 'val', i: +a.slice(1) });
    if (G.ph !== 'ask' || G.ans[LOC]) return;
    const da = v => anota(p, { q: G.qi, a: v, x: x2L ? 1 : 0 });
    if (a === 'x2') { x2L = !x2L; return pinta(); }
    if (a[0] === 'r') return da(+a.slice(1));
    if (a === 'borra') { buf = buf.slice(0, -1); return pinta(); }
    if (a === 'envia') {
      const v = buf.trim(); if (!v) return; da(q.k === 'NUM' ? +v : v);
      if (G.ph === 'ask' && !G.ans[LOC]) { buf = ''; falla = true; pinta(); } return;
    }
    if (a[0] === 'v') return da(a.slice(1));
    if (a[0] === 't' && buf.length < 40) { buf += a[1]; falla = false; pinta(); }
  }
  if (LOC) $app.addEventListener('pointerdown', e => { const t = e.target.closest('[data-l]'); if (t) { e.preventDefault(); abre(); toca(t.dataset.l); } });
  function cabecera() { const q = Q(); return '<div class="cab"><span>' + CATS[q.k][0] + (q.x2 ? ' · puntos dobles' : '') + '</span><span>' + (LOC && G.ph === 'ask' && !G.ans[LOC] && (G.pl.find(x => x.id === LOC) || {}).x ? bt('x2', x2L ? 'Comodín puesto' : 'Comodín ×2', 'peq') : '') + (LOC && (G.ph === 'reveal' || G.ph === 'review') ? bt('sig', G.ph === 'review' ? 'Dar los puntos' : 'Siguiente', 'peq') : '') + (G.pz ? 'En pausa · ' : '') + (G.qi + 1) + ' de ' + G.deck.length + '</span></div>'; }
  function pinta() {
    const q = Q(); let h = '', bg = '#7d1028';
    if (q && G.ph !== 'lobby' && G.ph !== 'end' && G.ph !== 'rank') bg = CATS[q.k][1];
    if (G.ph === 'lobby') {
      const r = qrcode(0, 'M'); r.addData(url); r.make();
      h = '<div class="lobby"><div><h1>La<br>Sobremesa</h1><p>' + (G.pl.length ? (G.pl.length === 1 ? 'Ya hay 1 en la mesa. ' : 'Ya sois ' + G.pl.length + ' en la mesa. ') + 'Cuando estéis todos, cualquiera pulsa Empezar.' + (G.cfg.par ? '</p><p><b>' + (G.pl.length < 4 ? 'Para jugar por parejas hacen falta 4.' : [0, 1, 2].filter(e => eq(e).length).map(e => '<span style="color:' + ECOL[e] + '">' + eq(e).map(p => esc(p.nm)).join(' y ') + '</span>').join('<br>')) + '</b>' : '</p><p><b>Todos contra todos: cada uno suma sus puntos.</b>') : '1. Abre la cámara del móvil y apunta a este código.<br>2. Pon tu nombre.<br>3. Cuando estéis todos, pulsad Empezar.') + '</p><p class="dir">' + esc(url.replace(/^https?:\/\//, '').replace(/\?.*/, '')) + '</p>' + (LOC ? '<div class="bl">' + bt('sig', 'Empezar', 'or') + bt('par', G.cfg.par ? 'Cambiar a todos contra todos' : 'Cambiar a parejas') + '</div>' : '') + '</div><div class="qr">' + r.createSvgTag({ cellSize: 4, margin: 0, scalable: true }) + '<strong>' + G.code + '</strong></div></div>';
    } else if (G.ph === 'intro') {
      h = '<div class="intro' + (q.x2 ? ' x2' : '') + '"><h1>' + CATS[q.k][0] + '</h1><p>' + (q.x2 ? 'Última pregunta: puntos dobles. ' : '') + (CATS[q.k][2] || 'Cuanto antes aciertes, más puntos.') + '</p></div>';
    } else if (G.ph === 'ask' || (G.ph === 'reveal' && q.o && q.k !== 'CON')) {
      const rv = G.ph === 'reveal' ? G.rv : null;
      h = cabecera() + '<div class="preg' + (q.k === 'EMO' ? ' e' : q.t.length > 75 ? ' l' : '') + (LOC && !rv ? ' loc' : '') + '">' + esc(q.t.replace('{X}', q.pr ? 'esta persona' : 'tu pareja')) + '</div>';
      if (q.k === 'CON' && !rv) h += '<div class="dato" style="margin:0 0 1.4rem">Contestan sobre sí mismos: ' + q.pr.filter(Boolean).map(nm).join(', ') + '. Sus parejas adivinan.</div>';
      if (rv && rv.info) h += '<div class="dato" style="margin-bottom:1.6rem">' + esc(rv.info) + '</div>';
      if (q.o) h += '<div class="ops">' + q.o.map((o, i) => '<div class="op' + (rv ? (i === rv.ok ? ' si' : ' no') : '') + '"' + (LOC && !rv ? ' data-l="r' + i + '"' : '') + '><b style="background:' + OPC[i] + '">' + 'ABCD'[i] + '</b><span>' + esc(o) + '</span>' + (rv ? '<span class="quien">' + nms(rv.por[i]) + '</span>' : '') + '</div>').join('') + '</div>';
      else h += '<div class="dato">' + (q.k === 'DIM' ? 'Describen: ' + q.pr.filter(Boolean).map(nm).join(', ') + '. Prohibido decir la palabra o parte de ella.' : q.k === 'TEL' ? 'Los dos lo mismo, sin hablar.' : q.k === 'QUI' ? 'Votad en el móvil.' : 'Escribidlo en el móvil. Sin chivar.') + '</div>' + (LOC ? zonaLocal() : '');
      if (!rv) h += '<div class="barra"><i id="br"></i></div>';
    } else if (G.ph === 'review' || G.ph === 'reveal') {
      h = cabecera() + '<div class="preg l" style="flex:none">' + esc(q.t.replace('{X}', 'tu pareja')) + '</div>';
      if (G.rv.tm) h += '<div class="grupos">' + G.rv.tm.map(x => '<div class="gr eqp' + (x.ok ? ' top' : '') + '" style="border-color:' + ECOL[x.e] + '">' + esc(x.t) + '<small>' + esc(x.b) + '</small></div>').join('') + '</div>';
      else if (q.k === 'NUM') h += '<div class="grande" style="margin-top:2rem">' + miles(G.rv.v, q.u) + (q.u ? ' <span style="font-size:4rem">' + q.u + '</span>' : '') + '</div><div class="dato">' + esc(G.rv.info || '') + '</div><div class="grupos">' + G.rv.r.map((x, i) => '<div class="gr' + (x.a === G.rv.r[0].a ? ' top' : '') + '">' + miles(x.a, q.u) + '<small>' + nm(x.id) + '</small></div>').join('') + '</div>';
      else if (q.k === 'QUI') h += '<div class="grupos">' + G.rv.v.map(x => '<div class="gr' + (x.top ? ' top' : '') + '">' + nm(x.id) + '<small>' + x.ids.length + (x.ids.length === 1 ? ' voto: ' : ' votos: ') + nms(x.ids) + '</small></div>').join('') + '</div>';
      else h += '<div class="grupos">' + (G.rv.g.map((x, i) => '<div' + (LOC && G.ph === 'review' ? ' data-l="g' + i + '"' : '') + ' class="gr' + (x.ok ? '' : ' mal') + (G.ph === 'reveal' && x.ok && x.top ? ' top' : '') + '">' + esc(x.w) + '<small>' + nms(x.ids) + '</small></div>').join('') || '<div class="gr">Nadie ha contestado</div>') + '</div>' + (G.ph === 'review' ? '<div class="dato">¿Alguna no vale? ' + (LOC ? 'Tócala aquí o en cualquier móvil.' : 'Cualquiera puede tacharla desde su móvil.') + '</div>' : '');
    } else if (G.ph === 'rank') h = '<div class="cab"><span>Así va la cosa</span><span>' + (G.qi + 1) + ' de ' + G.deck.length + '</span></div>' + tabla() + htmlPena('penaR');
    else if (G.ph === 'end') { const o = marcador(), g = o.filter(p => p.p === o[0].p); h = '<div class="fin' + (G.par ? ' dos' : '') + '"><div class="gana"><h1>' + (g.length > 1 || G.par ? 'Ganan ' : 'Gana ') + g.map(p => esc(p.nm)).join(' y ') + '</h1>' + htmlPena('pena') + '</div>' + tabla() + '</div>'; }
    if (LOC && (G.ph === 'rank' || G.ph === 'end')) h += '<div class="pie">' + bt('sig', G.ph === 'end' ? 'Otra partida' : 'Seguir', 'peq') + '</div>';
    if (LOC) h += '<div class="gira"><p>Gira el móvil para que se vea en grande en la tele.</p></div>';
    h = '<div class="tv' + (LOC ? ' conloc' : '') + '">' + luces() + h + (N.vivo() ? '' : '<div class="aviso">Conectando… Si esto no desaparece en 20 segundos, revisa el wifi o recarga.</div>') + '</div>';
    if (h !== ultHtml) { $app.innerHTML = ultHtml = h; document.body.style.backgroundColor = bg; }
    medir(); tictac();
  }
  let ultS = -1;
  function tictac() {
    const b = document.getElementById('br'); if (!b || G.ph !== 'ask') return;
    const l = Math.max(0, fin - Date.now()), s = Math.ceil(l / 1000);
    b.style.transform = 'scaleX(' + (l / dur) + ')';
    if (s !== ultS) { ultS = s; if (s <= 5 && s > 0) son.tic(); }
    if (!l) cierra();
  }
  function medir() { document.documentElement.style.fontSize = Math.min(innerWidth / 100, innerHeight / 56.25) + 'px'; }
  addEventListener('resize', medir);
  addEventListener('keydown', e => { abre(); if (e.key === 'Enter' || e.key === ' ') { if (e.repeat) return; e.preventDefault(); sigue(); } });
  addEventListener('click', abre); abre();
  setInterval(tictac, 100);
  setInterval(() => { if (G.ph === 'lobby') { const n = G.pl.length; quita(); if (!G.pl.some(p => p.id === G.host)) G.host = G.pl.length ? G.pl[0].id : null; if (n !== G.pl.length) return pub(); } pinta(); }, 4000);
  try { if (navigator.wakeLock) navigator.wakeLock.request('screen').catch(() => {}); } catch (e) {}
  // si la tele se recarga a mitad, la pregunta vuelve a empezar
  if (G.ph === 'ask' || G.ph === 'intro') { G.ans = {}; pregunta(); } else pub();
}

/* ====================================================== MÓVIL */
function movil(code) {
  let yo = lee('ls_yo') || {}; if (!yo.id) yo = { id: uid(), nm: '' };
  let S = null, dentro = lee('ls_sala') === code && yo.nm, enviado = null, x2 = false, une = -1, fin = 0, ult = '', ultQ = '', oido = 0, lleno = false, cam = '', mal = '', mas = false, ay = false;
  const N = red(code + '/st', d => {
    oido = Date.now();
    if (d.lleno) { if (d.lleno === yo.id) { lleno = true; pinta(); } return; } lleno = lleno && !(d.pl || []).some(p => p.id === yo.id);
    if (S && S.s === d.s && d.n < S.n) return;
    const kq = d.s + d.qi + d.ph; if (kq !== ultQ) { ultQ = kq; une = -1; if (d.ph === 'intro' || d.ph === 'lobby') { enviado = null; x2 = false; mal = ''; cam = ''; } if (d.ph !== 'intro' && d.ph !== S_ph()) vibra(d.ph === 'ask' ? 60 : 20); }
    S = d; fin = Date.now() + d.left; pinta();
  }, () => { manda(dentro ? { t: 'join', nm: yo.nm } : { t: 'join' }); });
  const S_ph = () => S && S.ph;
  const vibra = n => { try { if (navigator.vibrate) navigator.vibrate(n); } catch (e) {} };
  const manda = o => { o.id = yo.id; N.envia(code + '/up', o); };
  const mio = () => S && S.pl.find(p => p.id === yo.id);
  const nm = id => { const p = S.pl.find(x => x.id === id); return p ? esc(p.nm) : '—'; };
  const b = (cl, act, txt, st) => '<button class="' + cl + '" data-a="' + esc(act) + '"' + (st ? ' style="' + st + '"' : '') + '>' + txt + '</button>';
  function pinta() {
    let h = '', bg = '#7d1028'; const p = mio();
    if (!dentro) h = '<div class="cen"><h1>La Sobremesa</h1><p>Sala ' + esc(code) + '. ¿Cómo te llamas?</p><form id="fn"><input id="nm" maxlength="12" autocomplete="off" placeholder="Tu nombre" value="' + esc(yo.nm || '') + '"><button class="b c or">Sentarme a la mesa</button></form><p class="chico">Usa solo un nombre o un mote: las respuestas pasan por un servicio público de internet.</p></div>';
    else if (lleno) h = '<div class="cen"><h2>La mesa está completa</h2><p>Caben 6 jugadores. Juega en equipo con alguien desde su móvil.</p></div>';
    else if (!S || !p) h = '<div class="cen"><h2>Buscando la mesa…</h2><p>Comprueba que la tele tiene el juego abierto y que el código es ' + esc(code) + '.</p>' + b('b sec c', 'otro', 'Cambiar de sala') + '</div>';
    else {
      const q = S.q; if (q && ['lobby', 'rank', 'end'].indexOf(S.ph) < 0) bg = CATS[q.k][1];
      const tm = S.par ? S.m.find(u => u.ids.indexOf(yo.id) >= 0) : null, pts = tm ? tm.p : p.p, comp = S.pl.filter(x => x.e === p.e && x.id !== yo.id).map(x => esc(x.nm)).join(' y ');
      h = '<div class="top"><span><i style="background:' + p.c + '"></i>' + esc(p.nm) + (tm && comp ? ' con ' + comp : '') + '</span><span>' + miles(pts) + ' puntos</span></div>';
      const sig = t => b('b c or', 'sig', t);
      if (S.ph === 'lobby') {
        {
          const c = S.cfg;
          h += '<h2 style="margin-top:8px">Ya estás en la mesa</h2><p>' + (S.pl.length === 1 ? 'Estás tú solo de momento.' : 'Sois ' + S.pl.length + ' en la mesa.') + ' Cuando salgan todos en la tele, que uno pulse Empezar.</p>' + (c.par && S.pl.length < 4 ? '<p><b>Para parejas hacen falta 4 jugadores.</b></p>' : b('b c or', 'sig', 'Empezar')) +
            '<label>Modo de juego</label><div class="chips">' + b(c.par ? '' : 'on', 'par:0', 'Todos contra todos') + b(c.par ? 'on' : '', 'par:1', 'Por parejas') + '</div>' +
            (c.par && S.pl.length >= 4 ? '<p class="chico">' + (cam ? 'Toca a la persona con la que se cambia.' : 'Las parejas van por colores. Toca a dos personas para intercambiarlas.') + '</p>' + S.pl.map(x => b('b sec' + (cam === x.id ? ' on' : ''), 'cam:' + x.id, '<em style="background:' + x.c + '">&nbsp;</em>' + esc(x.nm))).join('') + b('b sec c', 'mez', 'Barajar parejas') : '') +
            b('b sec c', 'ay', ay ? 'Ocultar ayuda' : '¿Cómo se juega?') + (ay ? '<ol class="pasos"><li>Mira la pregunta en la tele y contesta en tu móvil. Nadie ve lo que marcas hasta el final.</li><li>Las preguntas pasan solas. Si tenéis prisa, cualquiera pulsa Siguiente.</li><li>En las de escribir, cualquiera puede tachar una respuesta que no valga.</li><li>Tienes un comodín por partida: esa pregunta te vale doble.</li></ol>' : '') +
            b('b sec c', 'mas', mas ? 'Ocultar opciones' : 'Más opciones (temas, tiempo, chupito)') + (!mas ? '' :
            '<label>Pruebas</label><div class="chips">' + Object.keys(CATS).reverse().filter(k => c.par || !DUO[k]).map(k => b(c.cats[k] ? 'on' : '', 'cat:' + k, CATS[k][0])).join('') + '</div>' +
            '<label>Preguntas</label><div class="chips">' + [10, 20, 30].map(n => b(c.n === n ? 'on' : '', 'n:' + n, n)).join('') + '</div>' +
            '<label>Tiempo para contestar</label><div class="chips">' + [[12, 'Rápido'], [20, 'Normal'], [30, 'Con calma']].map(x => b(c.t === x[0] ? 'on' : '', 'tm:' + x[0], x[1])).join('') + '</div>' +
            '<label>El que pierde</label><div class="chips">' + [['fin', 'Chupito al final'], ['cada', 'Chupito cada 5']].map(x => b(c.pena === x[0] ? 'on' : '', 'pena:' + x[0], x[1])).join('') + '</div>');
        }
      } else if (S.ph === 'intro') h += '<div class="cen"><h1>' + CATS[q.k][0] + '</h1><p>' + (CATS[q.k][2] || 'Cuanto antes aciertes, más puntos.') + '</p>' + (q.pr ? '<p><b>' + (q.pr[p.e] === yo.id ? (q.k === 'DIM' ? 'Te toca describir.' : 'Te toca contestar sobre ti.') : (q.k === 'DIM' ? 'Te toca escribir.' : 'Te toca adivinar a ' + nm(q.pr[p.e]) + '.')) + '</b></p>' : '') + '</div>' + sig('Entendido, vamos');
      else if (S.ph === 'ask') {
        h += '<div class="bar"><i id="br"></i></div>';
        if (S.si.indexOf(yo.id) >= 0) h += '<div class="cen"><h1>Enviado</h1><p>A ver qué ponen los demás.</p></div>';
        else if (q.k === 'DIM' && S.pl.some(x => x.e === p.e && S.si.indexOf(x.id) >= 0)) h += '<div class="cen"><h1>¡Acertada!</h1><p>Ahora, a distraer a los demás.</p></div>';
        else if (q.k === 'DIM' && q.pr[p.e] === yo.id) h += '<div class="cen"><p>Describe en voz alta, sin decirla:</p><h1 style="margin-top:10px">' + esc(q.w[p.e]) + '</h1><p>Ni la palabra, ni parte de ella, ni en otro idioma.</p></div>';
        else {
          const T = q.k === 'CON' ? (q.pr[p.e] === yo.id ? 'Sobre ti: ' + q.t.replace('{X}', p.nm) : q.t.replace('{X}', (S.pl.find(x => x.id === q.pr[p.e]) || {}).nm)) : q.k === 'DIM' ? 'Escucha a ' + (S.pl.find(x => x.id === q.pr[p.e]) || {}).nm + ' y escribe la palabra' : q.t;
          h += '<h2' + (q.k === 'EMO' ? ' style="font-size:52px"' : '') + '>' + esc(T) + '</h2>';
          if (q.o) h += q.o.map((o, i) => b('b' + (enviado && enviado.a === i ? ' on' : ''), 'r:' + i, '<em style="background:' + OPC[i] + '">' + 'ABCD'[i] + '</em>' + esc(o))).join('');
          else if (q.k === 'QUI') h += S.pl.map(x => b('b' + (enviado && enviado.a === x.id ? ' on' : ''), 'v:' + x.id, '<em style="background:' + x.c + '">&nbsp;</em>' + esc(x.nm))).join('');
          else h += '<form id="fr"><input id="rs" maxlength="40" autocomplete="off" autocorrect="off" ' + (q.k === 'NUM' ? 'inputmode="numeric" placeholder="Un número"' : 'placeholder="Tu respuesta"') + '><button class="b c or">Enviar</button></form>' + (mal ? '<p>«' + esc(mal) + '» no es. Prueba otra.</p>' : '');
          if (p.x) h += b('b sec c' + (x2 ? ' on' : ''), 'x2', x2 ? 'Comodín puesto: esta vale doble' : 'Usar mi comodín: esta vale doble');
        }
      } else if (S.ph === 'review') {
        h += '<h2>' + esc(q.t) + '</h2><p>' + (S.rv.li ? 'He tachado las que no están en mi lista. Si me equivoco, corrígeme.' : 'Tacha las que no valgan. Si dos son lo mismo, únelas.') + '</p>' + S.rv.g.map((g, i) => '<div class="it' + (g.ok ? '' : ' mal') + (une === i ? ' sel' : '') + '"><div>' + esc(g.w) + '<small>' + g.ids.map(nm).join(', ') + '</small></div>' + (une >= 0 ? (une === i ? b('', 'une:-1', 'Cancelar') : b('', 'con:' + i, 'Con esta')) : b('', 'une:' + i, 'Unir') + b('', 'val:' + i, g.ok ? 'No vale' : 'Vale')) + '</div>').join('') + b('b c or', 'sig', 'Dar los puntos');
      } else if (S.ph === 'reveal') h += '<div class="cen"><div class="big">' + (p.d ? '+' + miles(p.d) : '0') + '</div><p>' + (p.d ? '¡Bien!' : S.si.indexOf(yo.id) < 0 ? 'No has contestado a tiempo.' : 'Esta vez no.') + '</p></div>' + sig('Siguiente');
      else {
        const o = S.m, pos = 1 + o.filter(x => x.p > pts).length, toca = S.pn && S.pn.ids.indexOf(yo.id) >= 0;
        h += '<div class="cen"><div class="big">' + pos + 'º</div><p>de ' + o.length + (S.par ? ' parejas' : '') + ', con ' + miles(pts) + ' puntos</p>' + (toca ? '<h2 style="margin-top:22px;color:#ffc94d">Te toca chupito</h2><p class="chico">Mosto si eres menor, conduces o no te apetece.</p>' : '') + '</div>' + sig(S.ph === 'end' ? 'Otra partida' : 'Seguir');
      }
      if (['reveal', 'rank', 'review'].indexOf(S.ph) >= 0) h += b('b sec c', 'pz', S.pz ? 'Quitar la pausa' : 'Pausa');
      if (S.ph === 'rank') h += b('b sec c', 'fin', 'Terminar la partida');
    }
    h = '<div class="mv">' + h + '</div>';
    if (h !== ult) { const y = scrollY, mismo = S && ult && S.ph === pinta.ph; $app.innerHTML = ult = h; document.body.style.backgroundColor = bg; if (mismo) scrollTo(0, y); else scrollTo(0, 0); pinta.ph = S && S.ph; }
    barra();
  }
  function barra() { const e = document.getElementById('br'); if (e && S) e.style.transform = 'scaleX(' + Math.max(0, fin - Date.now()) / S.dur + ')'; }
  function responde(a) { if (enviado && enviado.qi === S.qi) return; enviado = { a, qi: S.qi, x: x2 ? 1 : 0 }; vibra(30); reenvia(); pinta(); }
  function reenvia() { if (enviado && S && S.ph === 'ask' && enviado.qi === S.qi && S.si.indexOf(yo.id) < 0) manda({ t: 'ans', q: enviado.qi, a: enviado.a, x: enviado.x }); }
  let conf = 0;
  $app.addEventListener('click', e => {
    const t = e.target.closest('[data-a]'); if (!t) return;
    const a = t.dataset.a, i = a.indexOf(':'), k = i < 0 ? a : a.slice(0, i), v = i < 0 ? '' : a.slice(i + 1);
    if (k === 'sig') manda({ t: 'cmd', c: 'sig', ph: S.ph, q: S.qi });
    else if (k === 'fin') { if (Date.now() - conf < 3000) { conf = 0; manda({ t: 'cmd', c: 'sal' }); } else { conf = Date.now(); t.textContent = 'Toca otra vez para terminar'; } }
    else if (k === 'cat') manda({ t: 'cmd', c: 'cfg', cat: v }); else if (k === 'n') manda({ t: 'cmd', c: 'cfg', n: +v });
    else if (k === 'tm') manda({ t: 'cmd', c: 'cfg', tm: +v }); else if (k === 'pena') manda({ t: 'cmd', c: 'cfg', pena: v });
    else if (k === 'r') responde(+v); else if (k === 'v') responde(v);
    else if (k === 'x2') { if (!enviado) { const r = document.getElementById('rs'), w = r ? r.value : ''; x2 = !x2; pinta(); const r2 = document.getElementById('rs'); if (r2) r2.value = w; } }
    else if (k === 'val') manda({ t: 'cmd', c: 'val', i: +v }); else if (k === 'une') { une = +v; pinta(); }
    else if (k === 'con') { const d = une; une = -1; manda({ t: 'cmd', c: 'une', a: d, b: +v }); }
    else if (k === 'mas') { mas = !mas; pinta(); } else if (k === 'ay') { ay = !ay; pinta(); }
    else if (k === 'par') manda({ t: 'cmd', c: 'cfg', par: +v }); else if (k === 'mez') manda({ t: 'cmd', c: 'cfg', mez: 1 });
    else if (k === 'cam') { if (!cam) cam = v; else { if (cam !== v) manda({ t: 'cmd', c: 'cfg', ca: cam, cb: v }); cam = ''; } pinta(); }
    else if (k === 'pz') manda({ t: 'cmd', c: 'pz' }); else if (k === 'otro') location.href = location.pathname;
  });
  $app.addEventListener('submit', e => {
    e.preventDefault();
    if (e.target.id === 'fn') { const v = document.getElementById('nm').value.trim(); if (!v) return; yo.nm = v; pon('ls_yo', yo); pon('ls_sala', code); dentro = true; manda({ t: 'join', nm: v }); pinta(); despierta(); }
    else { let v = document.getElementById('rs').value.trim(); if (!v) return; if (S.q.k === 'NUM') { v = v.replace(/[.\s]/g, '').replace(',', '.'); if (!/^-?\d+(\.\d+)?$/.test(v)) return; v = +v; } if (S.q.k === 'DIM') { const w = S.q.w[mio().e]; if (!igual(norma(v), norma(w))) { mal = v; vibra(80); pinta(); const r = document.getElementById('rs'); if (r) { r.value = ''; r.focus(); } return; } } document.activeElement.blur(); responde(v); }
  });
  function despierta() { try { if (navigator.wakeLock) navigator.wakeLock.request('screen').catch(() => {}); } catch (e) {} }
  setInterval(barra, 100); setInterval(reenvia, 1200);
  setInterval(() => { if (!dentro) return; if (!S || !mio()) manda({ t: 'join', nm: yo.nm }); else manda({ t: 'ping', n: S.n }); }, 5000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && dentro) { despierta(); manda({ t: 'join', nm: yo.nm }); } });
  pinta();
}

/* ====================================================== PORTADA */
const sala = (/[?&]sala=([A-Za-z]{5})/.exec(location.search) || [])[1];
if (sala) movil(sala.toUpperCase());
else if (/[?&]tele/.test(location.search)) tele();
else {
  const dir = (location.host + location.pathname).replace(/index\.html$/, '');
  $app.innerHTML = '<div class="elige"><h1>La Sobremesa</h1><p>El juego se ve en la tele y cada uno contesta con su móvil. De 2 a 6 jugadores.</p>' +
    '<button id="btv">Esta es la tele<small>Pulsa aquí en la pantalla grande</small></button><button id="bpr">Proyecto mi móvil en la tele y también juego<small>Tu pantalla se ve en la tele, pero no lo que marcas</small></button><button id="bmv">Esto es un móvil<small>Entrar con el código de la tele</small></button><button id="bgu">Cómo ponerlo en la tele<small>Paso a paso</small></button>' +
    '<div id="guia" hidden><h2>Elige lo que tengáis en casa</h2>' +
    '<h3>La tele tiene internet</h3><ol class="pasos"><li>Abre el navegador de la tele. Suele llamarse Internet o Navegador web.</li><li>Escribe esta dirección, con la P mayúscula:<b class="dirg">' + esc(dir) + '</b></li><li>Pulsa «Esta es la tele».</li></ol>' +
    '<h3>Con un portátil y un cable HDMI</h3><ol class="pasos"><li>Conecta el portátil a la tele y elige esa entrada HDMI con el mando.</li><li>Abre esa misma dirección en el portátil.</li><li>Pulsa «Esta es la tele» y pon la pantalla completa con la tecla F11.</li></ol>' +
    '<h3>Proyectando un móvil, y ese también juega</h3><ol class="pasos"><li>Pon el móvil en No molestar, para que no salgan tus mensajes en la tele.</li><li>Android: abre los ajustes rápidos y pulsa «Enviar pantalla» o «Smart View». iPhone: abre el centro de control y pulsa «Duplicar pantalla».</li><li>Elige la tele. Tienen que estar en el mismo wifi.</li><li>Abre esta página, pulsa «Proyecto mi móvil en la tele y también juego» y ponlo en horizontal.</li><li>Contesta tocando la pantalla: no se marca lo que eliges, y lo que escribes sale como puntos.</li></ol>' +
    '<h3>Y después</h3><ol class="pasos"><li>En la tele sale un código. Cada uno lo escanea con la cámara de su móvil y pone su nombre.</li><li>Cuando estén todos, cualquiera pulsa Empezar. No hay líder: juegan todos.</li><li>Ya no hace falta el mando de la tele.</li></ol></div></div>';
  document.getElementById('bgu').onclick = () => { const g = document.getElementById('guia'); g.hidden = !g.hidden; if (!g.hidden) g.scrollIntoView({ behavior: 'smooth' }); };
  const t = document.getElementById('btv'); t.focus(); t.onclick = () => { $app.innerHTML = ''; tele(); };
  document.getElementById('bpr').onclick = () => {
    const y = lee('ls_yo') || {};
    $app.innerHTML = '<div class="mv"><div class="cen"><h2>¿Cómo te llamas?</h2><p>Los demás entrarán con el código que saldrá en la tele.</p><form id="fp"><input id="np" maxlength="12" autocomplete="off" placeholder="Tu nombre" value="' + esc(y.nm || '') + '"><button class="b c or">Empezar a proyectar</button></form></div></div>';
    document.getElementById('fp').onsubmit = e => {
      e.preventDefault(); const v = document.getElementById('np').value.trim(); if (!v) return;
      document.activeElement.blur();
      try { const d = document.documentElement, f = d.requestFullscreen && d.requestFullscreen(); if (f) f.then(() => screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape')).catch(() => {}); } catch (x) {}
      $app.innerHTML = ''; tele(v);
    };
  };
  document.getElementById('bmv').onclick = () => {
    $app.innerHTML = '<div class="mv"><div class="cen"><h2>Código que sale en la tele</h2><form id="fc"><input id="cd" maxlength="5" autocapitalize="characters" autocomplete="off" placeholder="ABCDE"><button class="b c or">Entrar</button></form></div></div>';
    document.getElementById('fc').onsubmit = e => { e.preventDefault(); const c = document.getElementById('cd').value.trim(); if (/^[A-Za-z]{5}$/.test(c)) location.search = '?sala=' + c.toUpperCase(); };
  };
}
