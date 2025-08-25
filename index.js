//my first javascript code
console.log("Hello World");

/* VARIABLES

 cannot be a reserved keyword like if , else and etc
 Should be meaningful
 Cannot start with a number (1name)
 cannot contain a space or hypen
 Case sensitive

 */

// let - block scoped cant be redeclared but cant reassign value
// var - function scoped can be redeclared and reassigned
// const - constant unchangable

// let
let Firstname = "Sean";
Firstname = "Chandrick";
let Lastname = "Sta Ana";
console.log(`I am ${Firstname} ${Lastname}`);

// Constance
const idNumber = 2200219;
// idNumber = 2200210;
console.log(idNumber);

/* 
PRIMITIVES | VALUE TYPES
- They hold or Store actual values
copied by value → changes don’t affect original

String
Number
Boolean
Undefined
null

*/

let yourName = "Sean"; // String literal
let age = 21; // Number literal
let isApproved = true; // Boolean literal
let firstName = undefined; // if not initialized yet or default value
let lastname = null; // Empty on purpose set manualy by me just to clear the value of the variable

/* 
REFERENCE TYPES

Object - like realife object has attributes
Array
Function

*/

const person = {
  //object literal

  // key-value pairs
  stud1: "Sean Chandrick Sta Ana",
  age: 21,
};

// person.stud1 = "alvin"; (this is just reassignment)

console.log(person.stud1); // dot notation


// FOR LOOP
for (let i = 0; i < 5; i++) {
  console.log(`This is for-loop ${i}`);
}

// While loop
let x = 5;
while (x > 0) {
  console.log(`this is while-loop ${x}`);
  x--;
}

// Do-While Loop
let y = 0;

do {
  console.log(`this is do-while loop ${y}`);
  y++;
} while (y < 5);

// FOR-OF good for array and strings

let vehicle = ["MotorCycle", "Bike", "car", "bus"];

for (let transportation of vehicle) {
  console.log(transportation);
}

// FOR-IN good for objects

let boy1 = {
  boyName: "Sean",
  age: 21,
  gender: "male",
};

for (let key in boy1) {
  console.log(boy1.age);
}

/* 
loop control Statements

break	- Stops the loop completely
continue - Skips to the next loop iteration
*/

for (let i = 0; i < 5; i++) {
  if (i === 3) continue;
  console.log(i); // skips 3
}







