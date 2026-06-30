//Based on Memory game created by Created by <a href="https://remybeumier.be">Rémy Beumier</a>
//https://beumsk.github.io/Projects/memory/


var cardback = '../Icons/Card-Backing.jpg';

//Sets of unique images, min 10 per set.
var library = {
  computing: [
    '../Icons/Tinkercad-Robot-Icon.jpg',
    '../Icons/Genome-Game-Icon.jpg',
    '../Icons/Robot-Quiz-Icon.jpg',
    '../Icons/BeachLab-2020-Icon.jpg',
    '../Icons/Scratch-Space-Game-Icon.jpg',
    '../Icons/Robot-Crafts-Icon.jpg',
    '../Icons/Intro-Tinkercad-Icon.jpg',
    '../Icons/Tinkercad-Rocket-Icon.jpg',
    '../Icons/Marble-Computing-Icon.jpg',
    '../Icons/Transposition-Cipher-Icon.jpg',
    '../Icons/Scratch-Paddle-Ball-Icon.jpg',
    '../Icons/EV3-Remote-Challenges-Icon.jpg',
    '../Icons/3D-Printer-Icon.jpg',
    '../Icons/Encryption-Decryption-Icon.jpg',
    '../Icons/Female-Role-Models-Icon.jpg',
    '../Icons/Blender-Guide-Icon.jpg',
    '../Icons/Genome-Icon.jpg',
    '../Icons/AI-Icon.jpg',
    '../Icons/3D-Print-Webinar-Icon.jpg',
    '../Icons/Starter-Kits-Icon.jpg',
    '../../ImageLibrary/Tiles/CompSci/WorkshopIcons/Bioinformatics-Webinar-Icon.png'
  ],
  business: [
    '../Business/Icons/4Ps-Place-Icon.jpg',
    '../Business/Icons/4Ps-Price-Icon.jpg',
    '../Business/Icons/4Ps-Product-Icon.jpg',
    '../Business/Icons/4Ps-Promo-Icon.jpg',
    '../Business/Icons/Branding-Icon.jpg',
    '../Business/Icons/Entrepreneur-Webinar-Icon.jpg',
    '../Business/Icons/Entrepreneurs-Icon.jpg',
    '../Business/Icons/Financial-Objectives-Icon.jpg',
    '../Business/Icons/Glossary-Icon.jpg',
    '../Business/Icons/NPI-Overview-Icon.jpg',
    '../Business/Icons/NPI-Process-Icon.jpg',
    '../Business/Icons/Organisational-Structures-Icon.jpg',
    '../Business/Icons/Outsourcing-Icon.jpg',
    '../Business/Icons/Porters-5-Forces-Icon.jpg',
    '../Business/Icons/Seg-Tar-Pos-Icon.jpg',
    '../Business/Icons/Sources-Finance-Icon.jpg',
    '../Business/Icons/Strategic-Planning-Icon.jpg',
    '../Business/Icons/Tannenbaum-Schmidt-Icon.jpg'
  ],
  physics: [
    '../Physics/Icons/Carbon-Constructs-Icon.jpg',
    '../Physics/Icons/Coal-vs-Diamond-Icon.jpg',
    '../Physics/Icons/Colour-Workshop-Icon.jpg',
    '../Physics/Icons/Crow-Feathers-Icon.jpg',
    '../Physics/Icons/Discovery-The-Sun-Icon.jpg',
    '../Physics/Icons/Exomars-Icon.jpg',
    '../Physics/Icons/Gravity-Icon.jpg',
    '../Physics/Icons/Heating-Cooling-Icon.jpg',
    '../Physics/Icons/Hosepipe-Rocket-Icon.jpg',
    '../Physics/Icons/Magnetism-Icon.jpg',
    '../Physics/Icons/Pendulum-Icon.jpg',
    '../Physics/Icons/Photonics-Icon.jpg',
    '../Physics/Icons/Planetary-Fact-Files-Icon.jpg',
    '../Physics/Icons/Solar-Cells-Icon.jpg',
    '../Physics/Icons/Solar-System-Icon.jpg',
    '../Physics/Icons/Sound-Waves-Icon.jpg',
    '../Physics/Icons/TES-Colour-Workshop-Icon.jpg',
    '../Physics/Icons/Water-Density-Icon.jpg',
    '../Physics/Icons/Women-in-STEM-Icon.jpg'
  ],
  maths: [
    '../Maths/Icons/Bubbles-Icon.jpg',
    '../Maths/Icons/Dice-Duelling-Icon.jpg',
    '../Maths/Icons/Dragon-Racing-Icon.jpg',
    '../Maths/Icons/Edible-Maths-Icon.jpg',
    '../Maths/Icons/Investigating-Dice-Combinations-Icon.jpg',
    '../Maths/Icons/Maths-at-Home-Icon.jpg',
    '../Maths/Icons/Mobius-Strips-Icon.jpg',
    '../Maths/Icons/Playground-Icon.jpg',
    '../Maths/Icons/What-is-a-Fractal-Icon.jpg',
    '../Maths/Icons/Women-in-STEM-Icon.jpg',
    '../Maths/Icons/Puzzle-Pack-1-Icon.jpg'
  ],
  easter: [
    '../Seasonal/Easter/Icons/Easter-Eggs-Icon.jpg',
    '../Seasonal/Easter/Icons/EasterGameTile1.jpg',
    '../Seasonal/Easter/Icons/EasterGameTile2.jpg',
    '../Seasonal/Easter/Icons/EasterGameTile3.jpg',
    '../Seasonal/Easter/Icons/EasterGameTile4.jpg',
    '../ImageLibrary/Seasonal/Easter/GameTiles/EasterGameTile5.jpg',
    '../ImageLibrary/Seasonal/Easter/GameTiles/EasterGameTile6.jpg',
    '../Seasonal/Easter/Icons/EasterGameTile7.jpg',
    '../Seasonal/Easter/Icons/EasterGameTile8.jpg',
    '../Seasonal/Easter/Icons/EasterGameTile9.jpg',
    '../ImageLibrary/Seasonal/Easter/GameTiles/EasterGameTile10.jpg',
    '../Seasonal/Easter/Icons/EasterGameTile11.jpg',
    '../ImageLibrary/Seasonal/Easter/GameTiles/EasterGameTile12.jpg',
    '../Seasonal/Easter/Icons/EasterGameTile13.jpg',
    '../Seasonal/Easter/Icons/EasterGameTile14.jpg',
    '../ImageLibrary/Seasonal/Easter/GameTiles/EasterGameTile15.jpg',
    '../Seasonal/Easter/Icons/EasterGameTile16.jpg',
    '../Seasonal/Easter/Icons/EasterGameTile17.jpg',
    '../Seasonal/Easter/Icons/Egg-Armour-Icon.jpg',
    '../Seasonal/Easter/Icons/Egg-Drop-Icon.jpg',
    '../Seasonal/Easter/Icons/Egg-Packing-Problem-Icon.jpg'
  ]
}

