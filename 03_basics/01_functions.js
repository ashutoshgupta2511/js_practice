// function sayMyName() {
//     console.log("a");
//     console.log("s");
//     console.log("h");
//     console.log("u");
//     console.log("t");
//     console.log("o");
//     console.log("s");
//     console.log("h");
    
// }

// sayMyName()

// function addTwoNumber(number1, number2){
//     console.log(number1 + number2);
    
// }
function addTwoNumber(number1, number2){
    // let result = number1 + number2
    // return result
    return number1 + number2
}

// addTwoNumber("3", 4)
const result = addTwoNumber(3, 4)
// console.log(result);

function loginInUserMessage(username = "sam"){
    if (username === undefined) {
        console.log("please enter a username");
        return
    }
    return `${username} just logged in`
}

// console.log(loginInUserMessage("ashutosh"));

function calculateCartPrice(...num1){
    return num1
}

console.log(calculateCartPrice(200, 400, 500, 600));

const user = {
    username :"ashutosh",
    price: 400,

}

function handleNewObject(anyObject){
    console.log(`the username is ${anyObject.username} and price is ${anyObject.price}`);
    
}

// handleNewObject(user)

handleNewObject({
    username: "ashutosh",
    price: 600,
})

const newArray = [200,500,600,599]

function secondValue(anyArray){
    return anyArray[1]

}

// console.log(secondValue(newArray));
console.log(secondValue([200,700,877]));


