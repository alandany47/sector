import { EXERCISES, ROUTINES, ZONAS, EQUIPOS, NIVELES, TIPS, AVISO, alternativas, ejemploUrl } from './data.js';
import * as T from './timer.js';
import { armar, PREGUNTAS } from './plan.js';
import * as NAV from './nav.js';
import * as P from './progreso.js';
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

const perfil = () => store.get('sector.perfil', {});
const rutinas = () => (perfil().enfoque ? [armar(perfil()), ...ROUTINES] : ROUTINES);
// "Tu rutina" cambia con el perfil; la sesión guarda la que empezó para no romperse a la mitad.
const baseDe = rid => { const s = store.get('sector.sesion', null); return (s?.rutina === rid && s.def) || rutinas().find(r => r.id === rid); };
const TEMAS = [['salvia', 'Salvia', '#E5EAE4', '#8FB39A'], ['pizarra', 'Pizarra', '#262A30', '#8FB39A'], ['lavanda', 'Lavanda', '#E9E6EF', '#A99BCB'], ['mar', 'Mar', '#E2E9EC', '#7FA6A9']];
function aplicarTema(t = perfil().tema) {
  const tema = TEMAS.find(x => x[0] === t) ?? TEMAS[0];
  document.documentElement.dataset.tema = tema[0];
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', tema[2]);
}
const registra = () => perfil().registrar !== false;
const conPeso = x => !x.segundos && !['ninguno', 'liga'].includes(x.equipo);
const dCorto = new Intl.DateTimeFormat('es-MX', { day: 'numeric', month: 'short' });
const fdia = d => dCorto.format(new Date(d + 'T12:00:00'));
const kgFmt = n => String(+n).replace('.', ',');

// Lo que se propone para la serie actual: lo que ya escribió, o lo de la serie anterior de hoy, o lo de la última vez.
function propuesta(ses, st) {
  if (ses.draft?.i === ses.i) return ses.draft;
  const x = byId[st.id];
  const hoy = [...(ses.log ?? [])].reverse().find(l => l.id === st.id);
  const antes = P.ultimaVez(store.get('sector.historial', []), st.id);
  const ref = hoy ?? antes.find(l => l.serie === st.serie) ?? antes.at(-1);
  return { i: ses.i, kg: conPeso(x) ? (ref?.kg ?? '') : null, reps: ref?.reps ?? st.cantidad };
}
// Avanza y, si el paso era una serie, la guarda en el registro de la sesión.
function avanzar(s, steps, now) {
  const st = steps[s.i], sig = { ...T.next(s, steps, now), draft: null };
  if (st.tipo !== 'serie' || !registra()) return sig;
  const p = propuesta(s, st);
  const fila = st.segundos ? { id: st.id, serie: st.serie, seg: st.segundos }
    : { id: st.id, serie: st.serie, reps: Math.max(0, Math.round(+p.reps) || 0), ...(p.kg !== null && p.kg !== '' && !isNaN(+p.kg) ? { kg: +p.kg } : {}) };
  return { ...sig, log: [...(s.log ?? []), fila] };
}

