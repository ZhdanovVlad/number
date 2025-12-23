"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// src/client.ts
const net_1 = require("net");
const MIN = 1;
const MAX = 100;
const secretNumber = Math.floor(Math.random() * (MAX - MIN + 1)) + MIN;
console.log(`🎯 Загадано число: ${secretNumber}`);
console.log(`🎮 Ожидаем подключения на порту 3001...`);
const server = (0, net_1.createServer)((socket) => {
    console.log(`🔗 Клиент подключился`);
    socket.on('data', (data) => {
        const guess = parseInt(data.toString().trim(), 10);
        if (isNaN(guess)) {
            socket.write('ошибка\n');
            return;
        }
        console.log(`🤔 Получено число: ${guess}`);
        if (guess > secretNumber) {
            socket.write('меньше\n');
        }
        else if (guess < secretNumber) {
            socket.write('больше\n');
        }
        else {
            socket.write('верно\n');
            console.log(`🎉 Угадано!`);
            socket.end();
        }
    });
    socket.on('end', () => {
        console.log('🔌 Клиент отключился');
    });
});
server.listen(3001);
