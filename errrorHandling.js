// Error = An Object that is created to represent a problem that occurs
//              Occur often with user input or establishing a connection

// try { } = Encloses code that might potentially cause an error
// catch { } = Catch and handle any thrown Errors from try { }
// finally { } = (optional) Always executes. Used mostly for clean up
//                    ex. close files, close connections, release resources

try{
//NETWORK ERRORS
//PROMISE REJECTION
//SECURITY ERRORS
  console.log("Hello World");
}
catch(error){
  console.error("Error");

}
finally{ 
  //CLOSE FILES
  //CLOSE CONNECTIONS
  //RELEASE RESOURCE
  console.log("This always execute!!");
}
console.log("you reach the end");

// EXAMPLE 2
try{
  const divedent = Number(window.prompt("Enter a divedent"));
  const divisor  = Number(window.prompt("Enter Divisor"));

  const total =  divedent / divisor;
  console.log(total)
  
  if(divisor == 0 ){
    throw new Error("Cannot divide to 0");
  }

  if(isNaN(divedent) || isNaN(divisor)){
    throw new Error("Values must be a number");
  }
}
catch(error){
  console.error("Error")
}
finally{
  console.log("This always run");
}

console.log("you reach the end");

