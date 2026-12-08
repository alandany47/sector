// Sin DOM para poder probarlo con node. Un paso es una serie o un descanso.

export function buildSteps(routine, exercises) {
  const byId = Object.fromEntries(exercises.map(x => [x.id, x]));
  const steps = [];
  routine.pasos.forEach((p, k) => {
    const ex = byId[p.id];
    if (!ex) throw new Error(`Ejercicio desconocido: ${p.id}`);
    for (let s = 1; s <= p.series; s++) {
      steps.push({ tipo: 'serie', paso: k, id: p.id, serie: s, de: p.series, cantidad: p.cantidad, segundos: ex.segundos ? p.cantidad : null });
      const ultimo = k === routine.pasos.length - 1 && s === p.series;
      if (!ultimo) steps.push({ tipo: 'descanso', segundos: p.descanso });
    }
  });
  return steps;
}

// cambios = { índice del paso: id nuevo }. Si cambia entre reps y segundos, usa una cantidad razonable.
export function applySwaps(routine, cambios = {}, exercises) {
  const byId = Object.fromEntries(exercises.map(x => [x.id, x]));
  return { ...routine, pasos: routine.pasos.map((p, k) => {
    const id = cambios[k];
    if (!id || !byId[id] || id === p.id) return p;
    const antes = !!byId[p.id]?.segundos, ahora = !!byId[id].segundos;
    return { ...p, id, original: p.id, cantidad: antes === ahora ? p.cantidad : ahora ? 30 : 10 };
  }) };
}

// solo números: se guarda tal cual en localStorage
export function start(steps, now) {
  return enter({ i: -1, endsAt: null, pausedLeft: null, startedAt: now, done: 0 }, steps, now);
}

function enter(state, steps, now) {
  const i = state.i + 1;
  if (i >= steps.length) return { ...state, i: steps.length, endsAt: null, pausedLeft: null, finishedAt: now };
  const st = steps[i];
  // Las series cronometradas esperan a que la persona toque "Empezar".
  const endsAt = st.tipo === 'descanso' ? now + st.segundos * 1000 : null;
  return { ...state, i, endsAt, pausedLeft: null };
}

export function next(state, steps, now) {
  const cur = steps[state.i];
  const done = state.done + (cur && cur.tipo === 'serie' ? 1 : 0);
  return enter({ ...state, done }, steps, now);
}

export function startTimed(state, steps, now) {
  const st = steps[state.i];
  if (!st || !st.segundos || st.tipo !== 'serie') return state;
  return { ...state, endsAt: now + st.segundos * 1000, pausedLeft: null };
}

export function remaining(state, now) {
  if (state.pausedLeft != null) return state.pausedLeft;
  if (state.endsAt == null) return null;
  return Math.max(0, Math.ceil((state.endsAt - now) / 1000));
}

export function pause(state, now) {
  if (state.endsAt == null || state.pausedLeft != null) return state;
  return { ...state, pausedLeft: remaining(state, now), endsAt: null };
}

export function resume(state, now) {
  if (state.pausedLeft == null) return state;
  return { ...state, endsAt: now + state.pausedLeft * 1000, pausedLeft: null };
}

export function adjust(state, delta, now) {
  if (state.pausedLeft != null) return { ...state, pausedLeft: Math.max(0, state.pausedLeft + delta) };
  if (state.endsAt == null) return state;
  return { ...state, endsAt: Math.max(now, state.endsAt + delta * 1000) };
}

export const isFinished = (state, steps) => state.i >= steps.length;
export const totalSeries = steps => steps.filter(s => s.tipo === 'serie').length;
