function arcLink() {

    window.location.href="https://aberrobotics.club";
}

function showV1() {

    var v1 = document.getElementById ("version1");
    var v2 = document.getElementById ("version2");

    v1.style.display = "block";
    v2.style.display = "none";
}

function showV2() {

    var v1 = document.getElementById("version1");
    var v2 = document.getElementById("version2");

    v1.style.display = "none";
    v2.style.display = "block";
}
function hideShow() {

    var hiddenText = document.getElementById("collapsibleText");
    if (hiddenText.style.display === "block") {
        hiddenText.style.display = "none";
    } else {
        hiddenText.style.display = "block";
    }

}