function goBack() {
  window.location.href="../Business/homePage.html";
}
function goBackCy() {
  window.location.href="../Business/homePageCy.html";
}
function goBackCS() {
  window.location.href="../CompSci/homePage.html";
}
function goBackCSCy() {
  window.location.href="../CompSci/homePageCy.html";
}
function goBackMaths() {
  window.location.href="../Maths/homePage.html";
}
function goBackMathsCy() {
  window.location.href="../Maths/homePageCy.html";
}
function goBackPhys() {
  window.location.href="../Physics/homePage.html";
}
function goBackPhysCy() {
  window.location.href="../Physics/homePageCy.html";
}
function snowOff() {
  var x = document.getElementById("snowOff");
  var y = document.getElementById("snowOn");
  var z = document.getElementById("snowfall");
  x.style.display = "none";
  y.style.display = "block";
  z.style.display = "none";
}
function snowOn() {
  var x = document.getElementById("snowOff");
  var y = document.getElementById("snowOn");
  var z = document.getElementById("snowfall");
  x.style.display = "block";
  y.style.display = "none";
  z.style.display = "block";
}
