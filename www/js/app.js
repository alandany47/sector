import { EXERCISES, ROUTINES, ZONAS, EQUIPOS, NIVELES, TIPS, AVISO } from './data.js';
import * as T from './timer.js';
import * as N from './notify.js';

const $ = (s, el = document) => el.querySelector(s);
const main = $('#main');
const byId = Object.fromEntries(EXERCISES.map(x => [x.id, x]));
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const img = (id, n = 0) => `assets/ej/${id}-${n}.webp`;
const fmt = sec => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
const store = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
};
const icon = name => `<svg class="ic" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-${name}"/></svg>`;

// ---------- Catálogo ----------
const filtros = { zona: '', equipo: '', nivel: '' };

function chips(key, opts) {
  return `<div class="chips" role="group" aria-label="${key}">` +
    [['', 'Todo'], ...Object.entries(opts)].map(([v, l]) =>
      `<button class="chip" data-f="${key}" data-v="${v}" aria-pressed="${filtros[key] === v}">${esc(l)}</button>`).join('') + '</div>';
}

function viewCatalogo() {
  const list = EXERCISES.filter(x => (!filtros.zona || x.zona === filtros.zona) && (!filtros.equipo || x.equipo === filtros.equipo) && (!filtros.nivel || String(x.nivel) === filtros.nivel));
  main.innerHTML = `
    <h1>Ejercicios</h1>
    <section class="filters">
      <h2 class="label">Zona</h2>${chips('zona', ZONAS)}
      <h2 class="label">Equipo</h2>${chips('equipo', EQUIPOS)}
      <h2 class="label">Nivel</h2>${chips('nivel', NIVELES)}
    </section>
    <p class="count">${list.length} ${list.length === 1 ? 'ejercicio' : 'ejercicios'}</p>
    ${list.length ? `<ul class="exlist">${list.map(x => `
      <li><a href="#ejercicio/${x.id}" class="exrow" style="--z:var(--z-${x.zona})">
        <img src="${img(x.id)}" alt="" loading="lazy" width="96" height="64">
        <span><strong>${esc(x.nombre)}</strong><small>${ZONAS[x.zona]} · ${EQUIPOS[x.equipo]} · ${NIVELES[x.nivel]}</small></span>
      </a></li>`).join('')}</ul>`
      : `<p class="empty">Ningún ejercicio cumple esos filtros. <button class="link" id="reset">Quitar filtros</button></p>`}`;
  main.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { filtros[b.dataset.f] = b.dataset.v; viewCatalogo(); });
  $('#reset')?.addEventListener('click', () => { Object.keys(filtros).forEach(k => filtros[k] = ''); viewCatalogo(); });
}

function viewEjercicio(id) {
  const x = byId[id];
  if (!x) return go('ejercicios');
  main.innerHTML = `
    <a href="#ejercicios" class="back">${icon('back')}Ejercicios</a>
    <h1>${esc(x.nombre)}</h1>
    <p class="meta" style="--z:var(--z-${x.zona})"><span class="dot"></span>${ZONAS[x.zona]} · ${EQUIPOS[x.equipo]} · ${NIVELES[x.nivel]}</p>
    <div class="photos"><img src="${img(x.id, 0)}" alt="${esc(x.nombre)}: posición inicial"><img src="${img(x.id, 1)}" alt="${esc(x.nombre)}: posición final"></div>
    <p class="tip">${esc(x.tip)}</p>
    <p class="fine">${AVISO}</p>`;
}

// ---------- Entrenar ----------
function viewEntrenar() {
  const tip = TIPS[new Date().getDate() % TIPS.length];
  const ses = store.get('sector.sesion', null);
  main.innerHTML = `
    <h1>Entrenar</h1>
    ${ses ? `<a class="resume" href="#sesion">${icon('play')}<span><strong>Continuar ${esc(ROUTINES.find(r => r.id === ses.rutina)?.nombre ?? '')}</strong><small>Tienes un entrenamiento a medias</small></span></a>` : ''}
    <ul class="routines">${ROUTINES.map(r => `
      <li><a href="#rutina/${r.id}" class="routine">
        <strong>${esc(r.nombre)}</strong>
        <small>${r.pasos.length} ejercicios · ~${r.minutos} min · ${esc(r.zona)}</small>
      </a></li>`).join('')}</ul>
    <aside class="advice"><h2 class="label">Consejo</h2><p>${esc(tip)}</p><p class="fine">${AVISO}</p></aside>`;
}

