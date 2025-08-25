// fetch = Function used for making HTTP requests to fetch resources.
//         (JSON style data, images, files)
//         Simplifies asynchronous data fetching in JavaScript and
//         used for interacting with APIs to retrieve and send
//         data asynchronously over the web.
//         fetch(url, {options like https methods})



// FIRST APPROACH using promises .then
// fetch("https://pokeapi.co/api/v2/pokemon/pikachu") //promised based
//       .then(response => response.json())
//       .then(data => console.log(data))
//       .catch(error => console.error(error))



// SECOND APPROACH
const fetchData = async ()=>{

  try{

    const pokemonName = document.getElementById("pokemonName").value.toLowerCase();


    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);
    if(!response.ok){
      throw new Error("Could not fetch data");
    }else{
    const data = await response.json(); // get response and convert into json
    console.log(data);
    const pokemonSprite = data.sprites.front_default; // to access the sprite or the image properties of pokemon
    const pokemonImage = document.getElementById("pokemonSprite"); // dom manipulation to reference the pokemonSprite id in html

    pokemonImage.src = pokemonSprite  // we reference the sprite data to the pokemonImage that doms or references the img id in html
    pokemonImage.style.display ="block"; // styled it
    }
  }
  catch(error){
    console.error(error);
  }

   pokemonName.value = "";
}






/* MY APPROACH
const fetchData = async ()=> {

  try{

    const pokemonName = document.getElementById("pokemonName").value.toLowerCase();
    const pokeApiResponse = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);
    if(!pokeApiResponse.ok){
      throw new Error("Could not fetch data");
    }else{
      const data =  await pokeApiResponse.json();
      console.log(data);
      const pokemonSprite = data.sprites.front_default;
      const pokemonImage =  document.getElementById("pokemonSprite");

      pokemonImage.src = pokemonSprite;
      pokemonImage.style.display = "block";
    }
  }
  catch(error){
    console.error(error);
  }
  pokemonName.value = ""; 
}

*/
