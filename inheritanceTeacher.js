// Child class
import { Person } from "./inheritancePerson.js"; //import

// export function promote(){} // this is named export
 class teacher extends Person {
  constructor(Myname, degree) {
    super(Myname);
    this.degree = degree;
  }
  teach() {
    return `I am ${this.Myname} and I am ${this.degree}`;
  }
}
export default teacher // export it