var images = [],
    tempElt1 = "",
    tempElt2 = "",
    click = -1,
    win = 0,
    score = 0,
    time = 0;

var preElt = document.querySelector("#startGame"),
    themesElt = document.querySelector("#themes"),
    boxElts = document.getElementsByClassName("box"),
    mainElt = document.querySelector(".main"),
    timeElt = document.querySelector("#time"),
    scoreElt = document.querySelector("#score"),
    postElt = document.querySelector("#post"),
    finalElt = document.querySelector("#final"),
    againElt = document.querySelector("#again");


//---------------------------------------------------------

// initiate the game with chosen theme
function deckSelect(topic) {
  activateTheme(topic);
  reveal('startGame');
}



// @description shuffles cards
// @param {array}
// @returns shuffledarray
// from https://github.com/sandraisrael/Memory-Game-fend
function shuffle(array) {
    var currentIndex = array.length, temporaryValue, randomIndex;

    while (currentIndex !== 0) {
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex -= 1;
        temporaryValue = array[currentIndex];
        array[currentIndex] = array[randomIndex];
        array[randomIndex] = temporaryValue;
    }

    return array;
}

function activateTheme(theme) {
  tempElt1 = "";
  tempElt2 = "";
  images=[];
  click = -1;
  win = 0;
  score = 0;
  time = 0;

  for (let i=0; i<20; i++) {
    boxElts[i].classList.add("play");
    //boxElts[i].firstChild.classList.add("hidden");
  }
  // insert theme in images array
  switch (theme) {
    case "computing":
      for (let i=0; i<library.computing.length; i++) {images.push(library.computing[i]);}
      break;
    case "business":
      for (let i=0; i<library.business.length; i++) {images.push(library.business[i]);}
      break;
    case "maths":
      for (let i=0; i<library.maths.length; i++) {images.push(library.maths[i]);}
      break;
    case "physics":
      for (let i=0; i<library.physics.length; i++) {images.push(library.physics[i]);}
      break;
    case "easter":
      for (let i=0; i<library.easter.length; i++) {images.push(library.easter[i]);}
      break;
  }
  images = shuffle(images);
  if (images.length > 10) {images=images.slice(0,10);} //ensure limited to 10 unique images
  for (let i=0; i<10; i++) {images.push(images[i]);} //double up images to create matching pairs
  images = shuffle(images); //reshuffle new list
  // insert images in memory game
  for (let i=0; i<images.length; i++) {
    boxElts[i].innerHTML = "<img src='" + images[i] + "' alt='image' class='tile hidden'><img src='" + cardback + "' alt='image' class='tile'>";
  }
}


