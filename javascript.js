
//OBJECT  key-value pairs
const person =  {

  name : "sean",
  age : 21,
  hobbies : [
    "dancing", 
    "singing", 
    "basketball"],

    favFood : {
    foodName: "jolibbe",
    drinkName: "CocaCola" 

  }
}
console.log(person.hobbies[2])


// Object literals
// array of objects

const Contacts = [
  //index 0
  {
    id: 1,
    fullname: "Juan Dela Cruz",
    contactDetails: 55125540,
    isSaved : "phone"
  },
  //index 1
   {
    id: 2,
    fullname: "Sean Sta Ana",
    contactDetails: 55123234,
    isSaved : "phone"
  },
  //index 2
   {
    id: 3,
    fullname: "Gwen Apuli",
    contactDetails: 551223440,
    isSaved : "sdCard"
  },

]

//loop through full name using FOR LOOP
for(let i = 0; i < Contacts.length; i++){
  console.log(Contacts[i].fullname);
}

// WHILE LOOP
let x = 0;
while(x < Contacts.length){
  console.log(Contacts[x].contactDetails);
  x++;
}

//for in loop
for(let data of Contacts ){
  console.log(data)
}
 
// for each loop
for(let key in Contacts){
  console.log(Contacts[key].fullname)
}

//MAP - it returns new array with new result here it returns only a new array but full names only

const contactFullname = Contacts.map(
  function(contact){
  return contact.fullname 
});
console.log(contactFullname);

//FILTER it returns the value that is filtered

const contactPhone = Contacts.filter(
  function(mycontact){
    return mycontact.isSaved == "phone"
  }
)

console.log(contactPhone);