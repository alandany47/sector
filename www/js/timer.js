// Lógica del entrenamiento: pura, sin DOM, para poder probarla.
// Un "paso" es una serie o un descanso. Los pasos con `segundos` corren solos.

export function buildSteps(routine, exercises) {
  const byId = Object.fromEntries(exercises.map(x => [x.id, x]));
  const steps = [];
  routine.pasos.forEach((p, k) => {
    const ex = byId[p.id];
    if (!ex) throw new Error(`Ejercicio desconocido: ${p.id}`);
    for (let s = 1; s <= p.series; s++) {
      steps.push({ tipo: 'serie', id: p.id, serie: s, de: p.series, cantidad: p.cantidad, segundos: ex.segundos ? p.cantidad : null });
      const ultimo = k === routine.pasos.length - 1 && s === p.series;
      if (!ultimo) steps.push({ tipo: 'descanso', segundos: p.descanso });
    }
  });
  return steps;
}

// Estado guardable en localStorage: solo números y el índice.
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

// Pasa al siguiente paso. Cuenta la serie como hecha si el paso actual era una serie.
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

// Suma o resta segundos al descanso en curso (mínimo 0).
export function adjust(state, delta, now) {
  if (state.pausedLeft != null) return { ...state, pausedLeft: Math.max(0, state.pausedLeft + delta) };
  if (state.endsAt == null) return state;
  return { ...state, endsAt: Math.max(now, state.endsAt + delta * 1000) };
}

export const isFinished = (state, steps) => state.i >= steps.length;
export const totalSeries = steps => steps.filter(s => s.tipo === 'serie').length;
