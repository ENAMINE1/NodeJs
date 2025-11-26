import fs from 'fs';
import os from 'os';

fs.writeFileSync('hello.txt', 'Hello, World!');
const output = fs.readFileSync('hello.txt', 'utf-8');
console.log(output + " -> sync  read");


function sleep(ms) {
  return new Promise((resolve, reject) => {
    // run resolve callback function after ms milliseconds and resolve returns whatever is passed to it
    setTimeout(() => {
        resolve("done");
    }, ms);
  });
}

let p = sleep(5000).then((result) => {
    console.log("Sleep for 5 seconds " + result);
});

console.log(p);

fs.readFile('hello.txt', 'utf-8', async (err, data) => {
    if (err) throw err;
    // the return value of a promise in the syntax of async and await is whatever is written in the resolve or reject callback function it can be a string, number, object or anything or even be a promise itself
    const pp = await new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("done");
        }, 2000);
    });
    console.log(data + " -> async read");
});


console.log("This is printed instantly before because sleep is now asynchronous.");
