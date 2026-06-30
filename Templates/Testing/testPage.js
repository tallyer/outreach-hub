/* For Big Red Button */
var presses = 0;

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function bigRed() {
  presses ++;
  if (presses === 1) {
    insertContent ("<p><strong>Seriously?</strong></p>","message");
  }
  else if (presses === 2) {
    insertContent ("<p><strong>What is the matter with you?</strong></p>","message");
  }
  else if (presses === 3) {
    insertContent ("<p><strong>You just cannot resist, can you?</strong></p>","message");
  }
  else if (presses === 4) {
    insertContent ("<p><strong>Why?</strong></p>","message");
  }
  else if (presses === 5) {
    insertContent ("<p><strong>I think you may need help...</strong></p>","message");
  }
  else if (presses === 6) {
    insertContent ("<p><strong>Fine!</strong></p>","message");
  }
  else if (presses === 7) {
    document.getElementById("bigRedButton").style.display = "none";
    insertContent ("<p><strong>Now what are you going to do?</strong></p>","message");
    sleep(3000).then(() => {insertContent("<p><strong>Mwahaahaha!</strong></p>", "message")});
    sleep(5000).then(() => {insertContent("<p><strong>Mwahaahaha!</strong></p>\n\ <p class='whisper'>Psst!</p>", "message")});
    sleep(7000).then(() => {insertContent("<p><strong>Huh?</strong></p>" , "message")});
    sleep(9000).then(() => {insertContent("<p><strong>Huh?</strong></p>\n\ <p class='whisper'>Mumble mumble mumble</p>" , "message")});
    sleep(11000).then(() => {insertContent("<p><strong>WHAT? I have to put it back?!?</strong></p>" , "message")});
    sleep(13000).then(() => {insertContent("<p><strong>Ok, ok, ok...</strong></p>" , "message")});
    sleep(15000).then(() => {insertContent("<p><strong>Are you happy now?</strong></p>", "message"); document.getElementById("bigRedButton").style.display = "block";});
    sleep(17000).then(() => {insertContent("<p><strong>Are you happy now?</strong></p>\n\ <p class='whisper'>Mumble mumble mumble</p>" , "message")});
    sleep(19000).then(() => {insertContent("<p><strong>Never satisfied... You want me to make it work again too?</strong></p>" , "message")});
    sleep(21000).then(() => {insertContent("<p><strong><em>SIGH</em></strong></p>" , "message")});
    sleep(23000).then(() => {insertContent("<p><strong>Do NOT Press</strong></p>" , "message")});
    sleep(23000).then(() => {presses = 0;});
  }
}

/* For idleGameBuilding page */

function reveal(what, where ) 
{
  document.getElementById(where).innerHTML = document.getElementById(what).innerHTML;
}

/* For snowfall testing */

/*const snowContainer = document.getElementById("snow-container");
const snowContent = ['&#10052', '&#10053', '&#10054']

const random = (num) => {
  return Math.floor(Math.random() * num);
}

const getRandomStyles = () => {
  const top = random(100);
  const left = random(100);
  const dur = random(10) + 10;
  const size = random(25) + 25;
  return `
    top: -${top}%;
    left: ${left}%;
    font-size: ${size}px;
    animation-duration: ${dur}s;
  `;
}

const createSnow = (num) => {
  for (var i = num; i > 0; i--) {
    var snow = document.createElement("div");
    snow.className = "snow";
    snow.style.cssText = getRandomStyles();
    snow.innerHTML = snowContent[random(3)]
    snowContainer.append(snow);
  }
}

const removeSnow = () => {
  snowContainer.style.opacity = "0";
  setTimeout(() => {
    snowContainer.remove()
  }, 500)
}

window.addEventListener("load", () => {
  createSnow(30)
  setTimeout(removeSnow, (1000 * 60))
});*/

