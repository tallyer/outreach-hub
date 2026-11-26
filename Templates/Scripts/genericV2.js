const queryString = window.location.search;
const urlParams = new URLSearchParams(queryString);
var cy = urlParams.get('cy');
var deptMenu = urlParams.get('deptMenu');
var who = urlParams.get('its');
var dept = urlParams.get('dept');
var puzzle = urlParams.get('puzzle');
var topic = urlParams.get('topic');
var level = urlParams.get('level');

/*For page generation*/
function insertContent(newContent, idName)
{document.getElementById(idName).innerHTML = newContent;}

/*For moving hidden content to visible divs */
/*REMEMBER: This creates a copy of the source!*/
function contentSelection(what, where) 
{document.getElementById(where).innerHTML = document.getElementById(what).innerHTML;}

/*For making hidden sections visible and vice versa*/
function reveal(content)
{if(document.getElementById(content).style.display === "block") {document.getElementById(content).style.display = "none"} else {document.getElementById(content).style.display = "block"}}

/*For when you want to simply show a hidden section*/
function show(content)
{
  document.getElementById(content).style.display = "block";
}

function clearContent(where)
{
    document.getElementById(where).innerHTML = "";
}

function moveContent(whatID, whereID)
{
    document.getElementById(whereID).innerHTML += document.getElementById(whatID).innerHTML;
}

/*For Language Button on guides - TESTING */
function guideLang(langNeeded)
{window.location.href = "./index.html?cy=" + langNeeded + "&puzzle=" + puzzle}

function hide(content)
{if(document.getElementById(content).style.display === "block") {document.getElementById(content).style.display = "none"}}

