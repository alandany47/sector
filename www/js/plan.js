// Arma "Tu rutina" con las respuestas del quiz. Reglas simples a propósito: se pueden leer y ajustar aquí.
import { EXERCISES, PATRONES } from './data.js';

export const PREGUNTAS = [
  { key: 'tiempo', titulo: '¿Cuánto tiempo tienes?', opciones: [
    ['15', '15 minutos', 'Algo corto para no perder el hábito'],
    ['25', '25 minutos', 'Una sesión completa'],
    ['45', '45 minutos o más', 'Con calma y más series'] ] },
  { key: 'lugar', titulo: '¿Dónde y con qué entrenas?', opciones: [
    ['casa', 'En casa, sin equipo', 'Solo tu peso y el piso'],
    ['casaEquipo', 'En casa, con algo de equipo', 'Mancuernas, kettlebell o ligas'],
    ['gimnasio', 'En el gimnasio', 'Máquinas, poleas y barras'] ] },
  { key: 'nivel', titulo: '¿Cómo vas?', opciones: [
    ['1', 'Empiezo', 'Poco o nada de entrenamiento reciente'],
    ['2', 'Ya entreno', 'Algunos meses, con constancia'],
    ['3', 'Llevo años', 'Conoces bien la técnica'] ] },
  { key: 'enfoque', titulo: '¿Qué quieres trabajar?', opciones: [
    ['todo', 'Todo el cuerpo', ''],
    ['piernas', 'Piernas y glúteo', ''],
    ['superior', 'Pecho, espalda y brazos', ''],
    ['movilidad', 'Movilidad y estiramiento', 'Para días suaves o de descanso'] ] },
];

const EQUIPO = {
  casa: ['ninguno'],
  casaEquipo: ['ninguno', 'mancuernas', 'kettlebell', 'liga'],
  gimnasio: ['ninguno', 'mancuernas', 'kettlebell', 'liga', 'barra', 'maquina', 'polea'],
};
const ORDEN = {
  todo: ['sentadilla', 'empuje', 'remo', 'gluteo', 'pressHombro', 'plancha', 'jalon', 'femoral', 'abdominal'],
  piernas: ['sentadilla', 'gluteo', 'zancada', 'femoral', 'pantorrilla', 'plancha', 'abdominal'],
  superior: ['empuje', 'remo', 'pressHombro', 'jalon', 'posterior', 'biceps', 'triceps', 'plancha'],
  movilidad: ['espaldaMov', 'cadera', 'isquios', 'hombroMov', 'lumbar', 'plancha'],
};
const byId = Object.fromEntries(EXERCISES.map(x => [x.id, x]));

// Minutos aproximados: ~3 s por repetición más acomodo, y los descansos.
export function estimar(rutina) {
  const seg = rutina.pasos.reduce((t, p) => {
    const x = byId[p.id];
    return t + p.series * ((x.segundos ? p.cantidad : p.cantidad * 3 + 5) + p.descanso);
  }, 0);
  return Math.max(5, Math.round(seg / 60));
}

// En el gimnasio, quien empieza va primero a máquinas; en casa, al ejercicio más difícil que su nivel permita.
function elegir(patron, equipos, nivel, lugar) {
  const ok = PATRONES[patron].map(id => byId[id]).filter(x => equipos.includes(x.equipo) && x.nivel <= nivel);
  if (!ok.length) return null;
  const peso = x => x.nivel * 10 + (lugar === 'gimnasio' && nivel === 1 && ['maquina', 'polea'].includes(x.equipo) ? 5 : 0)
    + (lugar !== 'casa' && x.equipo !== 'ninguno' ? 2 : 0);
  return ok.reduce((a, b) => (peso(b) > peso(a) ? b : a));
}

export function armar(perfil) {
  const tiempo = +perfil.tiempo || 25, nivel = +perfil.nivel || 1;
  const lugar = EQUIPO[perfil.lugar] ? perfil.lugar : 'casa', enfoque = ORDEN[perfil.enfoque] ? perfil.enfoque : 'todo';
  const suave = enfoque === 'movilidad';
  const series = suave ? 2 : tiempo <= 15 ? 2 : 3;
  const descanso = suave ? 15 : lugar === 'gimnasio' ? 75 : nivel === 1 ? 60 : 45;
  const pasos = [];
  for (const patron of ORDEN[enfoque]) {
    if (patron === 'jalon' && lugar !== 'gimnasio') continue; // las dominadas piden una barra que en casa casi nadie tiene
    const x = elegir(patron, EQUIPO[lugar], nivel, lugar);
    if (!x) continue;
    const cantidad = x.segundos ? (x.zona === 'movilidad' ? 40 : nivel === 1 ? 20 : 30) : nivel === 2 ? 12 : 10;
    pasos.push({ id: x.id, series, cantidad, descanso });
  }
  const rutina = { id: 'tuya', nombre: 'Tu rutina', pasos };
  // Quita ejercicios del final hasta que quepa en el tiempo (mínimo 3).
  while (rutina.pasos.length > 3 && estimar(rutina) > tiempo + 2) rutina.pasos.pop();
  // Si sobra mucho tiempo (pocos ejercicios para ese equipo), una serie más a cada uno.
  if (!suave && estimar(rutina) < tiempo - 10) rutina.pasos = rutina.pasos.map(p => ({ ...p, series: p.series + 1 }));
  const etiqueta = PREGUNTAS[3].opciones.find(o => o[0] === enfoque)[1].toLowerCase();
  return { ...rutina, minutos: estimar(rutina), zona: etiqueta,
    consejo: nivel === 1 ? 'Las primeras semanas importa más la constancia que el peso. Si algo cuesta mucho, usa Cambiar y elige la opción más fácil.'
      : 'Cuando las últimas repeticiones se sientan fáciles, sube un poco el peso o cambia a la versión más difícil.' };
}
