const score = 400

const balance =  new Number(100) // this is another way of declaring a variable into number
console.log(balance);

console.log(balance.toString()); // to convert number to string
console.log(balance.toString().length);

// console.log(balance.toFixed(2)); // Rounds a number to 'n' decimal places and returns it as a STRING

const otherNumber = 123.8966

console.log(otherNumber.toPrecision(2));

const hundreds = 10000000
// console.log(hundreds.toLocaleString('en-IN'));

//***********************maths****************** */

console.log(Math); // it is a object that provides standard mathematical constants and functions

console.log(Math.abs(-4)); // converts a -ve to +ve
console.log(Math.round(4.6)); // round off the number

console.log(Math.random()); // generates a random number from 0 to 1

console.log(Math.random()*10 + 1); // shift one number to the right by multiplying by 10 and to avoid 0 add + 1
console.log((Math.random()*10) +1);

const min=  10 // sometimes we have to use min or max value to generate random number it can also be used to generate from specified range
const max= 20
console.log(Math.floor(Math.random()* (max - min + 1)) + min); // generate number from 10 to 20 using min and max


