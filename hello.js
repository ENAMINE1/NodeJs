import fs from 'fs';
import os from 'os';

fs.writeFileSync('hello.txt', 'Hello, World!');
const output = fs.readFileSync('hello.txt', 'utf-8');
console.log(output + " -> sync  read");


function sleep(ms) {
    return new Promise((resolve, reject) => {
        // run resolve callback function after ms milliseconds
        if (ms < 0)
            reject("Invalid time");
        else
            setTimeout(() => {
                resolve("done");
            }, ms);
    });
}

let p = sleep(2000).then((result) => {
    console.log("Sleep for 5 seconds " + result);
}).catch((error) => {
    console.log("Error: " + error);
}).finally(() => {
    console.log(p);
});

console.log(p);

fs.readFile('hello.txt', 'utf-8', async (err, data) => {
    await new Promise((resolve, reject) => {
        if (err) throw err;
        console.log(data + " -> async read");
    });
});

console.log("This is printed instantly before because sleep is now asynchronous.");