const cambiosDe = rid => store.get('sector.cambios', {})[rid] ?? {};
const efectiva = r => T.applySwaps(r, cambiosDe(r.id), EXERCISES);
// "Más fácil" frente al ejercicio que reemplaza; "Más difícil" si pasa del nivel de la persona (o del ejercicio, sin perfil).
const etiquetaNivel = (n, actual, tuyo) => n < actual ? '<em class="tag">Más fácil</em>' : n > Math.max(actual, tuyo) ? '<em class="tag up">Más difícil</em>' : '';
const exRow = (x, cosas = '') => `
  <img src="${img(x.id)}" alt="" loading="lazy" width="96" height="64">
  <span><strong>${esc(x.nombre)}</strong><small>${ZONAS[x.zona]} · ${EQUIPOS[x.equipo]} · ${NIVELES[x.nivel]}</small>${cosas}</span>`;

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
      <li><a href="#ejercicio/${x.id}" class="exrow" style="--z:var(--z-${x.zona})">${exRow(x)}</a></li>`).join('')}</ul>`
      : `<p class="empty">Ningún ejercicio cumple esos filtros. <button class="link" id="reset">Quitar filtros</button></p>`}`;
  main.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { filtros[b.dataset.f] = b.dataset.v; viewCatalogo(); });
  $('#reset')?.addEventListener('click', () => { Object.keys(filtros).forEach(k => filtros[k] = ''); viewCatalogo(); });
}

function viewEjercicio(id) {
  const x = byId[id];
  if (!x) return go('ejercicios', true);
  const volver = NAV.volverDesde(history.state?.desde);
  main.innerHTML = `
    <a href="${volver.href}" class="back">${icon('back')}${volver.texto}</a>
    <h1>${esc(x.nombre)}</h1>
    <p class="meta" style="--z:var(--z-${x.zona})"><span class="dot"></span>${ZONAS[x.zona]} · ${EQUIPOS[x.equipo]} · ${NIVELES[x.nivel]}</p>
    <div class="photos"><img src="${img(x.id, 0)}" alt="${esc(x.nombre)}: posición inicial"><img src="${img(x.id, 1)}" alt="${esc(x.nombre)}: posición final"></div>
    <p class="tip">${esc(x.tip)}</p>
    ${P.mejorPorDia(store.get('sector.historial', []), x.id).length ? `<a class="routine mine prog" href="#progreso/${x.id}"><strong>Tu progreso</strong><small>${P.mejorPorDia(store.get('sector.historial', []), x.id).length} días registrados</small></a>` : ''}
    <a class="ext" href="${ejemploUrl(x)}" target="_blank" rel="noopener noreferrer">Ver ejemplos en YouTube<span aria-hidden="true">↗</span></a>
    <p class="fine">Abre fuera de la app y necesita internet.</p>
    <h2 class="label">Otras formas de hacerlo</h2>
    <ul class="exlist">${alternativas(x.id).map(id => byId[id]).map(a => `
      <li><a href="#ejercicio/${a.id}" class="exrow" style="--z:var(--z-${a.zona})">${exRow(a, etiquetaNivel(a.nivel, x.nivel, +perfil().nivel || x.nivel))}</a></li>`).join('')}</ul>
    <p class="fine">Fotos: <a href="https://github.com/yuhonas/free-exercise-db" target="_blank" rel="noopener noreferrer">free-exercise-db</a>. ${AVISO}</p>`;
}

function viewEntrenar() {
  const tip = TIPS[new Date().getDate() % TIPS.length];
  const ses = store.get('sector.sesion', null);
  const pf = perfil();
  main.innerHTML = `
    <h1>${pf.nombre ? `Hola, ${esc(pf.nombre)}` : 'Entrenar'}</h1>
    ${ses ? `<a class="resume" href="#sesion">${icon('play')}<span><strong>Continuar ${esc(baseDe(ses.rutina)?.nombre ?? '')}</strong><small>Tienes un entrenamiento a medias</small></span></a>` : ''}
    ${!pf.enfoque && !pf.saltado ? `<a class="quizcard" href="#quiz"><strong>Arma tu rutina</strong><small>4 preguntas, menos de un minuto. Puedes cambiarlas cuando quieras.</small></a>` : ''}
    <ul class="routines">${rutinas().map(r => `
      <li><a href="#rutina/${r.id}" class="routine${r.id === 'tuya' ? ' mine' : ''}">
        <strong>${esc(r.nombre)}</strong>
        <small>${r.pasos.length} ejercicios · ~${r.minutos} min · ${esc(r.zona)}</small>
      </a></li>`).join('')}</ul>
    ${pf.enfoque ? `<a class="link" href="#quiz">Cambiar mis respuestas</a>` : pf.saltado ? `<a class="link" href="#quiz">Armar mi rutina con 4 preguntas</a>` : ''}
    <aside class="advice"><h2 class="label">Consejo</h2><p>${esc(tip)}</p><p class="fine">${AVISO}</p></aside>`;
}

function viewRutina(id) {
  const base = baseDe(id);
  if (!base) return go('entrenar', true);
  const r = efectiva(base);
  main.innerHTML = `
    <a href="#entrenar" class="back">${icon('back')}Entrenar</a>
    <h1>${esc(r.nombre)}</h1>
    <p class="meta">${r.pasos.length} ejercicios · ~${r.minutos} min</p>
    <ol class="route">${r.pasos.map((p, k) => {
      const x = byId[p.id], ultimo = k === r.pasos.length - 1;
      return `<li style="--z:var(--z-${x.zona})"><a href="#ejercicio/${x.id}">
        <strong>${esc(x.nombre)}</strong>${p.original ? `<small class="was">en lugar de ${esc(byId[p.original].nombre)}</small>` : ''}
        <small>${p.series} × ${p.cantidad}${x.segundos ? ' s' : ' reps'}${ultimo && p.series === 1 ? '' : ` · descanso ${p.descanso} s`}</small></a>
        <a class="swap" href="#cambiar/${r.id}/${k}" aria-label="Cambiar ${esc(x.nombre)}">Cambiar</a></li>`;
    }).join('')}</ol>
    ${r.consejo ? `<aside class="advice"><p>${esc(r.consejo)}</p><p class="fine">${AVISO}</p></aside>` : ''}
    <button class="primary" id="go">${icon('play')}Empezar</button>`;
  $('#go').onclick = async () => {
    await N.askPermission();
    store.set('sector.sesion', { rutina: r.id, ...(r.id === 'tuya' ? { def: base } : {}), ...T.start(T.buildSteps(efectiva(base), EXERCISES), Date.now()) });
    go('sesion');
  };
}

let tick = null, lastLeft = null;

function sessionCtx() {
  const ses = store.get('sector.sesion', null);
  const r = ses && baseDe(ses.rutina);
  return r ? { ses, r, steps: T.buildSteps(efectiva(r), EXERCISES) } : null;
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
  const c = sessionCtx(); if (!c) return go('entrenar', true);
  const ses = { ...c.ses, ...fn(c.ses, c.steps, Date.now()) };
  if (T.isFinished(ses, c.steps)) return finish(ses, c);
  save(ses, c.steps); lastLeft = null; viewSesion();
}

function finish(ses, { r, steps }) {
  N.cancel();
  const hist = store.get('sector.historial', []);
  hist.unshift({ fecha: new Date().toISOString(), rutina: r.id, nombre: r.nombre, sets: ses.log ?? [], series: ses.done, de: T.totalSeries(steps), minutos: Math.max(1, Math.round((Date.now() - ses.startedAt) / 60000)) });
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
  if (!c) return go('entrenar', true);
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
      ${!rest && !st.segundos && registra() ? registroHtml(propuesta(ses, st), ex, st) : ''}
      <div class="s-actions">
        ${rest || ses.endsAt || ses.pausedLeft != null ? `
          <button class="round" id="minus" aria-label="Quitar 15 segundos">−15</button>
          <button class="primary" id="pp">${ses.pausedLeft != null ? icon('play') + 'Seguir' : icon('pause') + 'Pausa'}</button>
          <button class="round" id="plus" aria-label="Sumar 15 segundos">+15</button>`
        : st.segundos ? `<button class="primary" id="timed">${icon('play')}Empezar ${st.cantidad} s</button>`
        : `<button class="primary" id="ok">${icon('check')}Serie hecha</button>`}
      </div>
      <p class="s-links">
        <button class="link" id="skip">${rest ? 'Saltar descanso' : 'Saltar serie'}</button>
        ${rest || !ses.endsAt ? `<a class="link" href="#cambiar/${r.id}/${rest ? steps[ses.i + 1].paso : st.paso}">Cambiar ejercicio</a>` : ''}
      </p>
      <div class="s-photos"><img src="${img(ex.id, 0)}" alt="" width="480" height="322"><img src="${img(ex.id, 1)}" alt="" width="480" height="322"></div>
    </div>`;
  $('#ok')?.addEventListener('click', () => act(avanzar));
  main.querySelectorAll('[data-d]').forEach(b => b.onclick = () => {
    const [k, d] = b.dataset.d.split(':'), inp = $('#' + k);
    inp.value = kgFmt(Math.max(0, (parseFloat(String(inp.value).replace(',', '.')) || 0) + +d));
    guardarBorrador();
  });
  main.querySelectorAll('.stepper input').forEach(i => i.oninput = guardarBorrador);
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

