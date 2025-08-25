// Async/Await = Async = makes a function return a promise
//               Await = makes an async function wait for a promise

// Allows you write asynchronous code in a synchronous manner
// Async doesn't have resolve or reject set up as parameters
// Everything after Await is placed in an event queue


const walkDog = () => {

  return new Promise((resolve , reject) => { //promise
      setTimeout(()=>{
      const dogwalked = true;
      if(dogwalked){
        resolve("You walked the dog");
      }else{
        reject("You didnt walk the dog");
      }
  },1500);
  })

}

const cleanKitchen = () => {

 return new Promise((resolve ,  reject)=>{ //promise
   setTimeout(()=>{
    const kitchenCleaned = false ;
    if(kitchenCleaned){
      resolve("You cleaned the kitchen");
    }else{
      reject("You didnt clean the kitchen")
    }
  },2500);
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
  }, 500);
  })
}

// PROMISE CHAIN or METHOD CHAIN much better instead of CALLBACK HELLS
// but u can use async and await much cleaner and better than method chaining
/* 
walkDog().then(value =>{console.log(value); return cleanKitchen()})
                  .then(value =>{console.log(value); return takeOutTrash()})
                  .then(value =>{console.log(value); console.log("You finish all the chores")})
                  .catch((error)=>{
                    console.error(error);
                  }) 

*/


const doChores = async () =>{ // ASYNC it returns a promise
  
  try{

  const walkTheDog = await walkDog(); // wait for a promise
  console.log(walkTheDog);

  const cleanTheKitchen = await cleanKitchen();
  console.log(cleanTheKitchen);
  
  const takeOutTheTrash = await takeOutTrash();
  console.log(takeOutTheTrash);

  console.log(`you finish all the chores`);

  }
  catch(error){
    console.error(error)

  }
  
  
}

doChores();