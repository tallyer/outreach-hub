/*A condensed version of the content selection script - see educators or inschool menu to see it in use*/

const deptArray = ["Business", "CompSci", "Engineering", "InfoStudies", "Maths", "Physics"];

function showOption(section, arr) {
  for (var i = 0; i < arr.length; i++) {
    document.getElementById(arr[i]).style.display = "block";
    if (arr[i] === section) {
      document.getElementById(arr[i]).style.display = "block";
    }
    else {
      document.getElementById(arr[i]).style.display = "none";
    }
  }
}

/*Content switching for a div*/
function switchContent(first, second) {
  document.getElementById(first).style.display ="none"
  document.getElementById(second).style.display ="block"
}
/*Simple content switch script for a single div to be replaced with the condensed version or collapsibles.js*/
function showOption1() {
  var option1 = document.getElementById("option1");
  var option2 = document.getElementById("option2");
  var option3 = document.getElementById("option3");
  var option4 = document.getElementById("option4");
  var option5 = document.getElementById("option5");

  option1.style.display = "block"
  option2.style.display = "none"
  option3.style.display = "none"
  option4.style.display = "none"
  option5.style.display = "none"
}
function showOption2() {
  var option1 = document.getElementById("option1");
  var option2 = document.getElementById("option2");
  var option3 = document.getElementById("option3");
  var option4 = document.getElementById("option4");
  var option5 = document.getElementById("option5");

  option1.style.display = "none"
  option2.style.display = "block"
  option3.style.display = "none"
  option4.style.display = "none"
  option5.style.display = "none"
}
function showOption3() {
  var option1 = document.getElementById("option1");
  var option2 = document.getElementById("option2");
  var option3 = document.getElementById("option3");
  var option4 = document.getElementById("option4");
  var option5 = document.getElementById("option5");

  option1.style.display = "none"
  option2.style.display = "none"
  option3.style.display = "block"
  option4.style.display = "none"
  option5.style.display = "none"
}
function showOption4() {
  var option1 = document.getElementById("option1");
  var option2 = document.getElementById("option2");
  var option3 = document.getElementById("option3");
  var option4 = document.getElementById("option4");
  var option5 = document.getElementById("option5");

  option1.style.display = "none"
  option2.style.display = "none"
  option3.style.display = "none"
  option4.style.display = "block"
  option5.style.display = "none"
}
function showOption5() {
  var option1 = document.getElementById("option1");
  var option2 = document.getElementById("option2");
  var option3 = document.getElementById("option3");
  var option4 = document.getElementById("option4");
  var option5 = document.getElementById("option5");

  option1.style.display = "none"
  option2.style.display = "none"
  option3.style.display = "none"
  option4.style.display = "none"
  option5.style.display = "block"
}
function showOptionAll() {
  var option1 = document.getElementById("option1");
  var option2 = document.getElementById("option2");
  var option3 = document.getElementById("option3");
  var option4 = document.getElementById("option4");
  var option5 = document.getElementById("option5");

  option1.style.display = "block"
  option2.style.display = "block"
  option3.style.display = "block"
  option4.style.display = "block"
  option5.style.display = "block"
}