function activateJS(page, status, extra)
{
  /*Uni Logo*/
  insertContent(    
    "<a href=\"https://aber.ac.uk\" target=\"_blank\"><img class=\"aberLogo\" src=\"https://outreach-hub.aber.ac.uk/Images/AberLogo.png\"></a>", "aberLogoHeader");
  /*Banners*/
  if (status === "underDev") {
    insertContent(
      "<br>\n\
      <div class='constructionBanner'>\n\
      <p>THIS PAGE IS UNDERGOING CHANGES - PLEASE RETURN SHORTLY</p>\n\
      </div>", "banner");
  }
  else if (status === "awaitTrans" && cy === '1') {
    insertContent(
      "<br>\n\
      <div class='constructionBanner'>\n\
      <p>YN AROS AM GYFIEITHIAD - DYCHWELWCH YN FUAN</p>\n\
      </div>", "banner");
  }
  else if (status === "testPage") {
    insertContent(
      "<br>\n\
      <div class='constructionBanner'>\n\
      <p>THIS PAGE IS A TEST SITE FOR FUTURE CONTENT</p>\n\
      </div>", "banner");
  }
  else if (status === "internal") {
    insertContent(
      "<br>\n\
      <div class='constructionBanner'>\n\
      <p>THIS PAGE IS FOR INTERNAL PREVIEWING OF UPCOMING CONTENT</p>\n\
      </div>", "banner");
  }
  /*Add an else if (status === "done") for a seasonal banner*/
  else if (status === "done" && extra != "advent") {
    if (cy === '1') {
      insertContent(
        "<br>\n\
        <a class='hiddenLink' href='https://outreach-hub.aber.ac.uk/Seasonal/Xmas/Advent/index.html?cy=1'>\n\
        <div class='xmasBanner'>\n\
          <p>\n\
          O'r 1<sup>af</sup> o Ragfyr: Calendr Adfent Ar-Lein\n\
          <br>\n\
          NADOLIG LLAWEN!\n\
          </p>\n\
        </div></a>", "banner")
    }
    else {
      insertContent(
      "<br>\n\
      <a class='hiddenLink' href='https://outreach-hub.aber.ac.uk/Seasonal/Xmas/Advent/index.html'>\n\
      <div class='xmasBanner'>\n\
        <p>\n\
        From the 1<sup>st</sup> of December: Online Advent Calendar\n\
        <br>\n\
        MERRY CHRISTMAS!\n\
        </p>\n\
      </div></a>", "banner")
    }
  }
  

  /*To decide default language for page*/
  if (cy === '1') {
    contentSelection('cymraeg', 'mainBody');
  }
  else {
    contentSelection('english', 'mainBody');
  }

  /*Decides which menu to display as default*/
  if (deptMenu != undefined && extra != 'lz2') {
    contentSelection(deptMenu, 'menuArea');
  }


  /*Visible only when the correct param included*/
  if (who === 'me') {
    reveal('myEyesOnly');
  }

  /*Home Buttons*/
  if (page === "homePage") {
    if (cy === '1') {
      insertContent(
        "<br>\n\
         <p><center><button class='largeRevealButton' onclick=goBack('mainHubCy')>Hwb Allgymorth</button></center></p>", "homePageButton"
         )
    }
    else {
      insertContent(
        "<br>\n\
         <p><center><button class='largeRevealButton' onclick=goBack('mainHub')>Outreach Hub</button></center></p>", "homePageButton"
         )
    }
  }
  else if (page === "compSci") {
    if (cy === '1') {
      insertContent(
        "<br>\n\
         <p><center><button class='largeRevealButton' onclick=goBack('compSciHomeCy')>Tudalen Allgymorth Cyfrifiadureg</button></center></p>", "homePageButton"
         )
    }
    else {
      insertContent(
        "<br>\n\
         <p><center><button class='largeRevealButton' onclick=goBack('compSciHome')>Computer Science Outreach Page</button></center></p>", "homePageButton"
         )
    }
  }
  else if (page === "maths") {
    if (cy === '1') {
      insertContent(
        "<br>\n\
         <p><center><button class='largeRevealButton' onclick=goBack('mathsHomeCy')>Tudalen Allgymorth Mathemateg</button></center></p>", "homePageButton"
         )
    }
    else {
      insertContent(
        "<br>\n\
         <p><center><button class='largeRevealButton' onclick=goBack('mathsHome')>Mathematics Outreach Page</button></center></p>", "homePageButton"
         )
    }
  }
  else if (page === "phys") {
    if (cy === '1') {
      insertContent(
        "<br>\n\
         <p><center><button class='largeRevealButton' onclick=goBack('physHomeCy')>Tudalen Allgymorth Ffiseg</button></center></p>", "homePageButton"
         )
    }
    else {
      insertContent(
        "<br>\n\
         <p><center><button class='largeRevealButton' onclick=goBack('physHome')>Physics Outreach Page</button></center></p>", "homePageButton"
         )
    }
  }
  else if (page === "inSchool") {
    if (cy === '1') {
      insertContent(
        "<br>\n\
         <p><center><button class='largeRevealButton' onclick=goBack('inSchoolMenuCy')>Dewislen y Gweithdy</button></center></p>", "homePageButton"
         )
    }
    else {
      insertContent(
        "<br>\n\
         <p><center><button class='largeRevealButton' onclick=goBack('inSchoolMenuHome')>Workshop Menu</button></center></p>", "homePageButton"
         )
    }
  }
  else if (page === "educators") {
    if (cy === '1') {
      insertContent(
        "<br>\n\
         <p><center><button class='largeRevealButton' onclick=goBack('educatorsMenuCy')>Adnoddau ar gyfer Addysgwyr</button></center></p>", "homePageButton"
         )
    }
    else {
      insertContent(
        "<br>\n\
         <p><center><button class='largeRevealButton' onclick=goBack('educatorsMenu')>Resources for Educators</button></center></p>", "homePageButton"
         )
    }
  }
  else if (page === "workshop") {
    if (cy === '1') {
      insertContent(
        "<br>\n\
         <p><center><button class='largeRevealButton' onclick=goBack('wShopMenuCy')>Gweithgareddau Allgymorth</button></center></p>", "homePageButton"
         )
    }
    else {
      insertContent(
        "<br>\n\
         <p><center><button class='largeRevealButton' onclick=goBack('wShopMenu')>Outreach Activities</button></center></p>", "homePageButton"
         )
    }
  }
  else if (page === "advent"){
    if (cy === '1') {
      insertContent(
        "<br>\n\
         <p><center><button class='largeRevealButton' onclick=goBack('adventCy')>Calendr Adfent</button></center></p>", "homePageButton"
         )
    }
    else {
      insertContent(
        "<br>\n\
         <p><center><button class='largeRevealButton' onclick=goBack('advent')>Advent Calendar</button></center></p>", "homePageButton"
         )
    }
  }
  else if (page === "engineering"){
    if (cy === '1') {
      insertContent(
        "<br>\n\
         <p><center><button class='largeRevealButton' onclick=goBack('engHomeCy')>Allgymorth Peirianeg</button></center></p>", "homePageButton"
         )
    }
    else {
      insertContent(
        "<br>\n\
         <p><center><button class='largeRevealButton' onclick=goBack('engHome')>Engineering Outreach</button></center></p>", "homePageButton"
         )
    }
  }
  else if (page === "dataSci") {
    if (cy === '1') {
      insertContent(
        "<br>\n\
         <p><center><button class='largeRevealButton' onclick=goBack('dataSciHomeCy')>Tudalen Gwyddor Data</button></center></p>", "homePageButton"
         )
    }
    else {
      insertContent(
        "<br>\n\
         <p><center><button class='largeRevealButton' onclick=goBack('dataSciHome')>Data Science Page</button></center></p>", "homePageButton"
         )
    }
  }
  else if (page === "dataSci") {
    if (cy === '1') {
      insertContent(
        "<br>\n\
         <p><center><button class='largeRevealButton' onclick=goBack('dataSciHomeCy')>Tudalen Gwyddor Data</button></center></p>", "homePageButton"
         )
    }    
  }
  else if (page === "puzzles") {
    if (cy === '1') {
      insertContent(
        "<br>\n\
         <p><center><button class='largeRevealButton' onclick=goBack('puzzleHomeCy')>Tudalen Pos</button></center></p>", "homePageButton"
         )
    } 
    else {
      insertContent(
        "<br>\n\
         <p><center><button class='largeRevealButton' onclick=goBack('puzzleHome')>Puzzle Page</button></center></p>", "homePageButton"
         )
    }   
  }

  //Below is for learning zone loading rules (additional dept parameter in url)

  if (extra === "lz" && dept != undefined) {
    contentSelection(dept+"TopicMenu", 'topicMenu');
    hide('subjectMenu'); 
    createMenu(dept+"All"); //function defined in lz.js         
  }
  if (extra ==="lz2" && deptMenu != undefined) {
    deptSelect(deptMenu, topic);
  }
  else if (extra === "lz2"){
    if (cy === '1'){
      deptSelect('newydd');
    }
    else {
      deptSelect('new');
    }
    
  }
  

 
  /*Special page additions*/
  /*----------------------*/

  /*For use with guides that require certain content onload (see CartonRobots/index.html)*/
  if (extra === "guide") {
    contentSelection('intro', 'selectedContent');
  }


  /*Maths at Home menu bar*/
  if (extra === "mathsAtHome") {
    if (cy === '1'){
      insertContent(
        "<div class='eightColumnGrid'>\n\
        <div class='roundedBorder activeLink'>\n\
          <a href='../Kitchen/kitchenMathsCy.html'><img width='60%' src='../Images/kitchen.png' alt='Kitchen Icon'></a>\n\
        </div>\n\
        <div class='roundedBorder activeLink'>\n\
          <a href='../Lounge/loungeMathsCy.html'><img width='60%' src='../Images/lounge.png' alt='Lounge Icon'></a>\n\
        </div>\n\
        <div class='roundedBorder activeLink'>\n\
          <a href='../Bedroom/bedroomMathsCy.html'><img width='60%' src='../Images/bedroom.png' alt='Bedroom Icon'></a>\n\
        </div>\n\
        <div class='roundedBorder activeLink'>\n\
          <a href='../Bathroom/bathroomMathsCy.html'><img width='60%' src='../Images/bathroom.png' alt='Bathroom Icon'></a>\n\
        </div>\n\
        <div class='roundedBorder activeLink'>\n\
          <a href='../Study/studyMathsCy.html'><img width='60%' src='../Images/study.png' alt='Study Icon'></a>\n\
        </div>\n\
        <div class='roundedBorder activeLink'>\n\
          <a href='../DIY/index.html?cy=1'><img width='60%' src='../Images/diy.png' alt='DIY Icon'></a>\n\
        </div>\n\
        <div class='roundedBorder activeLink'>\n\
          <a href='../Garden/gardenMathsCy.html'><img width='60%' src='../../../ImageLibrary/Maths/MathsAtHome/RoomIcons/garden.png' alt='Garden Icon'></a>\n\
        </div>\n\
        <div class='roundedBorder activeLink'>\n\
          <a href='../Garage/garageMathsCy.html'><img width='60%' src='../Images/garage.png' alt='Garage Icon'></a>\n\
        </div>\n\
      </div>", "menuBar");
    }
    else {
      insertContent(
        "<div class='eightColumnGrid'>\n\
        <div class='roundedBorder activeLink'>\n\
          <a href='../Kitchen/kitchenMaths.html'><img width='60%' src='../Images/kitchen.png' alt='Kitchen Icon'></a>\n\
        </div>\n\
        <div class='roundedBorder activeLink'>\n\
          <a href='../Lounge/loungeMaths.html'><img width='60%' src='../Images/lounge.png' alt='Lounge Icon'></a>\n\
        </div>\n\
        <div class='roundedBorder activeLink'>\n\
          <a href='../Bedroom/bedroomMaths.html'><img width='60%' src='../Images/bedroom.png' alt='Bedroom Icon'></a>\n\
        </div>\n\
        <div class='roundedBorder activeLink'>\n\
          <a href='../Bathroom/bathroomMaths.html'><img width='60%' src='../Images/bathroom.png' alt='Bathroom Icon'></a>\n\
        </div>\n\
        <div class='roundedBorder activeLink'>\n\
          <a href='../Study/studyMaths.html'><img width='60%' src='../Images/study.png' alt='Study Icon'></a>\n\
        </div>\n\
        <div class='roundedBorder activeLink'>\n\
          <a href='../DIY/index.html?cy=0'><img width='60%' src='../Images/diy.png' alt='DIY Icon'></a>\n\
        </div>\n\
        <div class='roundedBorder activeLink'>\n\
          <a href='../Garden/gardenMaths.html'><img width='60%' src='../../../ImageLibrary/Maths/MathsAtHome/RoomIcons/garden.png' alt='Garden Icon'></a>\n\
        </div>\n\
        <div class='roundedBorder activeLink'>\n\
          <a href='../Garage/garageMaths.html'><img width='60%' src='../Images/garage.png' alt='Garage Icon'></a>\n\
        </div>\n\
      </div>", "menuBar");
    }
    
  }
  
  /*Index page content*/
  else if (page === "index") {
    insertContent(
      "<h1>Tudalen Gwall/Error Page</h1>\n\
      <p>Wps. Nid yw'r dudalen hon yn bodoli. Ewch yn &ocirc;l i'n tudalen gartref: <a class=\"brandedLink\" href=\"https://outreach-hub.aber.ac.uk/indexCy.html\">Hwb Allgymorth</a></p>\n\
      <p>Oops. This page does not exist. Please go back to our home page: <a class=\"brandedLink\" href=\"https://outreach-hub.aber.ac.uk/index.html\">Outreach Hub</a></p>", "indexContent");   
    }

  /*Puzzle page content generator*/
  if (extra === "puzzlePage") {
      contentSelection(puzzle, 'selectedContent');
    }
}

