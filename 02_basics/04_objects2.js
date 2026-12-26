// const tinderUser = new Object() constructor method
const tinderUser = {}
// console.log(tinderUser);

tinderUser.id = "123abc"
tinderUser.name = "Rahul"
tinderUser.isLoggedIn = false

// console.log(tinderUser);

const regularUser = {
    email: "someone@gmail.com",
    fullName: { 
        userfullName: {
            firstName: "ashutosh",
            lastName: "gupta",
        }

    }
}
// we can create nested object
console.log(regularUser.fullName);
console.log(regularUser.fullName.userfullName);
console.log(regularUser.fullName.userfullName.firstName);

const obj1 ={1: "a", 2: "b"}
const obj2 = {3: "a", 4: "b"}

// const obj3 = Object.assign({}, obj1, obj2) 
// // merge objects, we write {} because when we merge objects and whatever the new object generated stores in this {} which acts as a target object otherwise it will store in obj1 like in this example


const obj3 = {...obj1, ...obj2} // this is a much better or most used way of merging objects
console.log(obj3);

const users = [
    {
        id: 1,
        email: "hugging@google.com"
    },
    {
        id: 1,
        email: "hugging@google.com"
    },
    {
        id: 1,
        email: "hugging@google.com"
    },
    {
        id: 1,
        email: "hugging@google.com"
    },
    
] // this method used when it receives multiple user data from database and stored in array and each user is a object inside the object

users[1].email; // to make changes in the object stored inside the array

// console.log(tinderUser);
// console.log(Object.keys(tinderUser)); // give all keys of object
// console.log(Object.values(tinderUser)); // give all values of object

// console.log(Object.entries(tinderUser));// turns an object's own enumerable string-keyed properties into an array of [key, value] pairs

// console.log(tinderUser.hasOwnProperty('isLoggedIn')); // check whether a property exists or not in the object


const course = {
    courseName : "Js in hindi",
    price: "999",
    courseInstructor: "hitesh"
}

const {courseInstructor : instructor} = course

// console.log(courseInstructor);
console.log(instructor);

// {
//     "name": "ashutosh",
//     "courseName" : "js in hindi",
//     "price": "free",
// }

