/*var dirt = 0;
var stone = 0;
var stick = 0;
var flint = 0;
var grass = 0;*/

var forageDictionary = {
    "dirt": 0,
    "stone": 0,
    "stick": 0,
    "flint": 0,
    "grass": 0
};

function forage() 
{
    var forageArray = Object.keys(forageDictionary);
    //var forageArray = ["dirt", "stone", "stick", "flint", "grass"];
    const randomForage = Math.floor(Math.random() * forageArray.length);
    var collected = forageArray[randomForage];
    console.log("collected " +  collected);
    forageDictionary[collected]++;
    /*if (collected === "dirt"){dirt++;}
    else if (collected === "stone"){stone++;}
    else if (collected === "stick"){stick++;}
    else if (collected === "flint"){flint++;}
    else if (collected === "grass"){grass++;}*/
    console.log("inventory contents: dirt: " + forageDictionary["dirt"] + " stone: " + forageDictionary["stone"] +" stick: " + forageDictionary["stick"] + " flint: " + forageDictionary["flint"] + " grass: " + forageDictionary["grass"]);
    document.getElementById("inventory").innerHTML = "<p>Dirt: " + forageDictionary["dirt"] + "</p><p>Stone: " + forageDictionary["stone"] +"</p><p>Stick: " + forageDictionary["stick"] + "</p><p>Flint: " + forageDictionary["flint"] + "</p><p>Grass: " + forageDictionary["grass"] + "</p>";    
}

     