/*Easy use function for contentSelection on guide navBars*/
function navTo(destination) {
  contentSelection(destination, 'selectedContent');
}

  /*Used to generate home buttons in activateJS() function*/
  function goBack(location) {
    if (location === "mainHub"){
      window.location.href="https://outreach-hub.aber.ac.uk/index.html"
    }
    else if (location === "mainHubCy"){
      window.location.href="https://outreach-hub.aber.ac.uk/indexCy.html"
    }
    else if (location === "compSciHome") {
      window.location.href="https://outreach-hub.aber.ac.uk/CompSci/index.html"
     }
     else if (location === "compSciHomeCy") {
      window.location.href="https://outreach-hub.aber.ac.uk/CompSci/index.html?cy=1"
     }
    else if (location === "mathsHome") {
     window.location.href="https://outreach-hub.aber.ac.uk/Maths/index.html"
    }
    else if (location === "mathsHomeCy") {
     window.location.href="https://outreach-hub.aber.ac.uk/Maths/index.html?cy=1"
    }
    else if (location === "physHome") {
     window.location.href="https://outreach-hub.aber.ac.uk/Physics/index.html"
    }
    else if (location === "physHomeCy") {
     window.location.href="https://outreach-hub.aber.ac.uk/Physics/index.html?cy=1"
    }
    else if (location === "inSchoolMenu") {
     window.location.href="https://outreach-hub.aber.ac.uk/InSchool/menu.html"
    }
    else if (location === "inSchoolMenuCy") {
      window.location.href="https://outreach-hub.aber.ac.uk/InSchool/menuCy.html"
    }
    else if (location === "educatorsMenu") {
      window.location.href="https://outreach-hub.aber.ac.uk/Educators/homePage.html"
    }
    else if (location === "educatorsMenuCy") {
      window.location.href="https://outreach-hub.aber.ac.uk/Educators/homePageCy.html"
    }
    else if (location ==="wShopMenu") {
      window.location.href="https://outreach-hub.aber.ac.uk/InSchool/index.html"
    }
    else if (location ==="wShopMenuCy") {
      window.location.href="https://outreach-hub.aber.ac.uk/InSchool/index.html?cy=1"
    }
    else if (location ==="advent") {
      window.location.href="https://outreach-hub.aber.ac.uk/Seasonal/Xmas/Advent/index.html"
    }
    else if (location ==="adventCy") {
      window.location.href="https://outreach-hub.aber.ac.uk/Seasonal/Xmas/Advent/index.html?cy=1"
    }
    else if (location ==="engHome") {
      window.location.href="https://outreach-hub.aber.ac.uk/Engineering/index.html"
    }
    else if (location ==="engHomeCy") {
      window.location.href="https://outreach-hub.aber.ac.uk/Engineering/index.html?cy=1"
    }
    else if (location ==="dataSciHome") {
      window.location.href="https://outreach-hub.aber.ac.uk/STEM/DataScience/index.html"
    }
    else if (location ==="dataSciHomeCy") {
      window.location.href="https://outreach-hub.aber.ac.uk/STEM/DataScience/index.html?cy=1"
    }
    else if (location ==="puzzleHome") {
      window.location.href="https://outreach-hub.aber.ac.uk/Maths/Puzzles/index.html"
    }
    else if (location ==="puzzleHomeCy") {
      window.location.href="https://outreach-hub.aber.ac.uk/Maths/Puzzles/index.html?cy=1"
    }
   }



