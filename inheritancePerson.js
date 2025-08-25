// this is the parent class
//person.js file this is the parent class
export class Person { // export it
  constructor(Myname){
    this.Myname = Myname;
  }
  showInfo(){
    return `I am ${this.Myname}`
  }
}


