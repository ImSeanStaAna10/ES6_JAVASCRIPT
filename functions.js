
/* 
FUNCTIONS
-A function is a block of code that does something 
like a mini program you can use again and again.
You define it once, and call it whenever you want.
*/
function greet(boyName, age) {
  console.log(`hello ${boyName} I am ${age}`);
}
greet("sean", 21); // passed an argument(actual value we pass) to the functions parameter
greet("Kyle", 19);

//function that add 2 numbers
function addNum(num1, num2) {
  return num1 + num2;
}
console.log(addNum(1, 1));

// This is arrow function ES6
const run = (hisName) => {
  return `${hisName} is running!!!`;
};
console.log(run("sean"));

// a default function ES5
function run1(hisName) {
  return `${hisName} is running`;
}

console.log(run1("Chandrick"));

// arrow function example
const run3 = (hisName) => {
  return `${hisName} is running`;
};
console.log(run3("Sta Ana"));

// ARROW FUNCTION example
const multiplyNum = (a, b) => {
  return a * b;
};
console.log(multiplyNum(2, 3));

// SHORTCUT one liner, if only one paramater you can remove the parenthesis
const divideNum = (a, b) => a / b;
console.log(divideNum(10, 2));

//example
const fun = (y) => 100 - y;
console.log(fun(50));


// callback function es6
// A function that you give to another function to run later, after something is finished.
// It’s like giving instructions for what to do next.
// That "next thing" is your callback function.
// setTimeout(callback , delay); 
// clearTimeout(timeoutId) - it cancel a timeout before it trigger

const bakeCookies = () => {
  console.log("baking cookies"); // first to do params(whendone)or call back it will run the callback
  setTimeout(() => {
    console.log("Cookies are ready"); //this is the callback
  }, 3000);//this is the delay
};

const eatCookies = setTimeout(() => {
  console.log("Yummy! Done eating the cookies 😋");
  }, 10000);
// function eatCookies() {
//   console.log("Yummy! Eating the cookies 😋");
// }
bakeCookies(eatCookies); //calling function


// setTimeout Function Es6
const timeOut = setTimeout(() => {
  console.log("HELLO WORLD");
}, 1000);
console.log(timeOut);
clearTimeout(timeOut); //it cancels the timeout for HELLO WORLD


// CLOSURE AS FUNCTION INSIDE A FUNCTION can access a variable even its outside even the first function is finished the funtion inside remembers variable because of closure
// CLOSURE is like encapsulation but not totally
console.log(`This is a closure`)
const outer = () =>{
  let introduce = "I am Sean";
  return () =>{  // this is the closure it will have acess to the variable of outer
    console.log(`Hi ${introduce}`);
  };
};
const sayIntro = outer();
sayIntro();




// example 2
const createCounter = () =>{ 
let count = 0;
let incrementIt = ()=>{ //closure
  count++;
  console.log(`increments by ${count}`);
}
let getCount = () =>{
  return count;
}

return {incrementIt ,getCount}; //return the incrementIt function using object literal it is shorthand es6 and below is the long form
/* 
return {
  incrementIt: incrementIt,
  getCount: getCount
};
*/
}
// with the use of for loop
const counter = createCounter();
for(let i = 0; i < 5; i++){
  counter.incrementIt();
}
console.log(`The current count is ${counter.getCount()}`);





// SCORING GAME WITH USE OF CLOSURES
const createGame =() =>{ //outer function
  let score = 0 
const increaseScore = (points) =>{ //closures
  score = score + points;
  console.log(`+${points}pts`);
}
const decreaseScore = (points) => { //closures
  score = score - points;
  console.log(`-${points}pts`);
}
const getScore = () => { //closure
  return `Total Score is = ${score}`;
}
return {increaseScore , decreaseScore , getScore} //object literals returns the functions 
}
const scoringGame = createGame();
scoringGame.increaseScore(6);
scoringGame.increaseScore(5);
console.log(scoringGame.getScore());
scoringGame.decreaseScore(5);
console.log(scoringGame.getScore());







// console.time() - use to measure the time it takes for a codeblock or section of code to execute 
// Great for Identifying performance or Bottlenecks

// EXAMPLE WITH USE OF FUNCTION
const loadData  = () => {
  console.time("dataLoad"); //start
  for(let x = 0 ; x <1000000; x++){
    //pretend to load some data
  }
  console.timeEnd("dataLoad"); //end
}

const processData = () => {
  console.time("dataProcess");
  for(let x = 0 ; x <100000; x++){
    //pretend to load some data
  }
  console.timeEnd("dataProcess");
}
loadData();
processData();




// ES6 SYNCHRONUS and ASYNCHRONUS
//synchronus -Runs line by line Each line waits for the previous one to finish
console.log("1");
console.log("2");
console.log("3");


//asynchronus - Runs in background, finishes later
const asynchronus = setTimeout(()=>{
  console.log("Task 1");  
},1000);

console.log(asynchronus);
console.log("task2");
console.log("task3");





// PROMISE = An Object that manages asynchronous operations.
//                    Wrap a Promise Object around {asynchronous code}
//                    "I promise to return a value"
//                    PENDING -> RESOLVED or REJECTED
//                   new Promise((resolve, reject) => {asynchronous code})



// DO THESE CHORES IN ORDER

// 1. WALK THE DOG
// 2. CLEAN THE KITCHEN
// 3. TAKE OUT THE TRASH

//  PROMISE CHAIN or METHOD CHAIN much better instead of CALLBACK HELLS
// walkDog().then(value =>{console.log(value); return cleanKitchen()})
//                   .then(value =>{console.log(value); return takeOutTrash()})
//                   .then(value =>{console.log(value); console.log("You finish all the chores")})
//                   .catch((error)=>{
//                     console.error(error);
//                   }) 


//PROMISES
const walkDog = () => { 
  return new Promise((resolve , reject) => { //promise
      setTimeout(()=>{
      const dogwalked = true;
      if(dogwalked){
        resolve("You walked the dog");
      }else{
        reject("You didnt walk the dog");
      }
  },2000);
  })

}

const cleanKitchen = () => {
 return new Promise((resolve ,  reject)=>{ //promise
   setTimeout(()=>{
    const kitchenCleaned = true ;
    if(kitchenCleaned){
      resolve("You cleaned the kitchen");
    }else{
      reject("You didnt clean the kitchen")
    }
  },4000);
 })

}

const takeOutTrash = () => {
  return new Promise((resolve , reject)=>{ //promise
    setTimeout(()=>{
      const trashTakeOut = true;
      if(trashTakeOut){
        resolve("You already take the trash out");
      }else{
        reject("You didnt take the trash Out");
      }
  }, 6000);
  })
}

const choresDone = () =>{
  return new Promise((resolve , reject)=>{
   setTimeout(()=>{
      const doneChores = true;
      if(doneChores){
        return resolve("CONGRATS!! you done all the chores")
      }else{
        return reject ("FINISH ALL THE CHORES PLEASE")
      }
    }, 8000);
  });
}

// USING ASYNC AND AWAIT
const chores = async () =>{
try {
  const youwalkDog = await walkDog();
  console.log(youwalkDog);
  
  const youcleanKitchen = await cleanKitchen();
  console.log(youcleanKitchen);

  const youtakeOutTheTrash = await takeOutTrash();
  console.log(youtakeOutTheTrash);

  const youDoneChores = await choresDone();
  console.log(youDoneChores);

} catch (error) {
  console.error(error);
  
}
}
chores();



