
const EventEmitter = require('events');

const myEmitter = new EventEmitter();

myEmitter.on('greet', () => {
    console.log("Hello! Welcome to Node.js");
});

myEmitter.on('exit', () => {
    console.log("Exiting the program...");
});

myEmitter.emit('greet');
myEmitter.emit('exit');
