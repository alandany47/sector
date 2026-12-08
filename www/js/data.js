// Fotos e ids: https://github.com/yuhonas/free-exercise-db (Unlicense)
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
  e('Glute_Kickback', 'Patada de glúteo', 'gluteo', 'ninguno', 1, 'En cuatro apoyos; empuja el talón hacia el techo sin arquear la espalda.'),
  e('Inverted_Row', 'Remo invertido', 'espalda', 'ninguno', 1, 'Bajo una barra baja o una mesa firme; cuerpo recto y pecho hacia la barra.'),
  // Movilidad
  e('Cat_Stretch', 'Gato-vaca', 'movilidad', 'ninguno', 1, 'Alterna redondear y arquear la espalda con la respiración.', { segundos: true }),
  e('Childs_Pose', 'Postura del niño', 'movilidad', 'ninguno', 1, 'Glúteos hacia los talones; respira lento.', { segundos: true }),
  e('Kneeling_Hip_Flexor', 'Flexor de cadera de rodillas', 'movilidad', 'ninguno', 1, 'Aprieta el glúteo de la pierna de atrás.', { segundos: true }),
  e('Hamstring_Stretch', 'Estiramiento de isquios', 'movilidad', 'ninguno', 1, 'Espalda larga; estira sin rebotar.', { segundos: true }),
  e('Inchworm', 'Gusano', 'movilidad', 'ninguno', 1, 'Camina con las manos hasta plancha y regresa.'),
  e('Worlds_Greatest_Stretch', 'Estiramiento completo en zancada', 'movilidad', 'ninguno', 2, 'Zancada, codo al piso y gira el pecho hacia arriba.'),
  e('Arm_Circles', 'Círculos de brazos', 'movilidad', 'ninguno', 1, 'Círculos pequeños que crecen poco a poco.', { segundos: true }),
  e('Shoulder_Stretch', 'Estiramiento de hombro', 'movilidad', 'ninguno', 1, 'Cruza el brazo frente al pecho y sostenlo sin subir el hombro.', { segundos: true }),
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
  e('Incline_Dumbbell_Press', 'Press inclinado con mancuernas', 'pecho', 'mancuernas', 1, 'Banco a 30–45°; baja las pesas a los lados del pecho alto.'),
  e('One-Arm_Dumbbell_Row', 'Remo a una mano', 'espalda', 'mancuernas', 1, 'Mano y rodilla en el banco; jala la pesa hacia la cadera.'),
  e('Shoulder_Press_-_With_Bands', 'Press de hombro con liga', 'hombros', 'liga', 1, 'Pisa la liga y empuja hacia arriba sin arquear la espalda.'),
  e('Band_Pull_Apart', 'Separación con liga', 'hombros', 'liga', 1, 'Brazos estirados al frente; abre hasta que la liga toque el pecho.'),
  e('Band_Assisted_Pull-Up', 'Dominada asistida con liga', 'espalda', 'liga', 1, 'La liga te ayuda abajo; sube y baja con control.'),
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
  e('Smith_Machine_Squat', 'Sentadilla en Smith', 'piernas', 'maquina', 1, 'Pies un poco delante de la barra; baja mientras la espalda siga recta.'),
  e('Hack_Squat', 'Sentadilla hack', 'piernas', 'maquina', 1, 'Espalda pegada al respaldo; rodillas en la línea de los pies.'),
  e('Seated_Leg_Curl', 'Curl femoral sentado', 'piernas', 'maquina', 1, 'Rodillo sobre los tobillos; regresa lento.'),
  e('Standing_Calf_Raises', 'Pantorrilla de pie', 'piernas', 'maquina', 1, 'Sube en puntas, pausa arriba y baja hasta estirar.'),
  e('Seated_Calf_Raise', 'Pantorrilla sentado', 'piernas', 'maquina', 1, 'Rodillas bajo el soporte; recorrido completo.'),
  e('Barbell_Hip_Thrust', 'Hip thrust con barra', 'gluteo', 'barra', 2, 'Espalda alta en el banco; mentón al pecho y aprieta arriba.'),
  e('Thigh_Abductor', 'Abductores en máquina', 'gluteo', 'maquina', 1, 'Abre despacio y regresa sin soltar el peso.'),
  e('Leverage_Chest_Press', 'Press de pecho en máquina', 'pecho', 'maquina', 1, 'Agarres a la altura del pecho; empuja sin bloquear los codos.'),
  e('Butterfly', 'Aperturas en máquina', 'pecho', 'maquina', 1, 'Codos un poco doblados; junta las manos sin chocarlas.'),
  e('Close-Grip_Front_Lat_Pulldown', 'Jalón con agarre cerrado', 'espalda', 'polea', 1, 'Pecho arriba; lleva la barra hacia la clavícula.'),
  e('Hyperextensions_Back_Extensions', 'Hiperextensiones', 'espalda', 'maquina', 1, 'Sube hasta alinear el cuerpo, no más.'),
  e('Leverage_Shoulder_Press', 'Press de hombro en máquina', 'hombros', 'maquina', 1, 'Espalda pegada al respaldo; empuja sin arquearte.'),
  e('Reverse_Machine_Flyes', 'Aperturas inversas en máquina', 'hombros', 'maquina', 1, 'Abre los brazos hacia atrás con los hombros abajo.'),
  e('Machine_Bicep_Curl', 'Curl de bíceps en máquina', 'brazos', 'maquina', 1, 'Codos apoyados; sube y baja sin despegar los brazos.'),
  e('Dip_Machine', 'Fondos en máquina', 'brazos', 'maquina', 1, 'Codos hacia atrás; extiende completo sin encoger los hombros.'),
  e('Ab_Crunch_Machine', 'Abdominal en máquina', 'abdomen', 'maquina', 2, 'Enrolla el torso; el peso lo mueve el abdomen, no los brazos.'),
];

