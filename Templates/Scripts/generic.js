
/*Used to generate home buttons in activateJS() function*/
function goBack(location) {
 if (location === "mainHome") {
  window.location.href="https://outreach-hub.aber.ac.uk";
 }
 else if (location === "mainHomeCy") {
  window.location.href="https://outreach-hub.aber.ac.uk/indexCy.html";
 }
 else if (location === "compSciHome") {
  window.location.href="https://outreach-hub.aber.ac.uk/CompSci/index.html";
 }
 else if (location === "compSciHomeCy") {
  window.location.href="https://outreach-hub.aber.ac.uk/CompSci/index.html?cy=1";
 }
 else if (location === "mathsHome") {
  window.location.href="https://outreach-hub.aber.ac.uk/Maths/index.html"
 }
 else if (location === "mathsHomeCy") {
  window.location.href="https://outreach-hub.aber.ac.uk/Maths/index.html?cy=1"
 }
 else if (location === "physicsHome") {
  window.location.href="https://outreach-hub.aber.ac.uk/Physics/index.html"
 }
 else if (location === "physicsHomeCy") {
  window.location.href="https://outreach-hub.aber.ac.uk/Physics/index.html?cy=1"
 }
 else if (location === "inSchoolMenu") {
  window.location.href="https://outreach-hub.aber.ac.uk/InSchool/menu.html"
 }
 else if (location === "inSchoolMenuCy") {
  window.location.href="https://outreach-hub.aber.ac.uk/InSchool/menuCy.html"
 }
 else if (location === "engineerHome") {
  window.location.href="https://outreach-hub.aber.ac.uk/Engineering/index.html"
 }
 else if (location === "engineerHomeCy") {
  window.location.href="https://outreach-hub.aber.ac.uk/Engineering/index.html?cy=1"
 }
 else if (location === "businessHome") {
  window.location.href="https://outreach-hub.aber.ac.uk/Business/index.html"
 }
 else if (location === "businessHomeCy") {
  window.location.href="https://outreach-hub.aber.ac.uk/Business/index.html?cy=1"
 }
 else if (location === "disHome") {
  window.location.href="https://outreach-hub.aber.ac.uk/DIS/homePage.html"
 }
}

/*For page generation*/
function insertContent(newContent, idName)
{
  document.getElementById(idName).innerHTML = newContent;
}

