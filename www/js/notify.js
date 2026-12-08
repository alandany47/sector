// Avisos al terminar un tiempo.
// En el APK: notificación local de Android (suena aunque la pantalla esté apagada).
// En el navegador: Notification + vibración + tono, solo mientras la página esté viva.
const LN = globalThis.Capacitor?.Plugins?.LocalNotifications;
const ID = 1;
let webTimer = null;

export const isNative = () => !!(globalThis.Capacitor?.isNativePlatform?.() && LN);

export async function askPermission() {
  try {
    if (isNative()) {
      const p = await LN.checkPermissions();
      if (p.display !== 'granted') await LN.requestPermissions();
      return;
    }
    if ('Notification' in globalThis && Notification.permission === 'default') await Notification.requestPermission();
  } catch { /* sin permiso: queda el tono en pantalla */ }
}

export async function schedule(at, title, body) {
  await cancel();
  if (isNative()) {
    try {
      await LN.schedule({ notifications: [{ id: ID, title, body, channelId: 'descanso', schedule: { at: new Date(at), allowWhileIdle: true } }] });
    } catch (err) { console.warn('No se pudo programar el aviso', err); }
    return;
  }
  webTimer = setTimeout(() => ring(title, body), Math.max(0, at - Date.now()));
}

export async function cancel() {
  clearTimeout(webTimer); webTimer = null;
  if (isNative()) { try { await LN.cancel({ notifications: [{ id: ID }] }); } catch { /* nada programado */ } }
}

export async function setupChannel() {
  if (!isNative()) return;
  try { await LN.createChannel({ id: 'descanso', name: 'Fin de descanso', importance: 5, vibration: true, visibility: 1 }); } catch { /* Android viejo */ }
}

let audio;
export function ring(title, body) {
  navigator.vibrate?.([200, 120, 200]);
  try {
    audio ||= new AudioContext();
    const t = audio.currentTime;
    for (const [f, d] of [[660, 0], [880, 0.22]]) {
      const o = audio.createOscillator(), g = audio.createGain();
      o.frequency.value = f; o.type = 'sine';
      g.gain.setValueAtTime(0.0001, t + d); g.gain.exponentialRampToValueAtTime(0.25, t + d + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.35);
      o.connect(g).connect(audio.destination); o.start(t + d); o.stop(t + d + 0.4);
    }
  } catch { /* sin audio */ }
  if (!isNative() && document.hidden && globalThis.Notification?.permission === 'granted') new Notification(title, { body, icon: 'assets/icon-192.png' });
}