function viewRutina(id) {
  const r = ROUTINES.find(x => x.id === id);
  if (!r) return go('entrenar');
  main.innerHTML = `
    <a href="#entrenar" class="back">${icon('back')}Entrenar</a>
    <h1>${esc(r.nombre)}</h1>
    <p class="meta">${r.pasos.length} ejercicios · ~${r.minutos} min</p>
    <ol class="route">${r.pasos.map((p, k) => {
      const x = byId[p.id], ultimo = k === r.pasos.length - 1;
      return `<li style="--z:var(--z-${x.zona})"><a href="#ejercicio/${x.id}">
        <strong>${esc(x.nombre)}</strong>
        <small>${p.series} × ${p.cantidad}${x.segundos ? ' s' : ' reps'}${ultimo && p.series === 1 ? '' : ` · descanso ${p.descanso} s`}</small></a></li>`;
    }).join('')}</ol>
    ${r.consejo ? `<aside class="advice"><p>${esc(r.consejo)}</p><p class="fine">${AVISO}</p></aside>` : ''}
    <button class="primary" id="go">${icon('play')}Empezar</button>`;
  $('#go').onclick = async () => {
    await N.askPermission();
    store.set('sector.sesion', { rutina: r.id, ...T.start(T.buildSteps(r, EXERCISES), Date.now()) });
    go('sesion');
  };
}

// ---------- Sesión en curso ----------
let tick = null, lastLeft = null;

function sessionCtx() {
  const ses = store.get('sector.sesion', null);
  const r = ses && ROUTINES.find(x => x.id === ses.rutina);
  return r ? { ses, r, steps: T.buildSteps(r, EXERCISES) } : null;
}

function save(ses, steps) {
  store.set('sector.sesion', ses);
  const st = steps[ses.i];
  if (ses.endsAt) {
    const nx = steps[ses.i + 1];
    const body = st.tipo === 'descanso' ? `Sigue: ${byId[nx.id].nombre}, serie ${nx.serie} de ${nx.de}` : 'Tiempo cumplido';
    N.schedule(ses.endsAt, st.tipo === 'descanso' ? 'Descanso terminado' : 'Listo', body);
  } else N.cancel();
}

function act(fn) {
  const c = sessionCtx(); if (!c) return go('entrenar');
  const ses = { ...c.ses, ...fn(c.ses, c.steps, Date.now()) };
  if (T.isFinished(ses, c.steps)) return finish(ses, c);
  save(ses, c.steps); lastLeft = null; viewSesion();
}

function finish(ses, { r, steps }) {
  N.cancel();
  const hist = store.get('sector.historial', []);
  hist.unshift({ fecha: new Date().toISOString(), rutina: r.id, nombre: r.nombre, series: ses.done, de: T.totalSeries(steps), minutos: Math.max(1, Math.round((Date.now() - ses.startedAt) / 60000)) });
  store.set('sector.historial', hist.slice(0, 500));
  localStorage.removeItem('sector.sesion');
  clearInterval(tick);
  document.body.classList.remove('in-session');
  main.innerHTML = `
    <div class="done">
      <h1>Entrenamiento guardado</h1>
      <p class="big">${ses.done} <span>de ${T.totalSeries(steps)} series</span></p>
      <p>${esc(r.nombre)} · ${hist[0].minutos} min</p>
      <a class="primary" href="#historial">Ver historial</a>
      <a class="secondary" href="#entrenar">Volver</a>
    </div>`;
}

