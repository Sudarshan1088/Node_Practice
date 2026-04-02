
add = require('./app.js'); 
sum = add(2,6);

//multiple exports
const {firstName, lastName, arr} = require('./multiExpo.js');

console.log("Full name is: " + firstName + " " + lastName);

for(let i=0; i<arr.length; i++){
    console.log((i+1) + ". Array items are: " + arr[i]);
}

console.log('Hello, World!');