function registroHtml(p, ex, st) {
  const antes = P.ultimaVez(store.get('sector.historial', []), ex.id).find(l => l.serie === st.serie);
  const campo = (k, label, paso, modo) => `<div class="stepper"><span>${label}</span>
    <button type="button" data-d="${k}:-${paso}" aria-label="Menos ${label}">−</button>
    <input id="${k}" inputmode="${modo}" value="${p[k] === '' || p[k] == null ? '' : kgFmt(p[k])}" placeholder="—" aria-label="${label}">
    <button type="button" data-d="${k}:${paso}" aria-label="Más ${label}">+</button></div>`;
  return `<div class="logrow">${p.kg !== null ? campo('kg', 'kg', 2.5, 'decimal') : ''}${campo('reps', 'reps', 1, 'numeric')}</div>
    <p class="last">${antes ? `La última vez: ${antes.kg != null ? kgFmt(antes.kg) + ' kg × ' : ''}${antes.reps} reps` : 'Primera vez con este ejercicio'}</p>`;
}
function guardarBorrador() {
  const ses = store.get('sector.sesion', null); if (!ses) return;
  const num = id => { const v = $('#' + id)?.value; return v == null ? null : v.trim() === '' ? '' : parseFloat(v.replace(',', '.')); };
  store.set('sector.sesion', { ...ses, draft: { i: ses.i, kg: num('kg'), reps: num('reps') ?? '' } });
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
  if (left === 0) { N.ring('Listo', ''); act(avanzar); }
}

