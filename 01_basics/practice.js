// const fullName = "  Ashutosh Gupta  ";
// const itemPrice = "1499.5";   // string
// const discountPercent = 15;   // 15% off

// const min= 100
// const max = 999
// let randomNumber = Math.floor(Math.random()* (max-min + 1) + min)
// let firstName = fullName.trim().split(" ")
// let firstName1 = firstName[0].toLowerCase()
// const finalPrice = (Number(itemPrice) * (1 - discountPercent/100)).toFixed(2)
// console.log(`${firstName1}_${randomNumber} ₹ ${finalPrice}`);

//***************************object practice**************** */

// user : {name : "ashutosh", skills : ["HTML","CSS","JS"]}
// clone : {name : "ashutosh", skills : ["HTML","CSS","JS"]}

// function updateUserProfile(user, newCity) {
//   const updated = {...user, address : {...user.address, city: newCity}}
//   const { name, role = "student" } = updated;
//   return `${name} (${role}) lives in ${updated.address.city}`;
// }

// const currentUser = {
//   name: "Ashutosh",
//   address: { city: "Jaipur" }
// };

// console.log(updateUserProfile(currentUser, "Bengaluru"));
// console.log(currentUser.address.city);

const apiResponse = {
  id: 101,
  username: "ashutosh_dev",
  profile: {
    firstName: "Ashutosh",
    lastName: "Gupta",
    social: {
      github: "github.com/ashutosh"
    }
  },
  isActive: true
};

const {username, profile : {firstName : name, social :{github = "not linked"}}} = apiResponse
console.log(username);
console.log(github);
console.log(name);

const updatedResponse = {...apiResponse, isActive : false, role: "student"}
console.log(updatedResponse.isActive);

console.log(`${apiResponse.username} ${(apiResponse.profile.firstName)} | Github : ${[apiResponse.profile.social.github]} (https://github.com/ashutosh) | Active: ${updatedResponse.isActive}`);



