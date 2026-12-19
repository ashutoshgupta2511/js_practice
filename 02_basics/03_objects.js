// singleton

// object literals 

const mySym = Symbol("key1")

const JsUser = {
    name : "ashutosh",
    "full name": "ashutosh gupta",
    age: 18,
    location : "Jaipur",
    email : "ashutosh@gmail.com",
    isLoggedIn: false,
    lastLoginDays : ["Monday", "Saturday"],
    [mySym]: "myKey1",
}

console.log(JsUser.email);
console.log(JsUser["email"]); // this another method of accessing elements of object, the reason we are writing like this cause email itself treated as string

console.log(JsUser["full name"]); //if the key is declared inside " " then this is the only way of accesing property of object
console.log(typeof mySym);

JsUser.email = "ashutosh@chatgpt.com"
// Object.freeze(JsUser)
JsUser.email = "ashutosh@microsoft.com"


JsUser.greeting = function(){
    console.log("hello Js user")
}

JsUser.greetingTwo = function(){
    console.log(`hello Js user, ${this.name} `)
}

console.log(JsUser.greeting());
console.log(JsUser);
