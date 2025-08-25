// CONDITIONAL STATEMENTS if,else,elif

/* 
  LOGICAL OPERATORS

  && - AND
  || - OR
  '!' - NEGATION OR NOT

  COMPARISON OPERATOR

  == 
  === 
  '!='
  '!=='
  > / >=
  < / >=


*/
let hisAge = 22;

if (hisAge === 18 || hisAge >= 20) {
  console.log(`its equals to ${hisAge} n/ and adult `);
}else if (hisAge >= 15) {
  console.log("Teenager");  
} else {
  console.log("kid")
}



// SWITCH STATEMENT


function menu1() {
  console.log("This is menu 1");
}

function menu2() {
  console.log("This is menu 2");
}

function menu3() {
  console.log("This is menu 3");
}



let valid = false; // to control the loop

do {
  console.log("Menus");
  console.log("1. Menu 1");
  console.log("2. Menu 2");
  console.log("3. Menu 3");

  let menu = Number(prompt("Please enter a number from 1 to 3"));

  switch (menu) {
    case 1:
      menu1();
      valid = true; // valid choice, stop looping
      break;
    case 2:
      menu2();
      valid = true;
      break;
    case 3:
      menu3();
      valid = true;
      break;
    default:
      console.log("Please enter a valid menu number (1, 2, or 3)");
      // valid remains false, so loop continues
  }



} while (!valid);