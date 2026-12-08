import assert from 'node:assert/strict';
import { ultimaVez, mejorPorDia, porSemana, ejerciciosRegistrados } from '../www/js/progreso.js';

// Del más nuevo al más viejo, como se guarda.
const hist = [
  { fecha: '2026-12-10T18:00:00', sets: [{ id: 'press', serie: 1, kg: 40, reps: 8 }, { id: 'press', serie: 2, kg: 42.5, reps: 6 }, { id: 'plancha', serie: 1, seg: 45 }] },
  { fecha: '2026-12-08T09:00:00', sets: [{ id: 'press', serie: 1, kg: 40, reps: 10 }, { id: 'press', serie: 2, kg: 40, reps: 8 }, { id: 'lagartija', serie: 1, reps: 12 }] },
  { fecha: '2026-12-08T19:00:00', sets: [{ id: 'press', serie: 1, kg: 37.5, reps: 12 }] },
  { fecha: '2026-11-20T10:00:00', nombre: 'sesión vieja sin registro' },
];

// Lo último que hizo, para proponerlo.
assert.deepEqual(ultimaVez(hist, 'press').map(s => s.kg), [40, 42.5]);
assert.deepEqual(ultimaVez(hist, 'lagartija').map(s => s.reps), [12]);
assert.deepEqual(ultimaVez(hist, 'nunca'), []);

// Mejor por día: con peso gana el más pesado; empate de peso, más reps; dos sesiones el mismo día se juntan.
assert.deepEqual(mejorPorDia(hist, 'press'), [
  { dia: '2026-12-08', valor: 40, unidad: 'kg', reps: 10 },
  { dia: '2026-12-10', valor: 42.5, unidad: 'kg', reps: 6 },
]);
assert.deepEqual(mejorPorDia(hist, 'lagartija'), [{ dia: '2026-12-08', valor: 12, unidad: 'reps', reps: 12 }]);
assert.deepEqual(mejorPorDia(hist, 'plancha'), [{ dia: '2026-12-10', valor: 45, unidad: 's', reps: undefined }]);

// Constancia: semanas de lunes a domingo, la actual al final.
const sem = porSemana(hist, 4, new Date('2026-12-11T12:00:00')); // viernes
assert.deepEqual(sem.map(w => w.sesiones), [1, 0, 0, 3]);
assert.equal(sem[3].inicio.getDay(), 1);
assert.equal(porSemana([], 8).length, 8);

assert.deepEqual(ejerciciosRegistrados(hist), ['press', 'plancha', 'lagartija']);
console.log('PASS: progreso (última vez, mejor por día, constancia).');