function viewCambiar(rid, k) {
  const base = baseDe(rid);
  const p = base && efectiva(base).pasos[k];
  if (!p) return go('entrenar', true);
  const actual = byId[p.id], original = byId[p.original ?? p.id];
  const volver = () => go(store.get('sector.sesion', null)?.rutina === rid ? 'sesion' : `rutina/${rid}`);
  const opciones = [original, ...alternativas(original.id).map(id => byId[id])].filter(x => x.id !== actual.id);
  main.innerHTML = `
    <button class="back link" id="back">${icon('back')}Volver</button>
    <h1>Cambiar ejercicio</h1>
    <p class="meta">En lugar de ${esc(actual.nombre)} · mismas series y descanso</p>
    <ul class="exlist">${opciones.map(a => `
      <li><button class="exrow" data-id="${a.id}" style="--z:var(--z-${a.zona})">${exRow(a,
        a.id === original.id ? '<em class="tag">Original</em>' : etiquetaNivel(a.nivel, original.nivel, +perfil().nivel || original.nivel))}</button></li>`).join('')}</ul>`;
  $('#back').onclick = volver;
  main.querySelectorAll('[data-id]').forEach(b => b.onclick = () => {
    const todos = store.get('sector.cambios', {});
    const mios = { ...(todos[rid] ?? {}) };
    if (b.dataset.id === base.pasos[k].id) delete mios[k]; else mios[k] = b.dataset.id;
    store.set('sector.cambios', { ...todos, [rid]: mios });
    const c = sessionCtx();
    if (c && c.r.id === rid) save(c.ses, c.steps); // el aviso pendiente ya nombra el ejercicio nuevo
    volver();
  });
}

let qPaso = 0, qResp = {};
function viewQuiz(reiniciar) {
  alAtras = () => qPaso > 0 && ($('#qback').click(), true);
  if (reiniciar) { qPaso = 0; qResp = {}; }
  const q = PREGUNTAS[qPaso];
  const prev = qResp[q.key] ?? perfil()[q.key];
  document.body.classList.add('in-session');
  main.innerHTML = `
    <header class="s-top">
      <button class="back link" id="qback">${icon('back')}${qPaso ? 'Anterior' : 'Salir'}</button>
      <span class="progress">${qPaso + 1} de ${PREGUNTAS.length}</span>
    </header>
    <div class="steps" aria-hidden="true">${PREGUNTAS.map((_, i) => `<span class="${i <= qPaso ? 'on' : ''}"></span>`).join('')}</div>
    <h1 class="q">${q.titulo}</h1>
    <div class="answers">${q.opciones.map(([v, l, d]) => `
      <button class="answer" data-v="${v}" aria-pressed="${prev === v}"><strong>${l}</strong>${d ? `<small>${d}</small>` : ''}</button>`).join('')}</div>
    <button class="link skipq" id="qskip">Saltar, prefiero elegir yo</button>`;
  $('#qback').onclick = () => { if (qPaso) { qPaso--; viewQuiz(); } else if (depth > 0) history.back(); else go('entrenar', true); };
  $('#qskip').onclick = () => { store.set('sector.perfil', { ...perfil(), saltado: true }); go('entrenar', true); };
  main.querySelectorAll('.answer').forEach(b => b.onclick = () => {
    qResp[q.key] = b.dataset.v;
    if (++qPaso < PREGUNTAS.length) return viewQuiz();
    guardarPerfil(qResp);
    go('rutina/tuya', true);
  });
}

