// Primitive datatypes

// 7 Types :String, number, Boolean, null, undefined, Symbol, BigInt,
const score = 100
const scoreValue= 100.3

const isLoggedIn = false
const outsideTemp = null
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId);
// const bigNumber= 398759594594585409n


// Reference (Non-primitive)

// Array, Objects, Functions

const heroes = ["iron-man", "daredevil", "spider-man"]
let myObj = {
    name: "ashutosh",
    age: 21,
}

const myFunction = function() {
    console.log("hello world");
    
}

console.log(typeof myFunction); // function =>fucntion
console.log( typeof outsideTemp); // null => object
console.log(typeof heroes); // array => object
console.log(typeof anotherId); // symbol => symbol






