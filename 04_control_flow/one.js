// const score = 200

// if(score >100){
//     let power = "fly"
//     console.log(`user power : ${power}`);

    
// }

// console.log(`user power : ${power}`);

const userLoggedIn = true
const debitCard = true
const loggedInFromGoogle = false
const loggedInFromEmail = true

if (userLoggedIn && debitCard && 2==3){
    console.log("allow to buy course");
    
} 
if (loggedInFromEmail || loggedInFromGoogle) {
    console.log("succesfull logged in");
    
}