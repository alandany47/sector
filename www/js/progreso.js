// Cálculos para el registro y las gráficas. Sin DOM, para probarlos con node.
// Una serie registrada: { id, serie, kg?, reps?, seg? }. Viven en historial[n].sets (sesiones viejas no tienen).

export const dia = fecha => new Date(fecha).toLocaleDateString('en-CA'); // AAAA-MM-DD en hora local

// Series de la sesión más reciente que incluyó el ejercicio, para proponerlas de nuevo.
export function ultimaVez(hist, id) {
  for (const h of hist) { // el historial va del más nuevo al más viejo
    const sets = (h.sets ?? []).filter(s => s.id === id);
    if (sets.length) return sets;
  }
  return [];
}

// Lo que se grafica: la mejor serie de cada día. Con peso gana el más pesado (y luego más reps);
// sin peso, más reps; cronometrado, más segundos.
export function mejorPorDia(hist, id) {
  const valor = s => s.kg != null ? s.kg * 1000 + (s.reps ?? 0) : s.reps ?? s.seg ?? 0;
  const porDia = {};
  for (const h of hist) for (const s of h.sets ?? []) {
    if (s.id !== id) continue;
    const d = dia(h.fecha);
    if (!porDia[d] || valor(s) > valor(porDia[d])) porDia[d] = s;
  }
  return Object.entries(porDia).sort(([a], [b]) => a.localeCompare(b))
    .map(([d, s]) => ({ dia: d, valor: s.kg ?? s.reps ?? s.seg ?? 0, unidad: s.kg != null ? 'kg' : s.reps != null ? 'reps' : 's', reps: s.reps }));
}

// Sesiones por semana (lunes a domingo), de la más vieja a la actual.
export function porSemana(hist, semanas = 8, hoy = new Date()) {
  const lunes = new Date(hoy); lunes.setHours(0, 0, 0, 0); lunes.setDate(lunes.getDate() - ((lunes.getDay() + 6) % 7));
  const out = Array.from({ length: semanas }, (_, k) => {
    const ini = new Date(lunes); ini.setDate(ini.getDate() - 7 * (semanas - 1 - k));
    return { inicio: ini, sesiones: 0 };
  });
  for (const h of hist) {
    const t = new Date(h.fecha);
    const k = out.findLastIndex(w => t >= w.inicio);
    if (k >= 0 && t < new Date(+lunes + 7 * 864e5)) out[k].sesiones++;
  }
  return out;
}

// Ejercicios con algo registrado, el usado más recientemente primero.
export function ejerciciosRegistrados(hist) {
  const vistos = [];
  for (const h of hist) for (const s of h.sets ?? []) if (!vistos.includes(s.id)) vistos.push(s.id);
  return vistos;
}