function guardarPerfil(cambios) {
  store.set('sector.perfil', { ...perfil(), ...cambios, saltado: false });
  const todos = store.get('sector.cambios', {}); delete todos.tuya; store.set('sector.cambios', todos);
}

function viewPerfil() {
  const pf = perfil(), hist = store.get('sector.historial', []);
  const semana = hist.filter(h => Date.now() - new Date(h.fecha) < 7 * 864e5).length;
  const tuya = pf.enfoque ? armar(pf) : null;
  main.innerHTML = `
    <h1>Perfil</h1>
    <label class="label" for="nombre">Tu nombre (opcional)</label>
    <input id="nombre" class="field" value="${esc(pf.nombre ?? '')}" maxlength="30" autocomplete="given-name" placeholder="Para saludarte">
    <div class="stats">
      <p><strong>${hist.length}</strong><small>entrenamientos</small></p>
      <p><strong>${semana}</strong><small>en los últimos 7 días</small></p>
    </div>
    <button class="toggle" id="registrar" aria-pressed="${registra()}"><span><strong>Registrar peso y repeticiones</strong><small>En cada serie, con lo de la última vez ya puesto</small></span><i aria-hidden="true"></i></button>
    <h2 class="label">Tema</h2>
    <div class="temas" role="group" aria-label="Tema">${TEMAS.map(([v, l, a, b]) =>
      `<button class="tema" data-tema="${v}" aria-pressed="${(pf.tema ?? 'salvia') === v}"><i style="--a:${a};--b:${b}"></i>${l}</button>`).join('')}</div>
    <h2 class="label">Preferencias</h2>
    ${PREGUNTAS.map(q => `<p class="pref">${q.titulo}</p><div class="chips" role="group" aria-label="${q.titulo}">${q.opciones.map(([v, l]) =>
      `<button class="chip" data-k="${q.key}" data-v="${v}" aria-pressed="${pf[q.key] === v}">${l}</button>`).join('')}</div>`).join('')}
    ${tuya ? `<a class="routine mine" href="#rutina/tuya"><strong>Tu rutina</strong><small>${tuya.pasos.length} ejercicios · ~${tuya.minutos} min · ${esc(tuya.zona)}</small></a>`
      : `<a class="primary" href="#quiz">Responder las 4 preguntas</a>`}
    ${tuya ? `<a class="link" href="#quiz">Repetir las preguntas</a>` : ''}
    <button class="link danger" id="borrar">Borrar mis datos de este teléfono</button>
    <p class="fine">Todo se guarda solo en este teléfono. No hay cuenta ni nube.</p>`;
  main.querySelectorAll('.tema').forEach(b => b.onclick = () => { store.set('sector.perfil', { ...perfil(), tema: b.dataset.tema }); aplicarTema(); viewPerfil(); });
  $('#registrar').onclick = () => { store.set('sector.perfil', { ...perfil(), registrar: !registra() }); viewPerfil(); };
  $('#nombre').onchange = e => store.set('sector.perfil', { ...perfil(), nombre: e.target.value.trim() });
  main.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
    const actual = perfil();
    // Las preferencias van juntas: si falta alguna, completa con lo más común.
    guardarPerfil({ tiempo: '25', lugar: 'casa', nivel: '1', enfoque: 'todo', ...actual, [b.dataset.k]: b.dataset.v });
    viewPerfil();
  });
  $('#borrar').onclick = () => {
    if (!confirm('¿Borrar perfil, historial y cambios de ejercicios? No se puede deshacer.')) return;
    ['sector.perfil', 'sector.historial', 'sector.cambios', 'sector.sesion'].forEach(k => localStorage.removeItem(k));
    N.cancel(); viewPerfil();
  };
}

