const fullName = "  Ashutosh Gupta  ";
const itemPrice = "1499.5";   // string
const discountPercent = 15;   // 15% off

const min= 100
const max = 999
let randomNumber = Math.floor(Math.random()* (max-min + 1) + min)
let firstName = fullName.trim().split(" ")
let firstName1 = firstName[0].toLowerCase()
const finalPrice = (Number(itemPrice) * (1 - discountPercent/100)).toFixed(2)
console.log(`${firstName1}_${randomNumber} ₹ ${finalPrice}`);
