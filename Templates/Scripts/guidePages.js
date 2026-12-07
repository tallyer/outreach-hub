const queryString = window.location.search;
const urlParams = new URLSearchParams(queryString);
var cy = urlParams.get('cy');
var section = urlParams.get('section');
var who = urlParams.get('its');
var homeButtonAction = '';
var homeButtonText = '';
var sectionNo = 0;
var dept = '';

/*For page generation*/
function insertContent(newContent, idName)
{document.getElementById(idName).innerHTML = newContent;}

/*For moving hidden content to visible divs */
function contentSelection(what, where) 
{document.getElementById(where).innerHTML = document.getElementById(what).innerHTML;}

/*For making hidden sections visible and vice versa*/
function reveal(content)
{if(document.getElementById(content).style.display === "block") {document.getElementById(content).style.display = "none"} else {document.getElementById(content).style.display = "block"}}

/*For Language Button on guides*/
function guideLang(langNeeded)
{
    if (section != undefined)
        {window.location.href = "./index.html?cy=" + langNeeded + "&section=" + section}
    else
        {window.location.href = "./index.html?cy=" + langNeeded}
}   
function hide(content)
{if(document.getElementById(content).style.display === "block") {document.getElementById(content).style.display = "none"}}

/*For adding text to a div*/
function updateDiv(content, divName) {
    var xtraDiv = document.createElement('div');
    xtraDiv.innerHTML = content;
    where = document.getElementById(divName);
    where.appendChild(xtraDiv);
}


function activateJS(page, status, totalSections, homePage = "", extraLogo = "")
{
    /*Uni Logo*/
    if (extraLogo != ""){
        if (extraLogo === "seren"){
            insertContent("<div class=\"twoLogoGrid\"><div><a href=\"https://aber.ac.uk\" target=\"_blank\"><img width=\"100%\" class=\"leftLogo\" src=\"https://outreach-hub.aber.ac.uk/Images/AberLogo.png\"></a></div><div></div><div><a href=\"\" target=\"_blank\"><img width=\"100%\" class=\"rightLogo\" src=\"https://outreach-hub.aber.ac.uk/Events/Icons/SerenLogo.png\"></a></div", "aberLogoHeader");
        }
    }
    else{
        insertContent("<a href=\"https://aber.ac.uk\" target=\"_blank\"><img class=\"aberLogo\" src=\"https://outreach-hub.aber.ac.uk/Images/AberLogo.png\"></a>", "aberLogoHeader");
    }
    
    
    /*Banners*/
    if (status === "underDev") 
        {insertContent("<br>\n\<div class='constructionBanner'>\n\<p>THIS PAGE IS UNDERGOING CHANGES - PLEASE RETURN SHORTLY</p>\n\
        </div>", "banner");}
    else if (status === "awaitTrans" && cy === '1') 
        {insertContent("<br>\n\<div class='constructionBanner'>\n\<p>YN AROS AM GYFIEITHIAD - DYCHWELWCH YN FUAN</p>\n\</div>", "banner");}
    
    /*To decide default language for page*/
    if (homePage != "")
        {
            if (homePage === "maySeren")
            {
                if (cy === '1') {contentSelection('cymraeg', 'mainBody'); homeButtonText = "Heriau Mai"}
                else {contentSelection('english', 'mainBody'); homeButtonText = "May Challenges"; cy = 0;}
            }
            else if (homePage === "octSeren")
            {
                if (cy === '1') {contentSelection('cymraeg', 'mainBody'); homeButtonText = "Heriau Hydref"}
                else {contentSelection('english', 'mainBody'); homeButtonText = "October Challenges"; cy = 0;}
            }
            else if (homePage === "febSeren")
                {
                if (cy === '1') {contentSelection('cymraeg', 'mainBody'); homeButtonText = "Heriau Chwefror"}
                else {contentSelection('english', 'mainBody'); homeButtonText = "February Challenges"; cy = 0;}
            }
            else if (homePage === "mathsPuzzles")
            {
                if (cy === '1') {contentSelection('cymraeg', 'mainBody'); homeButtonText = "Posau Mathemateg"}
                else {contentSelection('english', 'mainBody'); homeButtonText = "Mathematics Puzzles"; cy = 0;}
            }
        }
    else
        {if (cy === '1') {contentSelection('cymraeg', 'mainBody'); homeButtonText = "Parth Dysgu"}
        else {contentSelection('english', 'mainBody'); homeButtonText = "Learning Zone"; cy = 0;}}

    /*Home Buttons*/
    if (homePage != "")
    {
        if (homePage === "maySeren"){
            insertContent("<br>\n\<p><center><button class='largeRevealButton' onclick=goBack('maySerenHome')>"+ homeButtonText +"</button></center></p>", "homePageButton");
        }
        if (homePage === "octSeren"){
            insertContent("<br>\n\<p><center><button class='largeRevealButton' onclick=goBack('octSerenHome')>"+ homeButtonText +"</button></center></p>", "homePageButton");
        }
        if (homePage === "febSeren"){
            insertContent("<br>\n\<p><center><button class='largeRevealButton' onclick=goBack('febSerenHome')>"+ homeButtonText +"</button></center></p>", "homePageButton");
        }
        if (homePage === "mathsPuzzles"){
           insertContent("<br>\n\<p><center><button class='largeRevealButton' onclick=goBack('mathsPuzzles')>"+ homeButtonText +"</button></center></p>", "homePageButton"); 
        }
    }
    else
    {
        insertContent("<br>\n\<p><center><button class='largeRevealButton' onclick=goBack('LearningZone')>"+ homeButtonText +"</button></center></p>", "homePageButton");
    }
    

    /*Visible Content*/    
    if (section != undefined)
        {contentSelection('section' + section, 'selectedContent');}
    else
        {contentSelection('section0', 'selectedContent'); section = '0';}
    
    /*Nav-bar generation*/
    blankDiv = "<div></div>"
    if (cy === '1')
    {
        backButton = "<div><button class='largeRevealButton' onclick='navTo(\"prev\")'>&lArr;&nbsp;&nbsp;&nbsp;&nbsp; Ar &ocirc;l</button></div>";
        nextButton = "<div><button class='largeRevealButton' onclick='navTo(\"next\")'>Nesaf &nbsp;&nbsp;&nbsp;&nbsp;&rArr;</button></div>";
    }
    else 
    {
        backButton = "<div><button class='largeRevealButton' onclick='navTo(\"prev\")'>&lArr;&nbsp;&nbsp;&nbsp;&nbsp; Back</button></div>";
        nextButton = "<div><button class='largeRevealButton' onclick='navTo(\"next\")'>Next &nbsp;&nbsp;&nbsp;&nbsp;&rArr;</button></div>";
    }
    
    if (section === '0' && totalSections === '0')
        {}
    else if (totalSections === "noNav")
        {}
    else if (section === '0')
        {updateDiv("<div class='navBar'>" + blankDiv + nextButton + "</div>", 'selectedContent');}
    else if (section === totalSections)
        {updateDiv("<div class='navBar'>" + backButton + blankDiv + "</div>", 'selectedContent');}
    else
        {updateDiv("<div class='navBar'>" + backButton + nextButton + "</div>", 'selectedContent');}

    /*passing page info to global var*/
    dept = page;

    /*making page counter visible*/
    if (who === 'me'){
        document.getElementById("global-counter").style.display = "block";
    }
}

