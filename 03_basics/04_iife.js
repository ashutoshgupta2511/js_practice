// Immediately Invoked function Expression (IIFE) - it is a function that runs as soon it is defined
/**We use an IIFE mainly to run code once right away and keep its variables private so they don't
 *  clash with the rest of your program. */

(function chai(){
    console.log(`Db connected`);
    
})();

// ( () => {
//     console.log(`db connected two`);
    
// }) ()

( (name) => {
    console.log(`${name}`);
    
}) ('ashutosh')