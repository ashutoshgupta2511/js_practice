// Dates

let myDate = new Date() // declaration of date 
// console.log(myDate);
// console.log(myDate.toString()); // "Sat Dec 26 2026 01:29:00 GMT+0530 (India Standard Time)"
// console.log(myDate.toDateString()); // "Sat Dec 26 2026"
// console.log(myDate.toLocaleString()); // converts into human readable string format // "26/12/2026, 1:29:00 am"

// console.log(typeof myDate); // date is a object

// let myCreatedDate = new Date(2026, 11, 19)
// let myCreatedDate = new Date(2026, 11, 19, 2, 38)
let myCreatedDate = new Date("12-19-2026")

// console.log(myCreatedDate.toLocaleString());

let myTImeStamp = Date.now()
// console.log(myTImeStamp);
// console.log(myCreatedDate.getTime());

// console.log(Date.now()/1000); // to convert into seconds
// console.log(Math.floor(Date.now()/1000));

let newdate = new Date()
console.log(newdate);
// console.log(newdate.getMonth() + 1);
// console.log(newdate.getDay());


let testDate= newdate.toLocaleString('default', {
    weekday: "long",
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    month: "2-digit",
    year: "2-digit",
    day: "numeric"
}) // basically defines the date and time according to you in which format it would be preferable 

console.log(testDate);
