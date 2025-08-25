
// JSON - JAVASCRIPT OBJECT NOTATION


// THIS IS JSON OBJECT
const student1 = {

  Fullname : "Sean Chandrick Sta Ana",
  age : 21,
  gender : "male", 
  section : "3C",

}

//JSON.stringify returns a string format 
const stud1Info = JSON.stringify(student1);
console.log(stud1Info);

//JSON.parse return a object format
const stud2Info = JSON.parse(stud1Info);
console.log(stud2Info)
