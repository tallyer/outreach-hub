function goARC(){
	window.location.href="https://aberrobotics.club"
}
function frontImg(){
	var front = document.getElementById("frontImg");
  var top = document.getElementById("topImg");
  var side = document.getElementById("sideImg");
  front.style.display = "block";
  top.style.display = "none";
  side.style.display = "none";
}
function topImg(){
	var front = document.getElementById("frontImg");
  var top = document.getElementById("topImg");
  var side = document.getElementById("sideImg");
  front.style.display = "none";
  top.style.display = "block";
  side.style.display = "none";
}
function sideImg(){
	var front = document.getElementById("frontImg");
  var top = document.getElementById("topImg");
  var side = document.getElementById("sideImg");
  front.style.display = "none";
  top.style.display = "none";
  side.style.display = "block";
}