// Ejercicios que se pueden cambiar entre sí: mismo movimiento con otro equipo o dificultad.
export const PATRONES = {
  sentadilla: ['Bodyweight_Squat', 'Goblet_Squat', 'Smith_Machine_Squat', 'Leg_Press', 'Hack_Squat', 'Barbell_Squat'],
  zancada: ['Bodyweight_Walking_Lunge', 'Step-up_with_Knee_Raise', 'Dumbbell_Lunges', 'Leg_Extensions'],
  femoral: ['Lying_Leg_Curls', 'Seated_Leg_Curl', 'Romanian_Deadlift'],
  pantorrilla: ['Standing_Calf_Raises', 'Seated_Calf_Raise'],
  gluteo: ['Butt_Lift_Bridge', 'Glute_Kickback', 'Single_Leg_Glute_Bridge', 'Thigh_Abductor', 'Barbell_Hip_Thrust', 'One-Arm_Kettlebell_Swings'],
  empuje: ['Incline_Push-Up', 'Pushups', 'Leverage_Chest_Press', 'Butterfly', 'Dumbbell_Bench_Press', 'Incline_Dumbbell_Press', 'Barbell_Bench_Press_-_Medium_Grip'],
  jalon: ['Band_Assisted_Pull-Up', 'Wide-Grip_Lat_Pulldown', 'Close-Grip_Front_Lat_Pulldown', 'Chin-Up', 'Pullups'],
  remo: ['Inverted_Row', 'Seated_Cable_Rows', 'One-Arm_Dumbbell_Row', 'Bent_Over_Two-Dumbbell_Row'],
  lumbar: ['Superman', 'Hyperextensions_Back_Extensions'],
  pressHombro: ['Shoulder_Press_-_With_Bands', 'Leverage_Shoulder_Press', 'Dumbbell_Shoulder_Press'],
  lateral: ['Lateral_Raise_-_With_Bands', 'Side_Lateral_Raise'],
  posterior: ['Band_Pull_Apart', 'Reverse_Machine_Flyes', 'Face_Pull'],
  biceps: ['Machine_Bicep_Curl', 'Dumbbell_Bicep_Curl', 'Hammer_Curls'],
  triceps: ['Bench_Dips', 'Dip_Machine', 'Triceps_Pushdown'],
  plancha: ['Plank', 'Side_Bridge', 'Mountain_Climbers'],
  abdominal: ['Dead_Bug', 'Cross-Body_Crunch', 'Cable_Crunch', 'Ab_Crunch_Machine'],
  espaldaMov: ['Cat_Stretch', 'Childs_Pose'],
  cadera: ['Kneeling_Hip_Flexor', 'Worlds_Greatest_Stretch'],
  isquios: ['Hamstring_Stretch', 'Inchworm'],
  hombroMov: ['Arm_Circles', 'Shoulder_Stretch'],
};
const patronDe = Object.fromEntries(Object.values(PATRONES).flatMap(ids => ids.map(id => [id, ids])));
export const alternativas = id => (patronDe[id] ?? []).filter(x => x !== id);

// Video de ejemplo: búsqueda en YouTube (abre fuera de la app y necesita internet).
export const ejemploUrl = x => `https://www.youtube.com/results?search_query=${encodeURIComponent(x.nombre + ' ejercicio técnica')}`;

export const ZONAS = { piernas: 'Piernas', gluteo: 'Glúteo', pecho: 'Pecho', espalda: 'Espalda', hombros: 'Hombros', brazos: 'Brazos', abdomen: 'Abdomen', movilidad: 'Movilidad', cardio: 'Cardio' };
export const EQUIPOS = { ninguno: 'Sin equipo', mancuernas: 'Mancuernas', kettlebell: 'Kettlebell', liga: 'Liga', barra: 'Barra', maquina: 'Máquina', polea: 'Polea' };
export const NIVELES = { 1: 'Principiante', 2: 'Intermedio', 3: 'Avanzado' };

// cantidad = reps, o segundos si el ejercicio es cronometrado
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