// Handle the play
mainElt.addEventListener("click", gameLogic);
//console.log(mainElt);

function flipCard(parent) {
  let child_nodes = parent.childNodes;
  console.log("Got to line 204");
  for(let i=0; i<child_nodes.length; i++) {
    if(child_nodes[i].classList.contains("hidden")) {
      child_nodes[i].classList.remove("hidden");
    }
    else{
      child_nodes[i].classList.add("hidden");
      
    }
  }
}

var timeStamp=0;

function gameLogic(e) {
  console.log(e.timeStamp);
  if(e.timeStamp - timeStamp < 300){
    return;
  }
  else {
    timeStamp = e.timeStamp;
  }

  // make sure the box is playable
  if (e.target.parentNode.classList.contains("play")) {
    //The card or cardback receives the click, so need to check for parent.

    let parent = e.target.parentNode;
    flipCard(parent);

    // first of two click
    if (click < 1) {
      tempElt1 = parent;

      // timer
      if (click === -1) {
        timer = setInterval(function() {
          time++;
          timeElt.innerHTML = time;
        }, 1000);
      }
      click = 1;

    }

    // second click
    else if (parent !== tempElt1) {
      tempElt2 = parent;

      // different images
      if (tempElt1.firstChild.src !== tempElt2.firstChild.src) {
        mainElt.removeEventListener("click", gameLogic);
        setTimeout( function() {
          flipCard(tempElt1);
          flipCard(tempElt2);
          mainElt.addEventListener("click", gameLogic);
        }, 400);
        if (score > 0){
          score -= 2;
        }
        scoreElt.innerHTML = score;
      }

      // same images
      else {
        score += 10;
        win += 2;
        tempElt1.firstChild.classList.add("outlined");
        tempElt2.firstChild.classList.add("outlined");
        tempElt1.classList.remove("play");
        tempElt2.classList.remove("play");
        scoreElt.innerHTML = score;

        // game won
        if (win === 20) {
          clearTimeout(timer);
          finalElt.innerHTML = score + " pwynt mewn/points in " + time + " eiliad/seconds";
          postElt.classList.remove("hidden");
        }
      }
      click = 0;
    }


  }
}

againElt.addEventListener("click", resetGame);

function resetGame() {
  // reset game
  tempElt1 = "";
  tempElt2 = "";
  images=[];
  click = -1;
  win = 0;
  score = 0;
  time = 0;
  postElt.classList.add("hidden");
  preElt.classList.remove("hidden");

  //Easter easter egg
  let themes = themesElt.childNodes;
  //console.log(themes);
  for(let i=0; i<themes.length; i++) {
    if(themes[i].nodeType !== Node.TEXT_NODE){
//      console.log(themes[i]);

      if(themes[i].classList.contains("hidden")) {
        themes[i].classList.remove("hidden");
      }
    }
  }

  for (let i=0; i<20; i++) {
    boxElts[i].classList.add("play");
    boxElts[i].firstChild.classList.add("hidden");
  }
  timeElt.textContent = time;
  scoreElt.textContent = score;
}

// handle focus of the page
// function checkPageFocus() {
//   if (document.hasFocus()) {
//     preElt.classList.remove("hidden");
//   }
//   else {
//     preElt.classList.add("hidden");
//   }
// }
// var checkPageInterval = setInterval(checkPageFocus, 300);
