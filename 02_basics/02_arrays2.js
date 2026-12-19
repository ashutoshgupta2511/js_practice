const marvel_heros = ["thor", "ironman", "daredevil"]
const dc_heros = ["batman", "superman", "flash"]

// const allHeros = marvel_heros.concat(dc_heros)
// console.log(allHeros); // merge two arrays

const all_new_heros = [...marvel_heros, ...dc_heros] // merge in the better way or industry accepted way to concatenate two arrays
console.log(all_new_heros);

const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]]
const real_another_array = another_array.flat(Infinity) // concatenate all array if present inside another array as shown in this example
console.log(real_another_array);

console.log(Array.from("ashutosh")); // convert the given string into array

console.log(Array.from({name: "ashutosh"})); // imp -  it does not know which to convert into array, the key or the variable

let score1 = 100
let score2 =  200
let score3 = 300

console.log(Array.of(score1, score2, score3)); // merge three different values into array
