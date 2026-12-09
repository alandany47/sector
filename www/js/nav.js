// Reglas de navegación sin DOM, para poder probarlas.
const vista = hash => (hash ?? '').replace(/^#/, '').split('/')[0] || 'entrenar';

// Botón de regreso de Android: atrás si hay a dónde, al inicio si entraste directo, salir solo desde el inicio.
export function atras({ depth, hash }) {
  if (depth > 0) return 'back';
  return vista(hash) === 'entrenar' ? 'exit' : 'home';
}

// Pestaña Entrenar: continuar lo que tienes a medias, o tu rutina; si ya estás en ella, la lista.
export function entrenar({ sesion, perfil, hash }) {
  if (sesion) return '#sesion';
  if (perfil?.enfoque && hash !== '#rutina/tuya') return '#rutina/tuya';
  return '#entrenar';
}

// Enlace "volver" de la ficha de un ejercicio: a donde venías.
const NOMBRES = { rutina: 'Rutina', sesion: 'Entrenamiento', cambiar: 'Cambiar ejercicio', progreso: 'Progreso', ejercicio: 'Ejercicio', historial: 'Historial' };
export function volverDesde(desde) {
  const v = vista(desde);
  return desde && NOMBRES[v] ? { href: desde, texto: NOMBRES[v] } : { href: '#ejercicios', texto: 'Ejercicios' };
}

// Pestaña marcada para cada pantalla.
export function pestana(hash) {
  const v = vista(hash);
  return { rutina: 'entrenar', sesion: 'entrenar', cambiar: 'entrenar', quiz: 'entrenar', ejercicio: 'ejercicios', progreso: 'historial' }[v] ?? v;
}
