// Ejercicios y fotos: free-exercise-db (Unlicense, dominio público) · https://github.com/yuhonas/free-exercise-db
// Nombres, zonas e indicaciones en español: escritos para SECTOR.
// zona: piernas · gluteo · pecho · espalda · hombros · brazos · abdomen · movilidad · cardio
// equipo: ninguno · mancuernas · maquina · polea · barra · kettlebell · liga
const e = (id, nombre, zona, equipo, nivel, tip, extra = {}) => ({ id, nombre, zona, equipo, nivel, tip, ...extra });

export const EXERCISES = [
  // Sin equipo
  e('Bodyweight_Squat', 'Sentadilla libre', 'piernas', 'ninguno', 1, 'Talones apoyados; baja como si te sentaras en una silla.'),
  e('Bodyweight_Walking_Lunge', 'Zancadas caminando', 'piernas', 'ninguno', 1, 'Paso largo, torso erguido, la rodilla de atrás casi toca el piso.'),
  e('Step-up_with_Knee_Raise', 'Subida a escalón con rodilla', 'piernas', 'ninguno', 1, 'Empuja con el talón de la pierna que sube.'),
  e('Butt_Lift_Bridge', 'Puente de glúteo', 'gluteo', 'ninguno', 1, 'Aprieta glúteos arriba un segundo; no arquees la espalda baja.'),
  e('Single_Leg_Glute_Bridge', 'Puente a una pierna', 'gluteo', 'ninguno', 2, 'Cadera nivelada; sube despacio.'),
  e('Pushups', 'Lagartijas', 'pecho', 'ninguno', 1, 'Cuerpo en línea recta; pecho cerca del piso.'),
  e('Incline_Push-Up', 'Lagartija inclinada', 'pecho', 'ninguno', 1, 'Manos en un banco o mesa firme; más fácil que en el piso.'),
  e('Bench_Dips', 'Fondos en banco', 'brazos', 'ninguno', 1, 'Codos hacia atrás, no hacia los lados.'),
  e('Superman', 'Superman', 'espalda', 'ninguno', 1, 'Levanta brazos y piernas sin forzar el cuello.'),
  e('Pullups', 'Dominadas', 'espalda', 'ninguno', 3, 'Empieza colgado con brazos estirados; sube sin balanceo.'),
  e('Chin-Up', 'Dominadas supinas', 'espalda', 'ninguno', 2, 'Palmas hacia ti; pecho hacia la barra.'),
  e('Plank', 'Plancha', 'abdomen', 'ninguno', 1, 'Glúteo apretado y cadera alineada.', { segundos: true }),
  e('Side_Bridge', 'Plancha lateral', 'abdomen', 'ninguno', 1, 'Codo bajo el hombro; cadera arriba.', { segundos: true }),
  e('Dead_Bug', 'Bicho muerto', 'abdomen', 'ninguno', 1, 'Espalda baja pegada al piso todo el tiempo.'),
  e('Cross-Body_Crunch', 'Abdominal cruzado', 'abdomen', 'ninguno', 1, 'Lleva el codo hacia la rodilla contraria, sin jalar la cabeza.'),
  e('Mountain_Climbers', 'Escaladores', 'cardio', 'ninguno', 1, 'Manos bajo los hombros; ritmo que puedas sostener.', { segundos: true }),
  // Movilidad
  e('Cat_Stretch', 'Gato-vaca', 'movilidad', 'ninguno', 1, 'Alterna redondear y arquear la espalda con la respiración.', { segundos: true }),
  e('Childs_Pose', 'Postura del niño', 'movilidad', 'ninguno', 1, 'Glúteos hacia los talones; respira lento.', { segundos: true }),
  e('Kneeling_Hip_Flexor', 'Flexor de cadera de rodillas', 'movilidad', 'ninguno', 1, 'Aprieta el glúteo de la pierna de atrás.', { segundos: true }),
  e('Hamstring_Stretch', 'Estiramiento de isquios', 'movilidad', 'ninguno', 1, 'Espalda larga; estira sin rebotar.', { segundos: true }),
  e('Inchworm', 'Gusano', 'movilidad', 'ninguno', 1, 'Camina con las manos hasta plancha y regresa.'),
  e('Worlds_Greatest_Stretch', 'Estiramiento completo en zancada', 'movilidad', 'ninguno', 2, 'Zancada, codo al piso y gira el pecho hacia arriba.'),
  e('Arm_Circles', 'Círculos de brazos', 'movilidad', 'ninguno', 1, 'Círculos pequeños que crecen poco a poco.', { segundos: true }),
  // Mancuernas / kettlebell / liga
  e('Goblet_Squat', 'Sentadilla goblet', 'piernas', 'kettlebell', 1, 'Pesa pegada al pecho; codos entre las rodillas.'),
  e('Dumbbell_Lunges', 'Zancadas con mancuernas', 'piernas', 'mancuernas', 1, 'Pasos firmes; el torso no se inclina.'),
  e('One-Arm_Kettlebell_Swings', 'Swing con kettlebell', 'gluteo', 'kettlebell', 2, 'El impulso sale de la cadera, no de los brazos.'),
  e('Dumbbell_Bench_Press', 'Press de pecho con mancuernas', 'pecho', 'mancuernas', 1, 'Baja controlado hasta la altura del pecho.'),
  e('Bent_Over_Two-Dumbbell_Row', 'Remo inclinado con mancuernas', 'espalda', 'mancuernas', 1, 'Espalda neutra; lleva los codos hacia la cadera.'),
  e('Dumbbell_Shoulder_Press', 'Press de hombro con mancuernas', 'hombros', 'mancuernas', 2, 'No arquees la espalda; sube sin chocar las pesas.'),
  e('Side_Lateral_Raise', 'Elevaciones laterales', 'hombros', 'mancuernas', 1, 'Peso ligero; sube hasta la altura del hombro.'),
  e('Dumbbell_Bicep_Curl', 'Curl de bíceps', 'brazos', 'mancuernas', 1, 'Codos fijos a los lados, sin impulso.'),
  e('Hammer_Curls', 'Curl martillo', 'brazos', 'mancuernas', 1, 'Palmas viéndose entre sí.'),
  e('Lateral_Raise_-_With_Bands', 'Elevación lateral con liga', 'hombros', 'liga', 1, 'Controla la bajada; la liga no debe jalarte.'),
  // Gimnasio
  e('Barbell_Squat', 'Sentadilla con barra', 'piernas', 'barra', 2, 'Barra sobre la espalda alta; rodillas en la línea de los pies.'),
  e('Leg_Press', 'Prensa de piernas', 'piernas', 'maquina', 1, 'Espalda baja pegada; no bloquees las rodillas.'),
  e('Leg_Extensions', 'Extensión de cuádriceps', 'piernas', 'maquina', 1, 'Pausa arriba; baja en dos segundos.'),
  e('Lying_Leg_Curls', 'Curl femoral acostado', 'piernas', 'maquina', 1, 'Cadera pegada al banco.'),
  e('Romanian_Deadlift', 'Peso muerto rumano', 'gluteo', 'barra', 2, 'Cadera atrás, barra cerca de las piernas, espalda neutra.'),
  e('Barbell_Bench_Press_-_Medium_Grip', 'Press de banca', 'pecho', 'barra', 2, 'Escápulas juntas; baja la barra al pecho medio.'),
  e('Wide-Grip_Lat_Pulldown', 'Jalón al pecho', 'espalda', 'polea', 1, 'Barra al pecho alto; sin balancearte.'),
  e('Seated_Cable_Rows', 'Remo sentado en polea', 'espalda', 'polea', 1, 'Pecho arriba, codos atrás, pausa de un segundo.'),
  e('Face_Pull', 'Face pull', 'hombros', 'polea', 2, 'Cuerda hacia la cara; abre los codos.'),
  e('Triceps_Pushdown', 'Extensión de tríceps en polea', 'brazos', 'polea', 1, 'Codos pegados al cuerpo; extiende completo.'),
  e('Cable_Crunch', 'Abdominal en polea', 'abdomen', 'polea', 1, 'Enrolla el torso; la cadera no se mueve.'),
];

