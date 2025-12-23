import { createServer, Socket } from 'net';

const MIN: number = 1;
const MAX: number = 100;
const secretNumber: number = Math.floor(Math.random() * (MAX - MIN + 1)) + MIN;

console.log(`Загадано число: ${secretNumber}`);
console.log(`Ожидаем подключения на порту 3001...`);

const server = createServer((socket: Socket) => {
  console.log(`Сервер подключился`);

  socket.on('data', (data: Buffer) => {
    const guess: number = parseInt(data.toString().trim(), 10);
    if (isNaN(guess)) {
      socket.write('ошибка\n');
      return;
    }

    console.log(`Получено число: ${guess}`);

    if (guess > secretNumber) {
      socket.write('меньше\n');
    } else if (guess < secretNumber) {
      socket.write('больше\n');
    } else {
      socket.write('верно\n');
      console.log(`Угадано! Это число ${secretNumber}`);
      socket.end(); 
    }
  });

  socket.on('error', (err: Error) => {
    console.log(`Ошибка соединения: ${err.message}`);
  });

  socket.on('close', (hadError: boolean) => {
    if (hadError) {
      console.log('Соединение закрыто с ошибкой');
    } else {
      console.log('Соединение закрыто корректно');
    }
  });
});

server.listen(3001, () => {
  console.log(`Сервер запущен на порту 3001`);
});

server.on('error', (err: Error) => {
  console.error(`Ошибка сервера: ${err.message}`);
});


