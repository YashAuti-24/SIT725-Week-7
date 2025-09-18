const socket = io();

socket.on('number', (num) => {
  console.log('Random number:', num);
});


