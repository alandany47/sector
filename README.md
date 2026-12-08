# SECTOR

App de entrenamiento **libre y gratuita** para Android: ejercicios con fotos, rutinas listas y temporizador de series y descansos que te avisa aunque la pantalla esté apagada.

**Sin anuncios. Sin cuentas. Sin planes de pago. Funciona sin internet.** Tus datos se quedan en tu teléfono.

<p>
  <img src="docs/rutina.jpg" width="240" alt="Rutina Casa sin equipo">
  <img src="docs/descanso.jpg" width="240" alt="Temporizador de descanso">
  <img src="docs/ejercicios.jpg" width="240" alt="Catálogo filtrado por piernas">
</p>

## Qué trae

- **Ejercicios:** 44, con dos fotos cada uno. Filtra por zona del cuerpo, equipo y nivel.
- **Rutinas listas:** Primer día, Casa sin equipo, Movilidad y Gimnasio, cada una con un consejo corto.
- **Temporizador:** cuenta series y descansos, con ±15 s y pausa. Al terminar el descanso suena un aviso.
- **Historial:** cada entrenamiento terminado se guarda en el teléfono.
- **Consejos:** cortos y generales.

> Información general de entrenamiento. No sustituye la orientación de un médico, fisioterapeuta o entrenador.

## Instalar en Android

1. Abre la sección **Releases** de este repositorio desde tu teléfono y descarga `SECTOR.apk`.
2. Ábrelo. Android te pedirá permitir instalar apps de esta fuente: acéptalo solo para tu navegador.
3. Abre SECTOR y, al empezar tu primera rutina, permite las notificaciones.

## Desarrollo

No necesitas instalar Android Studio: GitHub Actions arma el APK en cada cambio (`.github/workflows/apk.yml`).

```bash
npm test        # prueba del temporizador
npm start       # abre la app en http://localhost:4180
```

- `www/` es la app (HTML, CSS y JavaScript sin dependencias).
- `www/js/timer.js` tiene la lógica del temporizador; `tests/timer.test.mjs` la prueba.
- `www/js/data.js` tiene ejercicios, rutinas y consejos. Para añadir un ejercicio, agrégalo ahí y corre `sh tools/fotos.sh`.
- `tools/android.sh` arma el proyecto Android con Capacitor.

## Licencia

Código bajo licencia [MIT](LICENSE). Fotos y fuentes de terceros: ver [CREDITOS.md](CREDITOS.md).
