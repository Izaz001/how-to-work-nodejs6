const fs = require ('fs');


// fs.appendFileSync('./readme.txt', `Hello This your time and date ${new Date().toLocaleString()}\n`);

// blocking...synchronous way

// console.log('1');

// const result = fs.readFileSync('./readme.txt', 'utf8');
// console.log(result);

// console.log('2');
// console.log('3');

// Non Blocking...Asynchronous way
// console.log('1');
// const result = fs.readFile('./readme.txt', 'utf8', (err, result) => {
//     console.log(result);
// });

// console.log('2');
// console.log('3');

const os = require('os');

console.log(os.cpus().length);