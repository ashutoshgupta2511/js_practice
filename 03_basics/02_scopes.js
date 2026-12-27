//var c = 30

// let a = 20

// if(true){
//     let a =50
//     const b =90
//     console.log("inner: ",a);
    
// }

// console.log(a);



function one(){
   const username = "ashutosh"

   function two(){
    const website = "youtube"
    console.log(username);
    
   }
   two()
}

one()

if (true){
    const username = "ashutosh"
    if (username === "ashutosh"){
        const website = " manipal"
        console.log(username + website);
        
    }
    // console.log(website); // outside of the scope(if) unable to access the variable
    
}
// console.log(username); // outside of the scope (if(true)) unable to access the variable

addOne(5)

function addOne(num){
    return num + 1
}

addTwo(9)

const addTwo = function(num){ // when we declare a function and assign it to a variable you cannot called the function before the declaration, it will throw a error 
    return num + 2 
}