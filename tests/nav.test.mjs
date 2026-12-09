import assert from 'node:assert/strict';
import * as N from '../www/js/nav.js';

assert.equal(N.atras({ depth: 2, hash: '#ejercicio/Plank' }), 'back');
assert.equal(N.atras({ depth: 0, hash: '#ejercicio/Plank' }), 'home', 'si abriste directo una ficha, regresa al inicio');
assert.equal(N.atras({ depth: 0, hash: '#entrenar' }), 'exit', 'solo sale desde el inicio');
assert.equal(N.atras({ depth: 0, hash: '' }), 'exit');

assert.equal(N.entrenar({ sesion: { rutina: 'casa' }, perfil: {}, hash: '#perfil' }), '#sesion');
assert.equal(N.entrenar({ sesion: null, perfil: { enfoque: 'todo' }, hash: '#perfil' }), '#rutina/tuya');
assert.equal(N.entrenar({ sesion: null, perfil: { enfoque: 'todo' }, hash: '#rutina/tuya' }), '#entrenar');
assert.equal(N.entrenar({ sesion: null, perfil: {}, hash: '#perfil' }), '#entrenar');

assert.deepEqual(N.volverDesde('#rutina/tuya'), { href: '#rutina/tuya', texto: 'Rutina' });
assert.deepEqual(N.volverDesde('#sesion'), { href: '#sesion', texto: 'Entrenamiento' });
assert.deepEqual(N.volverDesde('#ejercicios'), { href: '#ejercicios', texto: 'Ejercicios' });
assert.deepEqual(N.volverDesde(null), { href: '#ejercicios', texto: 'Ejercicios' });

assert.equal(N.pestana('#ejercicio/Plank'), 'ejercicios');
assert.equal(N.pestana('#sesion'), 'entrenar');
assert.equal(N.pestana(''), 'entrenar');
console.log('PASS: navegación (regreso, pestaña Entrenar, volver a donde venías).');
