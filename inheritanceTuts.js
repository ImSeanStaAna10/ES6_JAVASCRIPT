// INHERITANCE OOP101

//CONSTRUCTOR FUNCTION ES5
function tao(Firstname, myAge, myGender) {
  this.Firstname = Firstname;
  this.myAge = myAge;
  this.myGender = myGender;

  // Create a Prototype of method
  tao.prototype.getInfo = function(){
    return `${Firstname}  ${myGender}`;
  };
  tao.prototype.getAge = function(){
     return `${Firstname} ${myAge} ${myGender}`;
  };

}

// inheritance
function Students(firstName , myAge, myGender, YearEnrolled){
  tao.call(this, firstName, myAge, myGender); 
  this.YearEnrolledv = YearEnrolled;
}

// to inherit the prototype from tao
Students.prototype = Object.create(tao.prototype);

// Create new Prototype
Students.prototype.enRoll = function(YearEnrolled){
  this.year = YearEnrolled;
  this.enrolled = true; 
} 

const student = new Students("Juan Dela cruz" , 21 , "male",2022);
console.log(Students);
student.enRoll("2025");
console.log(student.getAge());



// ES6 INHERITANCE

class transportation {
  // constructor created
  constructor(Brand , Color, type){
    this.Brand = Brand;
    this.Color = Color;
    this.type = type;
  }

  // method created
  vehicleInfo(){
      return `My Vehicle is ${this.Brand} and its color is ${this.Color} and it is a ${this.type}`;
  }

}
// instantiate
const vehicle = new transportation("Toyota" , "Black", "Car");
console.log(vehicle.vehicleInfo());


// Child Class
class car extends transportation {  
  
  constructor(Brand , Color, type, yearModel){
  super(Brand , Color, type); // get the attributes in parent class
  this.yearModel = yearModel;
  }
  myCar() {
    return `${this.vehicleInfo()} and its model is ${this.yearModel}`
  }

}

// instantiate 
const vehicle2 = new car("Toyota" , "Black", "Car", 2022);
console.log(vehicle2.myCar());

// Destructor or Deconstructor - ginagawa if may huhugutin na method or properties sa isang library
const {Brand , Color , type , yearModel} = vehicle2;
console.log(Brand);

// object desctructuring

const person = {
  Itsname : "Sean",
  age  : 21,
  gender: "male"
}

// destructure
const {Itsname , age , gender} = person

console.log(Itsname);

// use modules or seperate files for cleaner code
// teacher.js file child class
import{Person} from './person'; //import
export class teacher extends Person {
  constructor(name , degree){
    super(name);
    this.degree = degree;
  }

  teach(){
    console.log(teach);
  }
}


//person.js file this is the parent class
class Person {
  constructor(Myname){
    this.Myname = Myname;
  }

  showInfo(){
    return `I am ${Myname}`
  }
}
