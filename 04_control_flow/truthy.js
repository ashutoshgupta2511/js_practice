const userEmail = "ashutosh@gmail.com"

if (userEmail) {
    console.log("got user email");
    
} else{
    console.log("dont have user email");
    
}

// falsy values ---false, 0, -0, BigInt 0n, null, undefined, Nan ""

//truthy values --- "0", "false", " ", [], {}, function(){}

const emptyObject = {}

if (Object.keys(emptyObject).length===0) {
    console.log("object is empty");
    
}

// Nullish coalescing Operator (??) : for catching null and undefined
let val1 
// val1 = 5 ?? 10
// // val 1 = null ??10
// val1 = undefined ?? 15

// ternary operator

// condition ? true : false

const iceTeaPrice = 100
iceTeaPrice <= 80 ? console.log("less than 80") : console.log("more than 80");

