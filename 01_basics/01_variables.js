const accountId = "14453"
let accountEmail = "ashutosh@google.com"
var accountPassword = "12345"
accountCity = "Jaipur"
let accountState;

// accountId = 2 // not allowed

console.log(accountId);

console.table([accountPassword, accountId, accountCity, accountEmail, accountState]);

/* prefer not to use var 
because issue in block scope and functional scope */