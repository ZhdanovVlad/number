import { createConnection, Socket } from 'net';

let min: number = 1;
let max: number = 100;
let attempts: number = 0;

let guess: number;

let socket: Socket;

function makeGuess(): void {
  guess = Math.floor((min + max) / 2);
  attempts++;
  console.log(`Попытка ${attempts}: ${guess}`);
  socket.write(guess + '\n');
}

socket = createConnection(3001, 'localhost', () => {
  console.log(`Подключено к Game-Client`);
  makeGuess(); 
});

socket.on('data', (data) => {
  const response: string = data.toString().trim();
  console.log(`Ответ: "${response}"`);

  if (response === 'верно') {
    console.log(`Я угадал число за ${attempts} попыток!`);
    socket.end();
    return;
  }

  if (response === 'больше') {
    min = guess + 1;
  } else if (response === 'меньше') {
    max = guess - 1;
  }

  if (min > max) {
    console.log(`Ошибка: диапазон сломан`);
    socket.end();
    return;
  }

  setTimeout(makeGuess, 300);
});

socket.on('error', (err) => {
  console.error(`Ошибка: ${err.message}`);
});

socket.on('close', (hadError) => {
  if (hadError) {
    console.log('Соединение закрыто с ошибкой');
  } else {
    console.log('Игра завершена');
  }
  process.exit(0);
});
