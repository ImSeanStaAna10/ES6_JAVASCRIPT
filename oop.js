/* OBJECT ORIENTED PROGRAMMING 101
class - blueprint or template for creating object
object - actual thing you build using that blueprint

CLASS - this is our blueprint or template
CONSTRUCTOR -   special method inside a class that is automatically called when you create a new object from that class.
*/


//ES6 APPROACH 
class person {
  //CREATE CONSTRUCTOR
  constructor(fullname, age, gender) {
    //properties
    this.fullname = fullname;
    this.age = age;
    this.gender = gender;
  }
  sayHi() {
    console.log(`hi i am ${this.fullname} and I am ${this.age}`);
  }
}
//instantiate or create object or new instance of object
const person1 = new person("Sean", 21, "male");
person1.sayHi();
console.log(person1.fullname);

const person2 = new person("gwen", 22, "female");
person2.sayHi();
console.log(person2.fullname);


//ES5 APPROACH
function tao(Firstname, myAge, myGender) {
  this.Firstname = Firstname;
  this.myAge = myAge;
  this.myGender = myGender;

  // this.getInfo = () => {
  //   return `${Firstname} ${myAge} ${myGender}`;
  // };
  // Create a Prototype
  tao.prototype.getInfo = function(){
    return `${Firstname}  ${myGender}`;
  };

  tao.prototype.getAge = function(){
     return `${Firstname} ${myAge} ${myGender}`;
  };

}

//instantiate object
const tao1 = new tao("Maloi", 23, "Female");
console.log(tao1.getAge());