function barras(sem) {
  const max = Math.max(3, ...sem.map(w => w.sesiones)), W = 320, H = 130, bw = W / sem.length;
  return `<figure class="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Sesiones por semana, últimas ${sem.length} semanas: ${sem.map(w => w.sesiones).join(', ')}">
    <line class="g" x1="0" y1="${H - 22}" x2="${W}" y2="${H - 22}"/>
    ${sem.map((w, k) => { const h = (H - 44) * w.sesiones / max, x = k * bw + 6, y = H - 22 - h; return `
      <rect class="bar${k === sem.length - 1 ? ' now' : ''}" x="${x}" y="${y}" width="${bw - 12}" height="${Math.max(h, 2)}" rx="4"/>
      ${w.sesiones ? `<text x="${x + (bw - 12) / 2}" y="${y - 6}" text-anchor="middle">${w.sesiones}</text>` : ''}`; }).join('')}
    <text class="ax" x="6" y="${H - 4}">${dCorto.format(sem[0].inicio)}</text>
    <text class="ax" x="${W - 6}" y="${H - 4}" text-anchor="end">esta semana</text>
  </svg></figure>`;
}

function linea(datos, color) {
  const W = 320, H = 176, L = 40, B = 30, T = 18, Rr = 14;
  const vals = datos.map(d => d.valor), lo = Math.min(...vals), hi = Math.max(...vals), span = hi - lo || Math.max(1, hi * .1);
  const x = k => datos.length === 1 ? (L + W - Rr) / 2 : L + (W - L - Rr) * k / (datos.length - 1);
  const y = v => T + (H - B - T) * (1 - (v - lo + (hi === lo ? span / 2 : 0)) / span);
  const u = datos[0].unidad, f = v => (u === 'kg' ? kgFmt(v) : v);
  return `<figure class="chart" style="--c:${color}"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Mejor serie por día, de ${f(datos[0].valor)} a ${f(datos.at(-1).valor)} ${u}">
    <line class="g" x1="${L}" y1="${y(hi)}" x2="${W - Rr}" y2="${y(hi)}"/><line class="g" x1="${L}" y1="${y(lo)}" x2="${W - Rr}" y2="${y(lo)}"/>
    <text class="ax" x="${L - 6}" y="${y(hi) + 4}" text-anchor="end">${f(hi)}</text>
    ${hi !== lo ? `<text class="ax" x="${L - 6}" y="${y(lo) + 4}" text-anchor="end">${f(lo)}</text>` : ''}
    ${datos.length > 1 ? `<polyline class="ln" points="${datos.map((d, k) => `${x(k)},${y(d.valor)}`).join(' ')}"/>` : ''}
    ${datos.map((d, k) => `<circle class="pt" cx="${x(k)}" cy="${y(d.valor)}" r="${k === datos.length - 1 ? 5 : 3.5}"/>`).join('')}
    <text class="ax" x="${L}" y="${H - 4}">${fdia(datos[0].dia)}</text>
    ${datos.length > 1 ? `<text class="ax" x="${W - Rr}" y="${H - 4}" text-anchor="end">${fdia(datos.at(-1).dia)}</text>` : ''}
  </svg><figcaption>${u === 'kg' ? 'Peso más alto' : u === 'reps' ? 'Más repeticiones' : 'Más segundos'} de cada día, en ${u}</figcaption></figure>`;
}

function viewProgreso(id) {
  const x = byId[id]; if (!x) return go('historial', true);
  const d = P.mejorPorDia(store.get('sector.historial', []), id);
  main.innerHTML = `
    <a href="#historial" class="back">${icon('back')}Historial</a>
    <h1>${esc(x.nombre)}</h1>
    ${d.length ? `${linea(d, `var(--z-${x.zona})`)}
    <ul class="hist">${[...d].reverse().map(p => `<li><strong>${p.unidad === 'kg' ? `${kgFmt(p.valor)} kg × ${p.reps}` : `${p.valor} ${p.unidad}`}</strong><small>${fdia(p.dia)}</small></li>`).join('')}</ul>`
      : `<p class="empty">Todavía no registras este ejercicio. Al marcar "Serie hecha" se guarda el peso y las repeticiones.</p>`}
    <a class="link" href="#ejercicio/${x.id}">Ver el ejercicio</a>`;
}

