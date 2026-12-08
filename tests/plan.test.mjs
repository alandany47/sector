import assert from 'node:assert/strict';
import { armar, estimar, PREGUNTAS } from '../www/js/plan.js';
import { EXERCISES } from '../www/js/data.js';
import { buildSteps } from '../www/js/timer.js';

const byId = Object.fromEntries(EXERCISES.map(x => [x.id, x]));
const permitidos = { casa: ['ninguno'], casaEquipo: ['ninguno', 'mancuernas', 'kettlebell', 'liga'] };
const op = k => PREGUNTAS.find(p => p.key === k).opciones.map(o => o[0]);

// Todas las combinaciones dan una rutina válida, dentro del equipo y nivel, y cerca del tiempo.
for (const tiempo of op('tiempo')) for (const lugar of op('lugar')) for (const nivel of op('nivel')) for (const enfoque of op('enfoque')) {
  const r = armar({ tiempo, lugar, nivel, enfoque }), tag = `${tiempo}/${lugar}/${nivel}/${enfoque}`;
  assert.ok(r.pasos.length >= 3, tag);
  assert.ok(buildSteps(r, EXERCISES).length > 0, tag);
  assert.equal(new Set(r.pasos.map(p => p.id)).size, r.pasos.length, `repetido ${tag}`);
  for (const p of r.pasos) {
    const x = byId[p.id];
    assert.ok(x.nivel <= +nivel, `nivel ${tag} ${p.id}`);
    if (permitidos[lugar]) assert.ok(permitidos[lugar].includes(x.equipo), `equipo ${tag} ${p.id}`);
  }
  assert.ok(r.minutos <= +tiempo + 8, `tiempo ${tag}: ${r.minutos}`);
  assert.equal(r.minutos, estimar(r));
}

// Más tiempo, más trabajo.
const corto = armar({ tiempo: '15', lugar: 'gimnasio', nivel: '2', enfoque: 'todo' });
const largo = armar({ tiempo: '45', lugar: 'gimnasio', nivel: '2', enfoque: 'todo' });
assert.ok(largo.minutos > corto.minutos);
// Quien empieza en el gimnasio va a máquinas.
assert.equal(byId[armar({ tiempo: '45', lugar: 'gimnasio', nivel: '1', enfoque: 'todo' }).pasos[0].id].equipo, 'maquina');
// Perfil vacío o raro no rompe.
assert.ok(armar({}).pasos.length >= 3);

console.log('PASS: quiz arma rutinas válidas en las', 3 * 3 * 3 * 4, 'combinaciones.');
