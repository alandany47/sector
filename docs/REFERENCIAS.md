# Referencias

Apps que revisé antes de hacer el quiz (diciembre 2026). Tomé ideas de flujo y las rehice a nuestra manera; nada de código ni diseño copiado, y nada que haga falta pagar. Las de código abierto son AGPL, GPL o MIT; no reusé nada de su código.

| App | Qué hace bien | Qué estorba | Idea para SECTOR |
|---|---|---|---|
| [wger](https://github.com/wger-project/wger) (AGPL) | Rutinas propias, progresión de peso, base de ejercicios abierta | Mucho para empezar: dieta, medidas, servidor propio | Base de ejercicios abierta y datos del usuario en su lado |
| [Feeel](https://flathub.org/apps/com.enjoyingfoss.feeel) (AGPL) | Sin internet, sin rastreo, rutina de 7 minutos lista para usar | Pocos ejercicios; poca actividad reciente | Abrir y empezar sin configurar nada |
| [Massive](https://github.com/brandonp2412/Massive) / [Flex](https://github.com/brandonp2412/flexify) (GPL / MIT) | Registro de series rápido, temporizador de descanso automático, sin cuenta | Pensadas para quien ya sabe qué hacer | Descanso que arranca solo al marcar la serie |
| [GymLog](https://f-droid.org/en/packages/io.github.dcmcand.gymlog/) (MIT) | Temporizador con barra, botón para alargar y notificación fija | Solo registro, sin guía | ±15 s y aviso aunque la app esté cerrada |
| [Fitbod](https://help.fitbod.me/hc/en-us/articles/30721771750039-Getting-Started-with-Fitbod-A-New-User-s-Guide) (comercial) | Preguntas iniciales de experiencia, meta y equipo; "Replace" por ejercicios del mismo músculo; la duración cambia cuántos ejercicios hay | Suscripción, cuenta obligatoria | Quiz corto y cambio por ejercicio del mismo grupo |
| [Nike Training Club](https://www.nike.com/help/a/ntc-nrc/app) (comercial) | Pregunta dónde entrenas, nivel y equipo, y filtra por eso | Cuenta obligatoria; los detalles del onboarding no están documentados oficialmente | Respuestas con un toque y una línea de ayuda bajo cada opción |

## Qué tomamos

- Un quiz de 4 preguntas (tiempo, lugar y equipo, nivel, qué trabajar), respuestas de un toque, que se puede saltar o repetir. Viene de Fitbod y NTC.
- El tiempo cambia cuántos ejercicios y series hay, no el tipo de rutina (Fitbod).
- Cambiar un ejercicio por otro del mismo movimiento (Fitbod "Replace"; ya estaba en la 0.3).
- Descanso que arranca solo y se alarga con un toque (Flex, GymLog).
- Todo en el teléfono, sin cuenta ni internet (Feeel, Flex).
- Registro de peso y repeticiones por serie con lo de la última vez ya puesto, y gráficas de progreso (wger, Massive/Flex). Se puede apagar en Perfil para solo seguir la rutina.

## Qué decidimos no hacer

- Cuenta, nube o servidor propio.
- Dieta y medidas corporales.
- Recomendaciones que "aprenden" del uso: el quiz arma la rutina con reglas simples que se pueden leer en `www/js/plan.js`.
- Programas de varias semanas.

Sin confirmar: el número de versión actual en F-Droid de wger y Flex, y el orden exacto de las preguntas iniciales de Fitbod y NTC (solo hay reseñas y ayuda, no capturas oficiales).
