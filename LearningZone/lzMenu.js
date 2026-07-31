
/*The createMenu Function needs updating for each new tile added or it will not appear on the webpage!*/
function createMenu(topic, all) 
{
    if (!all)
    {
        document.getElementById('tileAreaGrid').innerHTML="";
    }
    if (topic === "csAll")
    {
        createMenu('3dModels', true);
        createMenu('bioInfo', true);
        createMenu('coding', true);
        createMenu('crypto', true);
        createMenu('ict', true);
        createMenu('internet', true);
        createMenu('robotics', true);
        createMenu('webDev', true);
    }
    else if (topic === "3dModels")
    {
        createTile('3dRobot', 'tileAreaGrid');
        createTile('Intro2Tinkercad', 'tileAreaGrid');
        createTile('3dRocket', 'tileAreaGrid');
        createTile('shapeChallenge', 'tileAreaGrid');
        createTile('hist3dPrint', 'tileAreaGrid');
        createTile('blender', 'tileAreaGrid');
        createTile('3dBenefits', 'tileAreaGrid');
    }
    else if (topic === "ai")
    {
        createTile('responsUsage', 'tileAreaGrid');
    }
    else if (topic === "bioinfo")
    {
        createTile('genomeGame', 'tileAreaGrid');
        createTile('genomes', 'tileAreaGrid');
        createTile('bioinfoWeb', 'tileAreaGrid');
    }
    else if (topic === "coding")
    {
        createTile('scratchAnimation', 'tileAreaGrid');
        createTile('spaceGame', 'tileAreaGrid');
        createTile('microBit', 'tileAreaGrid');
        createTile('patchwork', 'tileAreaGrid');
        createTile('paddleBall', 'tileAreaGrid');
        createTile('intro2ArdC', 'tileAreaGrid');
        createTile('exomarsGame', 'tileAreaGrid');
    }
    else if (topic === "crypto")
    {

    }
    else if (topic === "ict")
    {

    }
    else if (topic === "internet")
    {
        createTile('sharingInfo1', 'tileAreaGrid');
        createTile('fakeNews', 'tileAreaGrid');
    }
    else if (topic === "robotics")
    {
        createTile('robotEthics', 'tileAreaGrid');
    }
    else if (topic === "webDev")
    {

    }
    else if (topic === "dsAll")
    {
        createTile('whatIsDataSci', 'tileAreaGrid');
        createTile('graphs', 'tileAreaGrid');
        createTile('cVc', 'tileAreaGrid');
        createTile('introPython', 'tileAreaGrid');
        createTile('pythonCrimes', 'tileAreaGrid');
    }
    else if (topic === "engAll")
    {
        createMenu('electronics', true);
        createMenu('sustainability', true);
    }
    else if (topic === "electronics")
    {
        createTile('intro2Circuits', 'tileAreaGrid');
        createTile('electronicsSeries', 'tileAreaGrid');
    }
    else if (topic === "sustainability")
    {
        createTile('arbedEgni', 'tileAreaGrid');
    }
    else if (topic === "mathsAll")
    {
        createMenu('everydayMaths', true);
        createMenu('probability', true);
        createMenu('appliedMaths', true);
        createMenu('mathsInvest', true);
        createMenu('mathsPuzzles', true);
    }
    else if (topic === "everydayMaths")
    {
        createTile('homeMaths', 'tileAreaGrid');
        createTile('edibleMaths', 'tileAreaGrid');
    }
    else if (topic === "probability")
    {
        createTile('dragonRace', 'tileAreaGrid');
        createTile('diceCombos', 'tileAreaGrid');
        createTile('stochasticFrog', 'tileAreaGrid');        
    }
    else if (topic === "appliedMaths")
    {
        createTile('bubbles', 'tileAreaGrid');
        createTile('motorRacing', 'tileAreaGrid');
        createTile('murder', 'tileAreaGrid');
        createTile('minSurface', 'tileAreaGrid');
    }
    else if (topic === "mathsInvest")
    {
        createTile('diceDuels', 'tileAreaGrid');
        createTile('mobius', 'tileAreaGrid');
        createTile('playground', 'tileAreaGrid');
    }
    else if (topic === "mathsPuzzles")
    {
        createTile('pp1', 'tileAreaGrid');
        createTile('pp2', 'tileAreaGrid');
        createTile('pp3', 'tileAreaGrid');
        createTile('pp4', 'tileAreaGrid');
        createTile('pp5', 'tileAreaGrid');
        createTile('pp6', 'tileAreaGrid');
        createTile('pp7', 'tileAreaGrid');
        createTile('pp8', 'tileAreaGrid');
    }
    else if (topic === "physAll")
    {
       createMenu('astroPhys', true);
       createMenu('matPhys', true);  
       createMenu('othPhys', true); 
    }
    else if (topic === "astroPhys")
    {
        createTile('exomars', 'tileAreaGrid');
        createTile('esaBlog', 'tileAreaGrid');
        createTile('solarSys', 'tileAreaGrid');
        createTile('factFiles', 'tileAreaGrid');
        createTile('spaceEx', 'tileAreaGrid');
        createTile('colours', 'tileAreaGrid');
    }
    else if (topic === "matPhys")
    {
        createTile('coalVDiamond', 'tileAreaGrid');
        createTile('carbonCon', 'tileAreaGrid');
    }
    else if (topic === "othPhys")
    {
        createTile('arddGwydd', 'tileAreaGrid');
        createTile('physClimate', 'tileAreaGrid');
    }
    else if (topic === "businessAll")
    {
        createTile('aLevelSeries', 'tileAreaGrid');
        createTile('businessGloss', 'tileAreaGrid');
    }
}