function activateJS(page, status)
{
  /*Uni Logo*/
  insertContent(    
    "<a href=\"https://aber.ac.uk\" target=\"_blank\"><img class=\"aberLogo\" src=\"https://outreach-hub.aber.ac.uk/Images/AberLogo.png\"></a>", "aberLogoHeader");
  /*Banners*/
  if (status === "underDev") {
    insertContent(
      "<div class='constructionBanner'>\n\
      <p>THIS PAGE IS UNDERGOING CHANGES - PLEASE RETURN SHORTLY</p>\n\
      </div>", "banner");
  }
  else if (status === "awaitTrans") {
    insertContent(
      "<div class='constructionBanner'>\n\
      <p>YN AROS AM GYFIEITHIAD - DYCHWELWCH YN FUAN</p>\n\
      </div>", "banner");
  }
  else if (status === "testPage") {
    insertContent(
      "<div class='constructionBanner'>\n\
      <p>THIS PAGE IS A TEST SITE FOR FUTURE CONTENT</p>\n\
      </div>", "banner");
  }
  
  /*Home Buttons*/
  if (page === "maths") {
    insertContent(
     "<br>\n\
      <p><center><button class='largeRevealButton' onclick=goBack('mathsHome')>Mathematics Outreach Page</button></center></p>", "homePageButton"
      )
  }
  else if (page === "mathsCy") {
    insertContent(
     "<br>\n\
      <p><center><button class='largeRevealButton' onclick=goBack('mathsHomeCy')>Tudalen Allgymorth Mathemateg</button></center></p>", "homePageButton"
      )
  }
  else if (page === "compSci") {
    insertContent(
     "<br>\n\
      <p><center><button class='largeRevealButton' onclick=goBack('compSciHome')>Computer Science Outreach Page</button></center></p>", "homePageButton"
      )
  }
  else if (page === "compSciCy") {
    insertContent(
     "<br>\n\
      <p><center><button class='largeRevealButton' onclick=goBack('compSciHomeCy')>Tudalen Allgymorth Cyfrifiadureg</button></center></p>", "homePageButton"
      )
  }
  else if (page === "physics") {
    insertContent(
      "<br>\n\
      <p><center><button class='largeRevealButton' onclick=goBack('physicsHome')>Physics Outreach Page</button></center></p>", "homePageButton"
    )
  }
  else if (page === "physicsCy") {
    insertContent(
      "<br>\n\
      <p><center><button class='largeRevealButton' onclick=goBack('physicsHomeCy')>Tudalen Allgymorth Ffiseg</button></center></p>", "homePageButton"
    )
  } 
  else if (page === "inSchool") {
    insertContent(
      "<br>\n\
      <p><center><button class='largeRevealButton' onclick=goBack('inSchoolMenu')>Workshop Menu</button></center></p>", "homePageButton"
    )
  }
  else if (page === "engineer") {
    insertContent(
      "<br>\n\
      <p><center><button class='largeRevealButton' onclick=goBack('engineerHome')>Engineering Outreach Page</button></center></p>", "homePageButton"
    )
  }
  else if (page === "engineerCy") {
    insertContent(
      "<br>\n\
      <p><center><button class='largeRevealButton' onclick=goBack('engineerHomeCy')>Tudalen Allgymorth Peirianneg</button></center></p>", "homePageButton"
    )
  }
  else if (page === "faculty") {
    insertContent(
      "<br>\n\
      <p><center><button class='largeRevealButton' onclick=goBack('mainHome')>Faculty Outreach Page</button></center></p>", "homePageButton"
    )
  }
  else if (page === "facultyCy") {
    insertContent(
      "<br>\n\
      <p><center><button class='largeRevealButton' onclick=goBack('mainHomeCy')>Tudalen Allgymorth y Gyfadran</button></center></p>", "homePageButton"
    )
  }
  else if (page === "business") {
    insertContent(
      "<br>\n\
      <p><center><button class='largeRevealButton' onclick=goBack('businessHome')>Business Outreach Page</button></center></p>", "homePageButton"
    )
  }
  else if (page === "businessCy") {
    insertContent(
      "<br>\n\
      <p><center><button class='largeRevealButton' onclick=goBack('businessHomeCy')>Tudalen Allgymorth Busnes</button></center></p>", "homePageButton"
    )
  }
  else if (page === "dis") {
    insertContent(
      "<br>\n\
      <p><center><button class='largeRevealButton' onclick=goBack('disHome')>Information Studies Outreach Page</button></center></p>", "homePageButton"
    )
  }

  /*Special page additions*/
  /*----------------------*/

  /*Maths at Home menu bar*/
  else if (page === "mathsAtHome") {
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
        <a href='../DIY/diyMaths.html'><img width='60%' src='../Images/diy.png' alt='DIY Icon'></a>\n\
      </div>\n\
      <div class='roundedBorder activeLink'>\n\
        <a href='../Garden/gardenMaths.html'><img width='60%' src='../../../ImageLibrary/Maths/MathsAtHome/RoomIcons/garden.png' alt='Garden Icon'></a>\n\
      </div>\n\
      <div class='roundedBorder activeLink'>\n\
        <a href='../Garage/garageMaths.html'><img width='60%' src='../Images/garage.png' alt='Garage Icon'></a>\n\
      </div>\n\
    </div>", "menuBar");
  }
  /*Maths At Home Cy Menu Bar*/
  else if (page === "mathsAtHomeCy") {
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
        <a href='../DIY/diyMathsCy.html'><img width='60%' src='../Images/diy.png' alt='DIY Icon'></a>\n\
      </div>\n\
      <div class='roundedBorder activeLink'>\n\
        <a href='../Garden/gardenMathsCy.html'><img width='60%' src='../../../ImageLibrary/Maths/MathsAtHome/RoomIcons/garden.png' alt='Garden Icon'></a>\n\
      </div>\n\
      <div class='roundedBorder activeLink'>\n\
        <a href='../Garage/garageMathsCy.html'><img width='60%' src='../Images/garage.png' alt='Garage Icon'></a>\n\
      </div>\n\
    </div>", "menuBar");
  } 
  /*Index page content*/
  else if (page === "index") {
    insertContent(
      "<h1>Tudalen Gwall/Error Page</h1>\n\
      <p>Wps. Nid yw'r dudalen hon yn bodoli. Ewch yn &ocirc;l i'n tudalen gartref: <a class=\"brandedLink\" href=\"https://outreach-hub.aber.ac.uk/index.html?cy=1\">Hwb Allgymorth</a></p>\n\
      <p>Oops. This page does not exist. Please go back to our home page: <a class=\"brandedLink\" href=\"https://outreach-hub.aber.ac.uk/index.html\">Outreach Hub</a></p>", "indexContent");   
    }
}


