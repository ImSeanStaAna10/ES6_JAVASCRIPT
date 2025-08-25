/* 
ARRAYS - An array is a special variable 
that can hold multiple values in one place.

array is a data structure that represent a list of items
*/

let selectedColors = ["red", "blue"]; // array literal
// selectedColors[0] = "white" (reassignment)
console.log(selectedColors.length);


// array.map() es6
/* 
.map() always returns a new array
It does not change the original one
You need to return something inside .map() — that return value is what goes into the new array
 */

const colors = ["red" , "green" , "blue"];
const color = colors.map((colors) => { // we returning new array but in a li we use .map() funtion
 return '<li>' + colors + '</li'
});

console.log(color);



// REST(...)  - gathers values into a array
// Spread (...) spreads values out of an array or object.
// EXAMPLE USING REST AND SPREAD

const arrayFruits = ["Apple" , "Orange",]; //array

const addedFruits = [...arrayFruits, "Mango","Banana"]; //SPREAD
console.log(addedFruits);


const phoneBrands = ["Samsung" , "Oppo", "Techno", "Vivo", "infinix"]; // REST
const [firstBrand, ...locabrands] = phoneBrands;

console.log(firstBrand);
console.log(locabrands);