function viewHistorial() {
  const hist = store.get('sector.historial', []);
  const dfmt = new Intl.DateTimeFormat('es-MX', { weekday: 'short', day: 'numeric', month: 'short' });
  const ids = P.ejerciciosRegistrados(hist);
  main.innerHTML = `
    <h1>Historial</h1>
    ${hist.length ? `<h2 class="label">Sesiones por semana</h2>${barras(P.porSemana(hist, 8))}` : ''}
    ${ids.length ? `<h2 class="label">Progreso por ejercicio</h2><ul class="exlist">${ids.map(id => byId[id]).filter(Boolean).map(x => {
      const d = P.mejorPorDia(hist, x.id), u = d.at(-1);
      return `<li><a href="#progreso/${x.id}" class="exrow" style="--z:var(--z-${x.zona})">${exRow(x, `<em class="tag">${u.unidad === 'kg' ? kgFmt(u.valor) + ' kg' : u.valor + ' ' + u.unidad} · ${d.length} ${d.length === 1 ? 'día' : 'días'}</em>`)}</a></li>`;
    }).join('')}</ul>` : ''}
    ${hist.length ? `<h2 class="label">Sesiones</h2>` : ''}
    ${hist.length ? `<ul class="hist">${hist.map(h => `
      <li><strong>${esc(h.nombre)}</strong><small>${dfmt.format(new Date(h.fecha))} · ${h.series} de ${h.de} series · ${h.minutos} min</small></li>`).join('')}</ul>`
      : `<p class="empty">Aún no hay entrenamientos. Cuando termines uno, aparece aquí.</p>`}
    <p class="fine">Se guarda solo en este teléfono. Si desinstalas la app, se borra.</p>`;
}

// depth: cuántas pantallas hay detrás dentro de la app; desde: la pantalla anterior.
let lastHash = null, depth = 0, reemplazo = false, alAtras = null;
function go(h, replace = false) {
  if (!replace) return void (location.hash = h);
  reemplazo = true; location.replace('#' + h);
}
function route() {
  if (history.state?.n == null) history.replaceState(reemplazo ? { n: depth, desde: history.state?.desde ?? null } : { n: lastHash == null ? 0 : depth + 1, desde: lastHash }, '');
  reemplazo = false; depth = history.state.n; alAtras = null;
  const [v, arg, arg2] = location.hash.slice(1).split('/');
  if (v !== 'sesion') { clearInterval(tick); document.body.classList.remove('in-session'); }
  const tab = NAV.pestana(location.hash);
  document.querySelectorAll('.tabs a').forEach(a => a.setAttribute('aria-current', a.dataset.v === tab ? 'page' : 'false'));
  ({ ejercicios: viewCatalogo, ejercicio: () => viewEjercicio(arg), historial: viewHistorial, rutina: () => viewRutina(arg), cambiar: () => viewCambiar(arg, +arg2), quiz: () => viewQuiz(location.hash !== lastHash), perfil: viewPerfil, progreso: () => viewProgreso(arg), sesion: viewSesion }[v] || viewEntrenar)();
  // la sesión se repinta cada segundo; solo subir si cambió la pantalla
  if (location.hash !== lastHash) scrollTo(0, 0);
  lastHash = location.hash;
}
function atras() {
  if (alAtras?.()) return;
  const r = NAV.atras({ depth, hash: location.hash });
  if (r === 'back') history.back();
  else if (r === 'home') go('entrenar', true);
  else globalThis.Capacitor?.Plugins?.App?.exitApp();
}
globalThis.Capacitor?.Plugins?.App?.addListener('backButton', atras);
// "Volver" a la pantalla de la que viniste es ir atrás, no apilar otra igual.
document.addEventListener('click', e => {
  const a = e.target.closest?.('a[href^="#"]');
  if (!a) return;
  if (a.classList.contains('back') && depth > 0 && history.state?.desde === a.getAttribute('href')) { e.preventDefault(); history.back(); return; }
  if (a.dataset.v === 'entrenar') { e.preventDefault(); go(NAV.entrenar({ sesion: store.get('sector.sesion', null), perfil: perfil(), hash: location.hash }).slice(1)); }
});
history.scrollRestoration = 'manual';
addEventListener('hashchange', route);
// el reloj se pausa en segundo plano; al volver se recalcula con la hora real
document.addEventListener('visibilitychange', () => { if (!document.hidden && location.hash === '#sesion') viewSesion(); });
N.setupChannel();
aplicarTema();
route();
if ('serviceWorker' in navigator && !N.isNative()) navigator.serviceWorker.register('sw.js');