/*For generic hidden content sections - see 3dDesignSeries for design*/
function reveal(content)
{
  if(document.getElementById(content).style.display === "block")
  {
    document.getElementById(content).style.display = "none"
  }
  else
  {
    document.getElementById(content).style.display = "block"
  }
}

/*For use with pages with lots of content requiring a contents selection (such as cryptography and idle game) - not compatiable with collapsibles js*/

function contentSelection(what, where) 
{
  document.getElementById(where).innerHTML = document.getElementById(what).innerHTML;
}

/* ------------------------------------------------------- */


/*refresh page*/
function goBack0() {
  location.reload();
}


function arc() {
  location.href="https://aberrobotics.club";
}

function goBack1() {
  window.location.href="../index.html";
}
function goBack1Cy() {
  window.location.href="../indexCy.html";
}
function goBack2FBaPS() {
  window.location.href="../../index.html";
}
function goBack2FBaPSCy() {
  window.location.href="../../indexCy.html";
}
function goBack3FBaPS() {
  window.location.href="../../../index.html";
}
function goBack3FBaPSCy() {
  window.location.href="../../../indexCy.html";
}
function goBack4FBaPS() {
  window.location.href="../../../../index.html";
}
function goBack4FBaPSCy() {
  window.location.href="../../../../indexCy.html";
}

/*Back to departmental page*/
function goBack1home() {
  window.location.href="../homePage.html";
}
function goBack1homeCy() {
  window.location.href="../homePageCy.html";
}
function goBack2() {
  window.location.href="../../homePage.html";
}
function goBack2Cy() {
  window.location.href="../../homePageCy.html";
}
function goBack3() {
  window.location.href="../../../homePage.html";
}
function goBack3Cy() {
  window.location.href="../../../homePageCy.html";
}
function goBack4() {
  window.location.href="../../../../homePage.html";
}
function goBack4Cy() {
  window.location.href="../../../../homePageCy.html";
}
function goBack4Phys() {
  window.location.href="../../../../Physics/homePage.html";
}


/*For grouped pages*/
function goBack1Menu() {
  window.location.href="../menu.html"
}
function goBack1MenuCy() {
  window.location.href="../menuCy.html"
}
function goBackMathsAtHome() {
  window.location.href="../mathsInTheHome.html";
}
function goBackMathsAtHomeCy() {
  window.location.href="../mathsInTheHomeCy.html";
}

/*Seasonal (Xmas)*/
function snowOff() {
  var x = document.getElementById("snowOff");
  var y = document.getElementById("snowOn");
  var z = document.getElementById("snowfall");
  x.style.display = "none";
  y.style.display = "block";
  z.style.display = "none";
}
function snowOn() {
  var x = document.getElementById("snowOff");
  var y = document.getElementById("snowOn");
  var z = document.getElementById("snowfall");
  x.style.display = "block";
  y.style.display = "none";
  z.style.display = "block";
}
function goBackAdvent() {
  window.location.href="../../Xmas/advent.html";
}
function goBackAdventCy() {
  window.location.href="../../Xmas/adventCy.html";
}

/*------------------------------------------------------------*/
