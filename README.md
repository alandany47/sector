# SECTOR

Una app de entrenamiento para Android que hice porque quería algo simple: elegir una rutina, que me cuente series y descansos y que me avise cuando se acaba el descanso aunque tenga el teléfono bloqueado.

Es gratis para todos y así se va a quedar: sin anuncios, sin cuentas y sin funciones de paga. Funciona sin internet y todo se guarda en el teléfono.

<p>
  <img src="docs/rutina.jpg" width="240" alt="Rutina Casa sin equipo">
  <img src="docs/descanso.jpg" width="240" alt="Temporizador de descanso">
  <img src="docs/ejercicios.jpg" width="240" alt="Catálogo filtrado por piernas">
</p>

Trae 68 ejercicios con fotos de inicio y final del movimiento (filtrables por zona, equipo y nivel), cuatro rutinas (Primer día, Casa sin equipo, Movilidad y Gimnasio), temporizador con pausa y ±15 s, e historial. Si un ejercicio no te gusta o no tienes la máquina, lo cambias por otro del mismo movimiento (en máquina, libre o más fácil), y cada uno tiene un enlace para buscar ejemplos en YouTube.

En cada serie puedes anotar peso y repeticiones (ya vienen puestos los de la última vez), y en Historial ves cuántas veces entrenas por semana y una gráfica por ejercicio. Si no quieres registrar, se apaga en Perfil.

Al abrirla por primera vez te hace 4 preguntas (tiempo, dónde entrenas, nivel y qué quieres trabajar) y arma "Tu rutina". Se puede saltar, y las respuestas se cambian después en Perfil. No hay cuenta: el perfil y el historial viven en el teléfono.

Los consejos de la app son generales; no sustituyen a un médico, fisioterapeuta o entrenador.

## Instalar

Descarga `SECTOR.apk` desde Releases en el teléfono y ábrelo. Android va a pedir permiso para instalar desde el navegador. Al empezar la primera rutina, acepta las notificaciones; sin eso no suena el aviso.

## Desarrollo

```bash
npm test     # prueba del temporizador
npm start    # http://localhost:4180
```

La app está en `www/` (HTML, CSS y JS, sin framework). Los ejercicios y rutinas están en `www/js/data.js`; si agregas uno, `sh tools/fotos.sh` baja sus fotos. El APK lo arma GitHub Actions con Capacitor (`tools/android.sh`), así que no hace falta Android Studio.

Antes del quiz revisé otras apps de entrenamiento; lo que tomé de cada una y lo que dejé fuera está en [docs/REFERENCIAS.md](docs/REFERENCIAS.md).

## Licencia

MIT. Las fotos y la fuente son de terceros: ver [CREDITOS.md](CREDITOS.md).