/*Nav-bar buttons*/
function navTo(direction, location) {
    if (section != undefined)
       {sectionNo = Number(section)}
    if (direction === "next")
        {sectionNo ++; window.location.href = "./index.html?cy=" + cy + "&section=" + sectionNo;}
    if (direction === "prev")
        {sectionNo --; window.location.href = "./index.html?cy=" + cy + "&section=" + sectionNo;}
    if (direction === "jumpTo")
        {sectionNo = Number(location); window.location.href = "./index.html?cy=" + cy + "&section=" + sectionNo;}
}


/*Used to generate home buttons in activateJS() function*/
function goBack(location) {
    if (location === "maySerenHome"){window.location.href = "https://outreach-hub.aber.ac.uk/STEM/PuzzlePacks/MayHalfTerm/index.html?cy=" + cy}
    else if (location === "octSerenHome"){window.location.href = "https://outreach-hub.aber.ac.uk/STEM/PuzzlePacks/OctHalfTerm/index.html?cy=" + cy}
    else if (location === "febSerenHome"){window.location.href = "https://outreach-hub.aber.ac.uk/STEM/PuzzlePacks/FebHalfTerm/index.html?cy=" + cy}
    else if (location === "mathsPuzzles"){window.location.href = "https://outreach-hub.aber.ac.uk/Maths/Puzzles/index.html?cy=" + cy}
    else
    {
        /*Converting page id to match lz dept id*/
        if (dept === "dataSci"){dept = "ds";}

        window.location.href = "https://outreach-hub.aber.ac.uk/" + location + "/index.html?cy=" + cy + "&dept=" + dept;
    }
    
}