export const ZONAS = { piernas: 'Piernas', gluteo: 'Glúteo', pecho: 'Pecho', espalda: 'Espalda', hombros: 'Hombros', brazos: 'Brazos', abdomen: 'Abdomen', movilidad: 'Movilidad', cardio: 'Cardio' };
export const EQUIPOS = { ninguno: 'Sin equipo', mancuernas: 'Mancuernas', kettlebell: 'Kettlebell', liga: 'Liga', barra: 'Barra', maquina: 'Máquina', polea: 'Polea' };
export const NIVELES = { 1: 'Principiante', 2: 'Intermedio', 3: 'Avanzado' };

// Rutinas: [id, series, reps o segundos, descanso en segundos]
const paso = (id, series, cantidad, descanso) => ({ id, series, cantidad, descanso });
export const ROUTINES = [
  { id: 'principiante', nombre: 'Primer día', zona: 'cuerpo completo, suave', minutos: 15,
    consejo: 'Si es tu primera vez, termina con energía de sobra. Repite esta rutina 2 o 3 veces por semana antes de pasar a otra.', pasos: [
    paso('Incline_Push-Up', 2, 8, 60), paso('Bodyweight_Squat', 2, 10, 60), paso('Butt_Lift_Bridge', 2, 10, 45),
    paso('Dead_Bug', 2, 8, 45), paso('Side_Bridge', 2, 20, 45), paso('Cat_Stretch', 1, 40, 30) ] },
  { id: 'casa', nombre: 'Casa sin equipo', zona: 'cuerpo completo', minutos: 25,
    consejo: 'Si las lagartijas cuestan mucho, apoya las rodillas o usa una mesa firme. Si sobran fuerzas, baja más lento.', pasos: [
    paso('Bodyweight_Squat', 3, 12, 60), paso('Pushups', 3, 8, 60), paso('Butt_Lift_Bridge', 3, 12, 45),
    paso('Superman', 3, 10, 45), paso('Plank', 3, 30, 45), paso('Mountain_Climbers', 2, 30, 60) ] },
  { id: 'movilidad', nombre: 'Movilidad', zona: 'espalda, cadera y hombros', minutos: 12,
    consejo: 'Estira hasta sentir tensión, nunca dolor. Respira lento y no rebotes. Sirve también para días de descanso.', pasos: [
    paso('Cat_Stretch', 2, 40, 15), paso('Childs_Pose', 2, 40, 15), paso('Kneeling_Hip_Flexor', 2, 40, 15),
    paso('Hamstring_Stretch', 2, 40, 15), paso('Inchworm', 2, 6, 30), paso('Worlds_Greatest_Stretch', 2, 6, 30),
    paso('Arm_Circles', 2, 30, 15) ] },
  { id: 'gimnasio', nombre: 'Gimnasio', zona: 'cuerpo completo con máquinas', minutos: 45,
    consejo: 'Elige un peso con el que terminarías 2 repeticiones más. Si no conoces una máquina, pide al personal que te la ajuste.', pasos: [
    paso('Leg_Press', 3, 12, 90), paso('Wide-Grip_Lat_Pulldown', 3, 10, 90), paso('Dumbbell_Bench_Press', 3, 10, 90),
    paso('Seated_Cable_Rows', 3, 12, 75), paso('Romanian_Deadlift', 3, 10, 90), paso('Face_Pull', 2, 15, 60),
    paso('Plank', 3, 30, 45) ] },
];

export const TIPS = [
  'Calienta de 5 a 10 minutos antes de empezar: camina, mueve hombros y cadera.',
  'Si una repetición se ve fea, termina la serie ahí. La técnica va primero.',
  'Sube peso o repeticiones poco a poco, no todo en la misma semana.',
  'Dormir bien y comer suficiente proteína ayudan a recuperarte.',
  'Un dolor agudo o en una articulación no es normal: detente.',
  'Bebe agua durante el entrenamiento, aunque no sientas sed.',
];
export const AVISO = 'Información general de entrenamiento. No sustituye la orientación de un médico, fisioterapeuta o entrenador.';