const R = 92, C = 2 * Math.PI * R;
function viewSesion() {
  const c = sessionCtx();
  if (!c) return go('entrenar');
  const { ses, r, steps } = c;
  const st = steps[ses.i];
  const ex = st.tipo === 'serie' ? byId[st.id] : byId[steps[ses.i + 1].id];
  const left = T.remaining(ses, Date.now());
  const total = st.segundos ?? 0;
  const rest = st.tipo === 'descanso';
  document.body.classList.add('in-session');
  main.innerHTML = `
    <div class="session ${rest ? 'is-rest' : 'is-set'}" style="--z:var(--z-${ex.zona})">
      <header class="s-top">
        <a href="#rutina/${r.id}" class="back" id="leave">${icon('back')}Salir</a>
        <span class="progress">${ses.done} / ${T.totalSeries(steps)} series</span>
      </header>
      <p class="phase">${rest ? 'Descanso' : `Serie ${st.serie} de ${st.de}`}</p>
      <div class="court">
        <svg viewBox="0 0 200 200" aria-hidden="true">
          <circle class="c-line" cx="100" cy="100" r="${R}"/>
          <circle class="c-arc" cx="100" cy="100" r="${R}" stroke-dasharray="${C}" stroke-dashoffset="${left != null && total ? C * (1 - left / total) : 0}"/>
          <line class="c-line" x1="8" y1="100" x2="192" y2="100"/>
        </svg>
        <div class="c-center">
          ${left != null ? `<output class="clock" id="clock" aria-live="off">${fmt(left)}</output>`
            : `<span class="clock">${st.cantidad}</span><span class="unit">${ex.segundos ? 'segundos' : 'repeticiones'}</span>`}
        </div>
      </div>
      <h1 class="s-name">${rest ? `<small>Sigue</small>` : ''}${esc(ex.nombre)}</h1>
      ${rest ? '' : `<p class="tip">${esc(ex.tip)}</p>`}
      <div class="s-actions">
        ${rest || ses.endsAt || ses.pausedLeft != null ? `
          <button class="round" id="minus" aria-label="Quitar 15 segundos">−15</button>
          <button class="primary" id="pp">${ses.pausedLeft != null ? icon('play') + 'Seguir' : icon('pause') + 'Pausa'}</button>
          <button class="round" id="plus" aria-label="Sumar 15 segundos">+15</button>`
        : st.segundos ? `<button class="primary" id="timed">${icon('play')}Empezar ${st.cantidad} s</button>`
        : `<button class="primary" id="ok">${icon('check')}Serie hecha</button>`}
      </div>
      <button class="link skip" id="skip">${rest ? 'Saltar descanso' : 'Saltar serie'}</button>
      <img class="s-photo" src="${img(ex.id, 0)}" alt="" width="480" height="322">
    </div>`;
  $('#ok')?.addEventListener('click', () => act(T.next));
  $('#timed')?.addEventListener('click', () => act(T.startTimed));
  $('#skip').onclick = () => act((s, steps, now) => st.tipo === 'serie' ? { ...T.next(s, steps, now), done: s.done } : T.next(s, steps, now));
  $('#pp')?.addEventListener('click', () => act((s, _, now) => s.pausedLeft != null ? T.resume(s, now) : T.pause(s, now)));
  $('#minus')?.addEventListener('click', () => act((s, _, now) => T.adjust(s, -15, now)));
  $('#plus')?.addEventListener('click', () => act((s, _, now) => T.adjust(s, 15, now)));
  $('#leave').onclick = e => {
    if (!confirm('¿Salir del entrenamiento? Lo que llevas no se guarda.')) return e.preventDefault();
    localStorage.removeItem('sector.sesion'); N.cancel();
  };
  clearInterval(tick);
  if (ses.endsAt) tick = setInterval(onTick, 250);
}

function onTick() {
  const c = sessionCtx(); if (!c) return clearInterval(tick);
  const left = T.remaining(c.ses, Date.now());
  if (left == null) return;
  if (left !== lastLeft) {
    lastLeft = left;
    const el = $('#clock'); if (el) el.textContent = fmt(left);
    const total = c.steps[c.ses.i].segundos;
    const arc = $('.c-arc'); if (arc) arc.style.strokeDashoffset = C * (1 - left / total);
  }
  if (left === 0) { N.ring('Listo', ''); act(T.next); }
}

// ---------- Historial ----------
function viewHistorial() {
  const hist = store.get('sector.historial', []);
  const dfmt = new Intl.DateTimeFormat('es-MX', { weekday: 'short', day: 'numeric', month: 'short' });
  main.innerHTML = `
    <h1>Historial</h1>
    ${hist.length ? `<ul class="hist">${hist.map(h => `
      <li><strong>${esc(h.nombre)}</strong><small>${dfmt.format(new Date(h.fecha))} · ${h.series} de ${h.de} series · ${h.minutos} min</small></li>`).join('')}</ul>`
      : `<p class="empty">Aún no hay entrenamientos. Cuando termines uno, aparece aquí.</p>`}
    <p class="fine">Se guarda solo en este teléfono. Si desinstalas la app, se borra.</p>`;
}

// ---------- Rutas ----------
function go(h) { location.hash = h; }
let lastHash = null;
function route() {
  const [v, arg] = location.hash.slice(1).split('/');
  if (v !== 'sesion') { clearInterval(tick); document.body.classList.remove('in-session'); }
  document.querySelectorAll('.tabs a').forEach(a => a.setAttribute('aria-current', a.dataset.v === (v === 'rutina' || v === 'sesion' ? 'entrenar' : v === 'ejercicio' ? 'ejercicios' : v || 'entrenar') ? 'page' : 'false'));
  ({ ejercicios: viewCatalogo, ejercicio: () => viewEjercicio(arg), historial: viewHistorial, rutina: () => viewRutina(arg), sesion: viewSesion }[v] || viewEntrenar)();
  // Pantalla nueva: arriba. La sesión se vuelve a pintar sola y no debe saltar.
  if (location.hash !== lastHash) scrollTo(0, 0);
  lastHash = location.hash;
}
history.scrollRestoration = 'manual';
addEventListener('hashchange', route);
// Al volver a la app, el reloj se pone al día con la hora real.
document.addEventListener('visibilitychange', () => { if (!document.hidden && location.hash === '#sesion') viewSesion(); });
N.setupChannel();
route();
if ('serviceWorker' in navigator && !N.isNative()) navigator.serviceWorker.register('sw.js');
