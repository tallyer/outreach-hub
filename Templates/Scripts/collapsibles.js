/*For H2*/  
var coll = document.getElementsByClassName("collapsible");
var i;

for (i = 0; i < coll.length; i++) 
{
  coll[i].addEventListener("click", function() {
    this.classList.toggle("active");
    var content = this.nextElementSibling;
    if (content.style.display === "block") {
      content.style.display = "none";
    } 
    else {
      content.style.display = "block";
    }
  });
}

/*For H3*/     
var coll = document.getElementsByClassName("collapsibleH3");
var k;

for (k = 0; k < coll.length; k++) {
  coll[k].addEventListener("click", function() {
    this.classList.toggle("active");
    var content = this.nextElementSibling;
    if (content.style.display === "block") {
      content.style.display = "none";
    } 
    else {
      content.style.display = "block";
    }
  });
}
/*For H4*/
var coll = document.getElementsByClassName("collapsibleH4");
var k;

for (k = 0; k < coll.length; k++) {
  coll[k].addEventListener("click", function() {
    this.classList.toggle("active");
    var content = this.nextElementSibling;
    if (content.style.display === "block") {
      content.style.display = "none";
    } 
    else {
      content.style.display = "block";
    }
  });
}
/*For Answer and Hint Buttons*/     
var coll = document.getElementsByClassName("collapsibleAnswer");
var j;

for (j = 0; j < coll.length; j++) {
  coll[j].addEventListener("click", function() {
    this.classList.toggle("active");
    var content = this.nextElementSibling;
    if (content.style.display === "block") {
      content.style.display = "none";
    } 
    else {
      content.style.display = "block";
    }
  });
}
/*For newStuff collapsibles */
var coll = document.getElementsByClassName("collapsibleNewStuff");
var l;

for (l = 0; l < coll.length; l++) {
  coll[l].addEventListener("click", function() {
    this.classList.toggle("active");
    var content = this.nextElementSibling;
    if (content.style.display === "block") {
      content.style.display = "none";
    } 
    else {
      content.style.display = "block";
    }
  });
}
/*For drop down menus*/
var coll = document.getElementsByClassName("dropDown");
var l;

for (l = 0; l < coll.length; l++) {
  coll[l].addEventListener("click", function() {
    this.classList.toggle("active");
    var content = this.nextElementSibling;
    if (content.style.display === "block") {
      content.style.display = "none";
    } 
    else {
      content.style.display = "block";
    }
  });
}