function createTile(title, where) 
{
    var newDiv = document.createElement ('div');
    newDiv.setAttribute("id", title);
    document.getElementById(where).appendChild(newDiv);
    var tileTitle = document.getElementById(title+"Title").innerHTML;
    var tileImg = document.getElementById(title+"Img").innerHTML;
    var tileTopic = document.getElementById(title+"Topic").innerHTML;
    var tileDesc = document.getElementById(title+"Desc").innerHTML;
    var tileLink = document.getElementById(title+"Link").innerHTML;
    var onHover = "onmouseover=\"contentSelection('"+title+"Back','"+title+"'); hide('"+title+"Front')\"" /*hide('"+title+"Front')\""*/;
    console.log(onHover);
    var mouseOff ="onmouseleave=\"resetTile('"+title+"')\"";
    console.log(mouseOff);
    var fullTile = "<div id='"+title+"'></div><div id='"+title+"Front' class='tile' style=\"display: block;\"><div class=''tile><a "+onHover+" class='topic'>"+tileTopic+"</a><a "+onHover+"><img class='tileImage' src='"+tileImg+"'></a><a "+onHover+" class='tileText'>"+tileTitle+"</div><div id='"+title+"Back' style=\"display: none;\"><a "+mouseOff+"><div class='tileBack'><center><p><strong>"+tileTitle+"</strong></p>"+tileDesc+"<button class='hintButtonV2' onclick=\"linkTo('"+tileLink+"')\">Start</button></center><br></div></a></div>";
    console.log(fullTile);
    document.getElementById(title).innerHTML = fullTile;
    
}

function resetTile(title)
{
    var tileTitle = document.getElementById(title+"Title").innerHTML;
    var tileImg = document.getElementById(title+"Img").innerHTML;
    var tileTopic = document.getElementById(title+"Topic").innerHTML;
    var tileDesc = document.getElementById(title+"Desc").innerHTML;
    var tileLink = document.getElementById(title+"Link").innerHTML;
    var onHover = "onmouseover=\"contentSelection('"+title+"Back','"+title+"'); hide('"+title+"Front')\"" /*hide('"+title+"Front')\""*/;
    console.log(onHover);
    var mouseOff ="onmouseleave=\"resetTile('"+title+"')\"";
    console.log(mouseOff);
    var fullTile = "<div id='"+title+"'></div><div id='"+title+"Front' class='tile' style=\"display: block;\"><div class=''tile><a "+onHover+" class='topic'>"+tileTopic+"</a><a "+onHover+"><img class='tileImage' src='"+tileImg+"'></a><a "+onHover+" class='tileText'>"+tileTitle+"</div><div id='"+title+"Back' style=\"display: none;\"><a "+mouseOff+"><div class='tileBack'><center><p><strong>"+tileTitle+"</strong></p>"+tileDesc+"<button class='hintButtonV2' onclick=\"linkTo('"+tileLink+"')\">Start</button></center><br></div></a></div>";
    console.log(fullTile);
    document.getElementById(title).innerHTML = fullTile;
}

function linkTo(url) 
{
    window.location.href = url;
}