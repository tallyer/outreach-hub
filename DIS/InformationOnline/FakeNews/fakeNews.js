function goBack() {
  window.location.href="../../homePage.html";
}
function goBackCy() {
  window.location.href="../../homePageCy.html";
}
function showHints() {
  var x = document.getElementById("hints");
  if (x.style.display === "block") {
    x.style.display = "none";
  }
  else {
    x.style.display = "block";
  }
}
function showAnswers() {
  var x = document.getElementById("answers");
  if (x.style.display === "block") {
    x.style.display = "none";
  }
  else {
    x.style.display = "block";
  }
}
