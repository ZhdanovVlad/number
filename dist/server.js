"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// src/server.ts
const net_1 = require("net");
let min = 1;
let max = 100;
let attempts = 0;
console.log(`🔍 Game-Server: запуск...`);
const socket = (0, net_1.createConnection)(3001, 'localhost', () => {
    console.log(`✅ Подключено к Game-Client`);
    makeGuess();
});
function makeGuess() {
    const guess = Math.floor((min + max) / 2);
    attempts++;
    console.log(`🔁 Попытка ${attempts}: ${guess}`);
    socket.write(guess + '\n');
}
socket.on('data', (data) => {
    const response = data.toString().trim();
    console.log(`📥 Ответ: "${response}"`);
    if (response === 'верно') {
        console.log(`🎉 Угадал число за ${attempts} попыток!`);
        socket.end();
        return;
    }
    if (response === 'больше') {
        min = guess + 1;
    }
    else if (response === 'меньше') {
        max = guess - 1;
    }
    if (min > max) {
        console.log(`❌ Ошибка: диапазон сломан`);
        socket.end();
        return;
    }
    setTimeout(makeGuess, 300);
});
socket.on('end', () => {
    console.log('🔌 Соединение закрыто');
});
socket.on('error', (err) => {
    console.error(`❌ Ошибка: ${err.message}`);
});
