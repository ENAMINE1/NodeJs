import fs from 'fs';
import os from 'os';

fs.writeFileSync('hello.txt', 'Hello, World!');
console.log("File written successfully");
const output = fs.readFileSync('hello.txt', 'utf-8');
console.log(output + "sync  read");


function sleep(milliseconds) {
    const start = Date.now();
    while (Date.now() - start < milliseconds);
}

fs.readFile('hello.txt', 'utf-8', (err, data) => {
    if (err) throw err;
    console.log(data + "async read");
});

sleep(50000);
console.log("This is printed after 5 seconds of sleep time.");
