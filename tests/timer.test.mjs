import assert from 'node:assert/strict';
import { buildSteps, start, next, startTimed, remaining, pause, resume, adjust, isFinished, totalSeries } from '../www/js/timer.js';
import { EXERCISES, ROUTINES } from '../www/js/data.js';

const ex = [{ id: 'a' }, { id: 'p', segundos: true }];
const routine = { pasos: [{ id: 'a', series: 2, cantidad: 10, descanso: 60 }, { id: 'p', series: 1, cantidad: 30, descanso: 45 }] };
const steps = buildSteps(routine, ex);

// serie, descanso, serie, descanso, plancha — sin descanso al final
assert.deepEqual(steps.map(s => s.tipo), ['serie', 'descanso', 'serie', 'descanso', 'serie']);
assert.equal(steps[4].segundos, 30);
assert.equal(totalSeries(steps), 3);

let s = start(steps, 0);
assert.equal(s.i, 0);
assert.equal(remaining(s, 0), null, 'una serie por repeticiones no tiene cuenta regresiva');

s = next(s, steps, 1000);                        // termina serie 1 → descanso 60 s
assert.equal(s.done, 1);
assert.equal(remaining(s, 1000), 60);
assert.equal(remaining(s, 1000 + 59_001), 1, 'redondea hacia arriba');
assert.equal(remaining(s, 1000 + 70_000), 0, 'nunca negativo');

s = pause(s, 11_000);                            // quedan 50
assert.equal(remaining(s, 999_999), 50, 'en pausa el tiempo no corre');
s = resume(s, 100_000);
assert.equal(remaining(s, 100_000), 50);
s = adjust(s, 15, 100_000);
assert.equal(remaining(s, 100_000), 65);
s = adjust(s, -999, 100_000);
assert.equal(remaining(s, 100_000), 0);

s = next(s, steps, 200_000);                     // serie 2 (descanso no suma)
assert.equal(s.done, 1);
s = next(s, steps, 210_000);                     // descanso 45
s = next(s, steps, 220_000);                     // plancha: espera a "Empezar"
assert.equal(remaining(s, 220_000), null);
s = startTimed(s, steps, 225_000);
assert.equal(remaining(s, 225_000), 30);
s = next(s, steps, 260_000);
assert.ok(isFinished(s, steps));
assert.equal(s.done, 3);
assert.equal(s.finishedAt, 260_000);

// Las rutinas reales solo usan ejercicios que existen.
for (const r of ROUTINES) assert.ok(buildSteps(r, EXERCISES).length > 0, r.id);
assert.equal(new Set(ROUTINES.map(r => r.id)).size, ROUTINES.length, 'ids de rutina repetidos');
for (const r of ROUTINES) assert.ok(r.consejo, `falta consejo en ${r.id}`);
assert.throws(() => buildSteps({ pasos: [{ id: 'nope', series: 1 }] }, ex));

console.log('PASS: temporizador (pasos, descansos, pausa, ajuste, fin) y rutinas válidas.');
