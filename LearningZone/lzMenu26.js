function deptSelect(dept, topic)
{
    clearContent('tileArea');
    document.querySelectorAll('.selectedButton').forEach(el => {
        el.classList.remove('selectedButton');
    });
    
    /*This is creating the heading variables for each subject*/
    if (cy === '1'){
        if (dept === "gwyddor-Data"){
            var heading = "Gwyddor Data";
        }
        else if (dept === "gwyddorau-Bywyd"){
            var heading = "Gwyddorau Bywyd"
        }
        else if (dept === "newydd"){
            var heading = "Newydd!"
        }
        else if (dept != undefined){
            var heading = capitalise(dept);
        }
        else {
            var heading = "Newydd!";
        }
    }
    else {
        if (dept === "business")
        {
            var heading = "Business";
        }
        else if (dept === "compSci")
        {
            var heading = "Computer Science";
        }
        else if (dept === "dataSci")
        {
            var heading = "Data Science";
        }
        else if (dept === "engineering")
        {
            var heading = "Engineering";
        }
        else if (dept === "lifeSci")
        {
            var heading = "Life Sciences";
        }
        else if (dept === "maths")
        {
            var heading = "Mathematics";
        }
        else if (dept === "physics")
        {
            var heading = "Physics";
        }
        else
        {
            var heading = "New!";
        }
    }
    
    
    if (topic != undefined){
        var topicHeading = capitalise(topic);
        if (cy === '1'){
            insertContent("<h2 id=\'tileHeading\'>"+heading+": "+topicHeading+"</h2><p>Defnyddiwch yr opsiynau chwilio ar y chwith ac yna dewiswch weithgaredd drwy glicio ar ei ddisgrifiad.</p>", "tileArea");
        }
        else {
            insertContent("<h2 id=\'tileHeading\'>"+heading+": "+topicHeading+"</h2><p>Use the search options on the left and then select an activity by clicking on its description.</p>", "tileArea");
        }
        
        /*The below needed the added div of #mainBody due to page generation creating a copy of the relevant language section - duplicating all relevant tiles.*/
        document.querySelectorAll('#mainBody .menuTile').forEach(menuTile => {
            if (menuTile.classList.contains(dept) && menuTile.classList.contains(topic)) {
                moveContent(menuTile.id, 'tileArea');
            }
        });        
    }
    else {
        if (cy === '1'){
            insertContent("<h2 id=\'tileHeading\'>"+heading+"</h2><p>Defnyddiwch yr opsiynau chwilio ar y chwith ac yna dewiswch weithgaredd drwy glicio ar ei ddisgrifiad.</p>", "tileArea");
        }
        else {
            insertContent("<h2 id=\'tileHeading\'>"+heading+"</h2><p>Use the search options on the left and then select an activity by clicking on its description.</p>", "tileArea");
        }
        /*The below needed the added div of #mainBody due to page generation creating a copy of the relevant language section - duplicating all relevant tiles.*/
        document.querySelectorAll('#mainBody .menuTile').forEach(menuTile => {
            if (menuTile.classList.contains(dept)) {
                moveContent(menuTile.id, 'tileArea');
            }
        });
        
    }
    if (dept != "new"){
        /*this if-statement is needed because there is no "newButton"*/
        document.getElementById(dept+"Button").classList.add("selectedButton");
        reveal(dept+"TopicMenu");
        if (topic != undefined){
           document.getElementById(topic+"Button").classList.add("selectedButton"); 
        }
        else {
            document.getElementById(dept+"AllButton").classList.add("selectedButton");
        }
    }
    

    
}
function clearContent(where)
{
    document.getElementById(where).innerHTML = "";
}
function moveContent(whatID, whereID)
{
    document.getElementById(whereID).innerHTML += document.getElementById(whatID).innerHTML;
}
/*A function to capitalise the first letter of a single word variable name*/
function capitalise(word)
{
    return word.charAt(0).toUpperCase() + word.slice(1);
}
