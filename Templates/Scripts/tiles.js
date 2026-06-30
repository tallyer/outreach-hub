/*This is the script required on the home pages for the workshop menu sorting system and to determine which main body content shows*/

function workshopMenu() {
  var workshops = document.getElementById("workshopMenu");
  var main = document.getElementById("mainBody");
  var easter = document.getElementById("memoryGame");
  if (workshops.style.display === "block") {
    workshops.style.display = "none";
    main.style.display = "block";
    easter.style.display = "none";
  }
  else {
    workshops.style.display = "block";
    main.style.display = "none";
    easter.style.display = "none";
  }
}
/*function extraContent() {

  var easter = document.getElementById("memoryGame");
  var preElt = document.querySelector("#pre");

  
  easter.style.display = "block";
  preElt.classList.remove("hidden");
}*/

function alevel() {
  var v = document.getElementById("allAgesTiles");
  var w = document.getElementById("primaryTiles");
  var x = document.getElementById("ks3Tiles");
  var y = document.getElementById("gcseTiles");
  var z = document.getElementById("a-levelTiles");

  v.style.display = "none"
  w.style.display = "none"
  x.style.display = "none"
  y.style.display = "none"
  z.style.display = "block"
}
function allDepts() {
  var v = document.getElementById("businessTiles");
  var w = document.getElementById("compSciTiles");
  var x = document.getElementById("disTiles");
  var y = document.getElementById("mathsTiles");
  var z = document.getElementById("physTiles");

  v.style.display = "block"
  w.style.display = "block"
  x.style.display = "block"
  y.style.display = "block"
  z.style.display = "block"
}
function allItems() {
  var v = document.getElementById("allAgesTiles");
  var w = document.getElementById("primaryTiles");
  var x = document.getElementById("ks3Tiles");
  var y = document.getElementById("gcseTiles");
  var z = document.getElementById("a-levelTiles");

  v.style.display = "block"
  w.style.display = "block"
  x.style.display = "block"
  y.style.display = "block"
  z.style.display = "block"
}
function business() {
  var v = document.getElementById("businessTiles");
  var w = document.getElementById("compSciTiles");
  var x = document.getElementById("disTiles");
  var y = document.getElementById("mathsTiles");
  var z = document.getElementById("physTiles");

  v.style.display = "block"
  w.style.display = "none"
  x.style.display = "none"
  y.style.display = "none"
  z.style.display = "none"
}
function compSci() {
  var v = document.getElementById("businessTiles");
  var w = document.getElementById("compSciTiles");
  var x = document.getElementById("disTiles");
  var y = document.getElementById("mathsTiles");
  var z = document.getElementById("physTiles");

  v.style.display = "none"
  w.style.display = "block"
  x.style.display = "none"
  y.style.display = "none"
  z.style.display = "none"
}
function dis() {
  var v = document.getElementById("businessTiles");
  var w = document.getElementById("compSciTiles");
  var x = document.getElementById("disTiles");
  var y = document.getElementById("mathsTiles");
  var z = document.getElementById("physTiles");

  v.style.display = "none"
  w.style.display = "none"
  x.style.display = "block"
  y.style.display = "none"
  z.style.display = "none"
}
function gcse() {
  var v = document.getElementById("allAgesTiles");
  var w = document.getElementById("primaryTiles");
  var x = document.getElementById("ks3Tiles");
  var y = document.getElementById("gcseTiles");
  var z = document.getElementById("a-levelTiles");

  v.style.display = "none"
  w.style.display = "none"
  x.style.display = "none"
  y.style.display = "block"
  z.style.display = "none"
}
function ks3() {
  var v = document.getElementById("allAgesTiles");
  var w = document.getElementById("primaryTiles");
  var x = document.getElementById("ks3Tiles");
  var y = document.getElementById("gcseTiles");
  var z = document.getElementById("a-levelTiles");

  v.style.display = "none"
  w.style.display = "none"
  x.style.display = "block"
  y.style.display = "none"
  z.style.display = "none"
}
function maths() {
  var v = document.getElementById("businessTiles");
  var w = document.getElementById("compSciTiles");
  var x = document.getElementById("disTiles");
  var y = document.getElementById("mathsTiles");
  var z = document.getElementById("physTiles");

  v.style.display = "none"
  w.style.display = "none"
  x.style.display = "none"
  y.style.display = "block"
  z.style.display = "none"
}
function phys() {
  var v = document.getElementById("businessTiles");
  var w = document.getElementById("compSciTiles");
  var x = document.getElementById("disTiles");
  var y = document.getElementById("mathsTiles");
  var z = document.getElementById("physTiles");

  v.style.display = "none"
  w.style.display = "none"
  x.style.display = "none"
  y.style.display = "none"
  z.style.display = "block"
}
function primary() {
  var v = document.getElementById("allAgesTiles");
  var w = document.getElementById("primaryTiles");
  var x = document.getElementById("ks3Tiles");
  var y = document.getElementById("gcseTiles");
  var z = document.getElementById("a-levelTiles");

  v.style.display = "none"
  w.style.display = "block"
  x.style.display = "none"
  y.style.display = "none"
  z.style.display = "none"
}
