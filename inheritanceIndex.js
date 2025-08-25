import  teacher  from "./inheritanceTeacher.js"; // this is default export main thing
// import {teacher} from "./inheritance.js"; this is named export extra thing

const Imteacher1 = new teacher("Sean Sta Ana", "Computer Science"); //instantiation
const Imteacher2 = new teacher("Karl Iligan", "Tourism Management"); //instantiation

console.log(`I am sir ${Imteacher1.Myname} and I am ${Imteacher1.degree} teacher`);
console.log(`I am sir ${Imteacher2.Myname} and I am ${Imteacher2.degree} teacher`);

