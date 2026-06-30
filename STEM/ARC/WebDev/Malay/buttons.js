function gotoARC(){
window.confirm("You are leaving this website.")
window.location.href="https://aberrobotics.club/en/";
}
function FrontView(){
var Front = document.getElementById("Image1");
var Side = document.getElementById("Image3");
var Top = document.getElementById("Image2");
Front.style.display = "block";
Side.style.display = "none";
Top.style.display = "none";
}
function SideView(){
var Front = document.getElementById("Image1");
var Side = document.getElementById("Image3");
var Top = document.getElementById("Image2");
Front.style.display = "none";
Side.style.display = "block";
Top.style.display = "none";
}
function TopView(){
var Front = document.getElementById("Image1");
var Side = document.getElementById("Image3");
var Top = document.getElementById("Image2");
Front.style.display = "none";
Side.style.display = "none";
Top.style.display = "block";
}
function hideShow(){
var x = document.getElementById("collapsibleText");
if (x.style.display === "block"){
x.style.display ="none";
}
else{
x.style.display = "block";
}
}
function date(){
const d = new Date();
document.getElementById("demo").innerHTML = d;
}
function setCookie(cname,cvalue,exdays) {
  const d = new Date();
  d.setTime(d.getTime() + (exdays*24*60*60*1000));
  let expires = "expires=" + d.toUTCString();
  document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
}

function getCookie(cname) {
  let name = cname + "=";
  let decodedCookie = decodeURIComponent(document.cookie);
  let ca = decodedCookie.split(';');
  for(let i = 0; i < ca.length; i++) {
    let c = ca[i];
    while (c.charAt(0) == ' ') {
      c = c.substring(1);
    }
    if (c.indexOf(name) == 0) {
      return c.substring(name.length, c.length);
    }
  }
  return "";
}

function checkCookie() {
  let user = getCookie("username");
  if (user != "") {
    alert("Welcome again " + user);
  } else {
     user = prompt("Please enter your name:","");
     if (user != "" && user != null) {
       setCookie("username", user, 30);
     }
  }
}
