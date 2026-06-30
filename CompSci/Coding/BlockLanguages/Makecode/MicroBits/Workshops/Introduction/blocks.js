var notch = ""

/*Currently used in workshops for introduction, remote controls, and line following.*/



/*Basic*/
function showNo(number, valueID, where)
/*If just using the standard editValue with a number the valueID can be left blank. The valueID is for when adding other variable/value blocks into the value.*/
{   
    if (number === "variable")
    {
        blockHTML =
        "<div class=\"basicBlock\">\n\
            <p>show number <span id=\""+valueID+"\"></span> &nbsp;&nbsp;\n\
        </div>";
    }
    else
    {
        blockHTML =
        "<div class=\"basicBlock\">\n\
            <p>show number <span class=\"editValue\">&nbsp;"+number+"&nbsp;</span> &nbsp;&nbsp;\n\
        </div>";
    }
    
    updateDiv(blockHTML, where);
}
function showLEDs(a5, b5, c5, d5, e5, a4, b4, c4, d4, e4, a3, b3, c3, d3, e3, a2, b2, c2, d2, e2, a1, b1, c1, d1, e1, where)
{
    blockHTML = 
    "<div class=\"basicBlock\">\n\
        <p>show leds &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</p>\n\
        <div class=\"fiveColumnGrid\" role=\"grid\" aria-label=\"LED display grid\">\n\
            <div class=\"led"+a5+"\" role=\"gridcell\" aria-label=\"LED "+a5+"\"><br></div>\n\
            <div class=\"led"+b5+"\" role=\"gridcell\" aria-label=\"LED "+b5+"\"><br></div>\n\
            <div class=\"led"+c5+"\" role=\"gridcell\" aria-label=\"LED "+c5+"\"><br></div>\n\
            <div class=\"led"+d5+"\" role=\"gridcell\" aria-label=\"LED "+d5+"\"></div>\n\
            <div class=\"led"+e5+"\" role=\"gridcell\" aria-label=\"LED "+e5+"\"></div>\n\
            <div class=\"led"+a4+"\" role=\"gridcell\" aria-label=\"LED "+a4+"\"><br></div>\n\
            <div class=\"led"+b4+"\" role=\"gridcell\" aria-label=\"LED "+b4+"\"></div>\n\
            <div class=\"led"+c4+"\" role=\"gridcell\" aria-label=\"LED "+c4+"\"></div>\n\
            <div class=\"led"+d4+"\" role=\"gridcell\" aria-label=\"LED "+d4+"\"></div>\n\
            <div class=\"led"+e4+"\" role=\"gridcell\" aria-label=\"LED "+e4+"\"></div>\n\
            <div class=\"led"+a3+"\" role=\"gridcell\" aria-label=\"LED "+a3+"\"><br></div>\n\
            <div class=\"led"+b3+"\" role=\"gridcell\" aria-label=\"LED "+b3+"\"></div>\n\
            <div class=\"led"+c3+"\" role=\"gridcell\" aria-label=\"LED "+c3+"\"></div>\n\
            <div class=\"led"+d3+"\" role=\"gridcell\" aria-label=\"LED "+d3+"\"></div>\n\
            <div class=\"led"+e3+"\" role=\"gridcell\" aria-label=\"LED "+e3+"\"></div>\n\
            <div class=\"led"+a2+"\" role=\"gridcell\" aria-label=\"LED "+a2+"\"><br></div>\n\
            <div class=\"led"+b2+"\" role=\"gridcell\" aria-label=\"LED "+b2+"\"></div>\n\
            <div class=\"led"+c2+"\" role=\"gridcell\" aria-label=\"LED "+c2+"\"></div>\n\
            <div class=\"led"+d2+"\" role=\"gridcell\" aria-label=\"LED "+d2+"\"></div>\n\
            <div class=\"led"+e2+"\" role=\"gridcell\" aria-label=\"LED "+e2+"\"></div>\n\
            <div class=\"led"+a1+"\" role=\"gridcell\" aria-label=\"LED "+a1+"\"><br></div>\n\
            <div class=\"led"+b1+"\" role=\"gridcell\" aria-label=\"LED "+b1+"\"></div>\n\
            <div class=\"led"+c1+"\" role=\"gridcell\" aria-label=\"LED "+c1+"\"></div>\n\
            <div class=\"led"+d1+"\" role=\"gridcell\" aria-label=\"LED "+d1+"\"></div>\n\
            <div class=\"led"+e1+"\" role=\"gridcell\" aria-label=\"LED "+e1+"\"></div>\n\
        </div>\n\
        <br>\n\
    </div>";
    updateDiv(blockHTML, where);
}
function showIcon(which, where)
/*Icons are stored as .png images in MicroBits/Icons*/
/*Need to add the rest*/
{
    blockHTML = 
    "<div class=\"basicBlock\">\n\
        <div class=\"twoColumnGrid\">\n\
            <div>\n\
                <br>\n\
                <p>show&nbsp;icon &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</p>\n\
            </div>\n\
            <div>\n\
                <div class=\"basicBorder twoColumnGrid\">\n\
                    <div>\n\
                        <img class=\"iconImg\" src=\"../../Icons/" + which + ".png\" alt=\"" + which + "\" width=\"50vw\">\n\
                    </div>\n\
                    <div>\n\
                        <p>&nbsp; &#9660;</p>\n\
                    </div>\n\
                </div>\n\
            </div>\n\
        </div>\n\
    </div>";
    updateDiv(blockHTML, where);
}
function showString(string, where)
{
    blockHTML =
    "<div class=\"basicBlock\">\n\
    <p>show string <span class=\"editValue\">\""+string+"\"</span></p>\n\
    </div>"
    updateDiv(blockHTML, where);
}
function clearScreen(where)
{
    blockHTML =
    "<div class=\"basicBlock\">\n\
        <p>clear screen &nbsp;</p>\n\
    </div>";
    updateDiv(blockHTML, where);
}
function forever(notchID, notchType, where)
{
    notch = notchID;
    blockHTML = 
    "<div class=\"basicBlock onStart\">\n\
        <p>forever</p>\n\
        <div class=\""+notchType+"Notch\" id=\"" + notch + "\">\n\
        </div>\n\
        <br><br>\n\
    </div>";
    updateDiv(blockHTML, where);
}
function onstart(notchID, notchType, where)
{
    notch = notchID;
    blockHTML = 
    "<div class=\"basicBlock onStart\">\n\
        <p>on start</p>\n\
        <div class=\""+notchType+"Notch\" id=\"" + notch + "\">\n\
        </div>\n\
        <br><br>\n\
    </div>";
    updateDiv(blockHTML, where);
}
function pause(time, where)
{
    blockHTML =
    "<div class=\"basicBlock\">\n\
        <p>pause (ms) <span class=\"editValue\">&nbsp;"+time+"&nbsp;</span> &nbsp;&nbsp;\n\
    </div>";
    updateDiv(blockHTML, where);
}
/*Input*/
function buttonPress(which, notch, notchType, where)
/*for the button input loop. which = A, B or A+B, notch = unique id for blocks to be added to, notchType = empty or white (for background), where = id in which to display.*/
{    
    blockHTML = 
        "<div class=\"inputBlock\">\n\
            <p>on button <span class=\"inputBorder\"> " + which + " &nbsp; &#9660;</span> pressed &nbsp;&nbsp;&nbsp;</p>\n\
            <div class=\""+notchType+"Notch\" id=\"" + notch + "\">\n\
            </div>\n\
            <br>\n\
        </div>";
    updateDiv(blockHTML, where);
    if (notchType === 'empty')
    {
        addHTML = "<br>";
        updateDiv(addHTML, notch);
    }
}
function onShake(movement, notch, notchType, where)
{
    blockHTML =
    "<div class=\"inputBlock\">\n\
        <p>on <span class=\"inputBorder\"> " + movement + " &nbsp; &#9660;</span>&nbsp;&nbsp;&nbsp;</p>\n\
        <div class=\""+notchType+"Notch\" id=\"" + notch + "\">\n\
        </div>\n\
        <br>\n\
    </div>";
    updateDiv(blockHTML, where);
    if (notchType === 'empty')
    {
        addHTML = "<br>";
        updateDiv(addHTML, notch);
    }
}
function onPin(pin, notch, notchType, where)/*To write*/
{

}
function onSound(volume, notch, notchType, where)/*To write*/
{

}
function inputPara(what, where)
{
    if (what === 'A' || what === 'B' || what === 'A+B')
    {
        blockHTML =
        "<span class=\"inputInsert\"> button <span class=\"inputInsertBorder\">"+what+" &nbsp; &#9660;</span> is pressed</span>";

    }
    else if (what === 'P0' || what === 'P1' || what === 'P2')
    {

    }
    else if (what === 'shake' || what === 'logo up' || what === 'logo down' || what === 'screen up' || what === 'screen down' || what === 'tilt left' || what === 'tilt right' || what === 'free fall' || what === '3g' || what === '6g' || what ==='8g')
    {
        blockHTML =
        "<span class=\"inputInsert\"> is <span class=\"inputInsertBorder\">"+what+" &nbsp; &#9660;</span> gesture</span>";
    }
    else if (what === 'logo')
    {

    }
    document.getElementById(where).innerHTML = blockHTML;
}
function inputValue(text, where)
{
    blockHTML =
    "<span class=\"inputVariable\">"+text+"</span>";
    document.getElementById(where).innerHTML = blockHTML;
}
/*Music*/
function soundEffect(sound, length, where)
{
    blockHTML =
    "<div class=\"musicBlock\">\n\
        <p>play <span class=\"musicVariable\">&nbsp;"+sound+" &#9660;</span>&nbsp;<span class=\"musicInsert\">"+length+" &#9660;</span>&nbsp;&nbsp;</p>\n\
    </div>";
    updateDiv(blockHTML, where);
}
/*Led*/
/*Radio*/
function radioGroup(channel, where)
{
    blockHTML =
    "<div class=\"radioBlock\">\n\
    <p>radio set group <span class=\"editValue\">"+channel+"</span> &nbsp;</p>\n\
    </div>"
    updateDiv(blockHTML, where);
}
function radioReceiveNo(variable, notch, notchType, where)
{
    blockHTML =
    "<div class=\"radioBlock\">\n\
        <p>on radio received <span id=\""+variable+"\"></span>&nbsp;&nbsp;</p>\n\
        <div class=\""+notchType+"Notch\" id=\""+notch+"\"></div>\n\
    </div>"
    updateDiv(blockHTML, where)
    if (notchType === 'empty')
    {
        addHTML = "<br>";
        updateDiv(addHTML, notch);
    }
}
function radioSendNo(number, where)
{
    blockHTML =
    "<div class=\"radioBlock\">\n\
    <p>radio send number <span class=\"editValue\">"+number+"</span> &nbsp;</p>\n\
    </div>"
    updateDiv(blockHTML, where);
}
/*Loops*/
function repeat(value, notch, notchType, where)
{
    blockHTML =
    "<div class=\"loopBlock\">\n\
        <p>repeat <span class=\"editValue\">&nbsp;"+value+"&nbsp;</span> times &nbsp;&nbsp;&nbsp;\n\
        <br>\n\
        do</p>\n\
        <div class=\""+notchType+"Notch\" id=\""+notch+"\"></div>\n\
        <br>\n\
    </div>";
    updateDiv(blockHTML, where);
}
/*Logic*/
function ifStatement(parameter, notch, notchType, extID, where)
/*The extID is a div where you can add either the expansion symbol or else if / else statements. To leave as just an if statement - use extID = 'noExt' (still to test)*/
{
    blockHTML =
    "<div class=\"logicBlock\">\n\
        <p>if <span id=\""+parameter+"\"></span> then &nbsp;&nbsp;&nbsp;</p>\n\
        <div class=\""+notchType+"Notch\" id=\"" + notch + "\">\n\
        </div>\n\
        <div id=\""+extID+"\"></div>\n\
    </div>";
    updateDiv(blockHTML, where);
    if (notchType === 'empty')
    {
        addHTML = "<br>";
        updateDiv(addHTML, notch);
    }
    if (extID === 'noExt')
    {
        addHTML = "&oplus;";
        updateDiv(addHTML, extID)
    }
}
function elseif(parameter, notch, notchType, where)
/*else if statements need adding to an if statement's extID (where). parameter = unique ID for insertion.*/
{
    blockHTML = 
    "<p>else if <span id=\""+parameter+"\"></span> then &nbsp;</p>\n\
    <div class=\""+notchType+"Notch\" id=\"" + notch + "\"></div>"
    updateDiv(blockHTML, where);
    if (notchType === 'empty')
    {
        addHTML = "<br>";
        updateDiv(addHTML, notch);
    }
}
function elseStatement(notch, notchType, where)
/*Else statements to be added to extID of if statement (where). Automatically adds the expansion symbol*/
{
    blockHTML =
    "<p>else</p>\n\
    <div class=\""+notchType+"Notch\" id=\"" + notch + "\"></div>\n\
    &oplus;"
    updateDiv(blockHTML, where);
    if (notchType === 'empty')
    {
        addHTML = "<br>";
        updateDiv(addHTML, notch);
    }
}
function logicPara(what, where)
/*Cannot use unicode as a parameter - so use <=, >=, !=*/
{
    if (what === '=' || what === '<' || what ==='>' || what === 'and' || what === 'or' || what === '<=' || what === '>=' || what === '!=')
    {
        if (what === '<=')
        {
            text = "&le;";
        }
        else if (what === '>=')
        {
            text = "&ge;";
        }
        else if (what === '!=')
        {
            text = "&ne;";
        }
        else{
            text = what;
        }
        blockHTML =
        "<span class=\"logicInsert\">&nbsp;<span id=\""+where+"a\"></span>&nbsp;<span class=\"logicInsertBorder\">"+text+" &nbsp; &#9660;</span>&nbsp;<span id=\""+where+"b\"></span></span>";
    }
    
    document.getElementById(where).innerHTML = blockHTML;
}
/*Variables*/
function setVariable(name, valueID, where)
{
    blockHTML =
    "<div class=\"variableBlock\">\n\
        <p>set <span class=\"variableInsertBorder\">"+ name +" &#9660;</span> to <span id=\""+valueID+"\"></span> &nbsp; &nbsp;</p>\n\
    </div>";
    updateDiv(blockHTML, where);
}
function variable(text, where)
{
    blockHTML =
    "<span class=\"variableInsert\">"+text+"</span>";
    document.getElementById(where).innerHTML = blockHTML;
}
/*Math*/
/*General*/
function editValue(content, where)
/*For adding the white editable value boxes to known locations*/
{
    blockHTML =
    "<span class=\"editValue\">&nbsp;"+content+"&nbsp;</span>";
    document.getElementById(where).innerHTML = blockHTML;
}
function parameter(type, what, where)
{
    if (type === 'input' && what === 'buttonA')
    {
        text = "on button <span class=\"inputInsertBorder\">A &nbsp; &#9660;</span> pressed &nbsp;";
    }
    else if (type === 'gameController' && what === 'buttonP8')
    {
        text = "button <span class=\""+type+"InsertBorder\">Joypad Up (P8)</span> is pressed"
    }
    else if (type === 'gameController' && what === 'buttonP14')
    {
        text = "button <span class=\""+type+"InsertBorder\">Joypad Down (P14)</span> is pressed"
    }
    else if (type === 'logic' && what === 'equals')
    {
        text = "<span id="+where+"a></span>&nbsp;<span class=\"logicInsertBorder\">&nbsp; = &nbsp; &#9660; &nbsp;</span>&nbsp; <span id="+where+"b></span>"
    }
    else
    {
        type+"Para"(what, where);
    }
    blockHTML =
    "<span class=\""+type+"Insert\">"+text+"</span>";
    document.getElementById(where).innerHTML = blockHTML;
}
function commentBox(content, where)
/*used in empty notches to give hints/tips/pointers*/
{
    blockHTML =
    "<br>\n\
    <div class=\"commentBox\">\n\
        <p>"+ content +"</p>\n\
    </div>\n\
    <br>";
    updateDiv(blockHTML, where);
}
/*Advanced*/
/*Extensions*/
/*Maqueen Extension Blocks*/
function maQv4motor(which, dir, speed, where)
{
    blockHTML =
    "<div class=\"maQv4Block\">\n\
        <p>motor <span class=\"maQv4InsertBorder\">"+which+" &#9660;</span> move <span class=\"maQv4InsertBorder\">"+dir+" &#9660;</span> at speed <span class=\"editValue\">&nbsp; "+speed+" &nbsp;</span>&nbsp;&nbsp;</p>\n\
    </div>";
    updateDiv(blockHTML, where);
}
function maQv4motorStop(which, where)
{
    blockHTML =
    "<div class=\"maQv4Block\">\n\
        <p>motor <span class=\"maQv4InsertBorder\">"+which+" &#9660;</span> stop &nbsp;&nbsp;</p>\n\
    </div>";
    updateDiv(blockHTML, where);
}
/*Maqueen Plus Extension Blocks*/
function maqueenPlusMotorSpeed(which, dir, speed, where)
{
    blockHTML =
    "<div class=\"maQPlusBlock\">\n\
        <p>set <span class=\"maQPlusInsertBorder\">"+ which +" &#9660;</span> motor direction <span class=\"maQPlusInsertBorder\">"+ dir +" &#9660;</span> speed <span class=\"editValue\">"+speed+"</span> &nbsp; &nbsp;</p>\n\
    </div>";
    updateDiv(blockHTML, where);
}
function maqueenPlusMotorStop(which, where)
{
    blockHTML =
    "<div class=\"maQPlusBlock\">\n\
        <p>set <span class=\"maQPlusInsertBorder\">"+ which +" &#9660;</span> motor stop &nbsp; &nbsp;</p>\n\
    </div>";
    updateDiv(blockHTML, where);
}
function maqueenPlusUSValue(where)
/*No changing the pins for this block as pre-set by robot design.*/
{
    blockHTML =
    "<span class=\"maQPlusVariable\">set ultrasonic sensor TRIG pin <span class=\"maQPlusInsertBorder\">P13 &#9660</span> ECHO pin <span class=\"maQPlusInsertBorder\">P14 &#9660</span> read data unit:cm</span>";
    document.getElementById(where).innerHTML = blockHTML;
}
function maqueenPlusValue (type, what, where)
{
    if (type === 'line')
    {
        blockHTML =
        "<span class=\"maQPlusVariable\">read line sensor <span class=\"maQPlusInsertBorder\">"+what+" &#9660;</span> state</span>";
    }
    document.getElementById(where).innerHTML = blockHTML;
}


