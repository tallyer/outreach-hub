// array holds all doors
let door = document.getElementsByClassName("door");
let doors = [...door];

//div class=tile, door
  // a href
    // img class=tileImage
//console.log(new Date());
function checkDate(day){
    today = new Date();
    //console.log(day);
    if(today > day) { return true; }
    else { return false;}
}
//console.log(doors.length);
// loop to add event listeners to each card

for (var i = 0; i < doors.length; i++){
    door = doors[i];
    let doorNum = parseInt(door.attributes.getNamedItem('type').value);

    //new Date(year, month, day, hours, minutes, seconds, milliseconds);
    // NOTE: MONTHS numbered 0-11
    doorOpen = new Date(2025, 11, doorNum, 0, 0, 0, 0);
    if(checkDate(doorOpen)) {
        door.innerHTML = door.innerHTML;
    }
    else {
      //console.log(door.children[0]);
        door.innerHTML = door.children[0].innerHTML;
    }
};
