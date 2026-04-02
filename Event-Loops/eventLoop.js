const fs = require('fs');

console.log("First...");

//Blocking Operation
// const data = fs.readFileSync('input.txt','utf-8');
// console.log(data);

//Non-blocking Operation
fs.readFile('input.txt','utf-8', (err, data) => {
    if(err){
        return console.log(err);
    } 
    console.log(data);
})

console.log("Last...");