const name = "ashutosh"
const repoCount = 50

// console.log(name + repoCount + " Value"); // not used in industru practices jsut for learning

console.log(`hello my name is ${name} and my repoCount is ${repoCount}`); // modern way of writing, prefer this

const gameName = new String('ashutosh-gupta-lucknow')

// console.log(gameName[0]);
// console.log(gameName.__proto__);

// console.log(gameName.length); // to tell the length of string

// console.log(gameName.toUpperCase());

console.log(gameName.charAt(2)); // returns the letter or the character when given index

console.log(gameName.indexOf('t')); // tells the index or position of the letter when specified in the prototype

const newString = gameName.substring(0 , 4) // creates a substring of original string from specified range

console.log(newString);

const anotherString = gameName.slice(-8, 4) // creates a substring in reverse order or to provide a negative value
console.log(anotherString);


const newStringOne = "    hello    "
console.log(newStringOne);
console.log(newStringOne.trim()); // remove unwanted white spaces from the string

const url = "https://ashutosh.com/ashutosh%20gupta"
console.log(url.replace('%20', "-")); // .replace() is a string method that returns a new string with a matched piece swapped out by default, only first match is replaced 


console.log(url.includes('ironman'));/* checks whether a URL string contains a specific word, path, or character sequence, returning true if found and false if not. */


console.log(gameName.split('-')); //.split() is a string method that divides a string into an ordered array of substrings based on a separator you provide









