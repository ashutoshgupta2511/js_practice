const user = {
    username : "ashutosh",
    price : 999,

    welcomeMesaage : function(){
        console.log(`${this.username}, welcome to my website`);
        console.log(this);
        
    }
}

// user.welcomeMesaage()
// user.username = "sam"
// user.welcomeMesaage()

// console.log(this); // there is no context in the global scope

// function chai(){
//     let username = "ashutosh"
//     console.log(this.username);
    
// }

// chai()
const addTwo =(num1, num2)=>{
    return num1 + num2

}

// const addtwo = (num1, num2) => {
//     return num1 + num2

// }

console.log(addtwo(3,4));

// const addTwo = (num1, num2) => num1 +num2

// const addTwo = (num1, num2) => (num1 + num2)
