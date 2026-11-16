/*for use in menus such as the Puzzles page*/
/*items are 'tagged' using classnames*/
/*button ids match classnames with addition of Button (ie tag1 has tag1Button) - this allows identification for CSS*/


function singleFilter(tag1, what, where)
/*tag1 = classname you're filtering for*/
/*what = shared classname of what you're filtering through eg 'menuTile'*/
/*where = id you want to show results in*/
{
    document.querySelectorAll(`.selectedButton`).forEach(el => {
        el.classList.remove('selectedButton');
    });
    document.getElementById(tag1+"Button").classList.add("selectedButton");
    document.getElementById(tag1+"AllButton").classList.add("selectedButton");
    clearContent(where);
    document.querySelectorAll(`#mainBody .${what}`).forEach(what => {
        if (what.classList.contains(tag1)) {
            moveContent(what.id, where);
        }
    }); 
}

function doubleFilter(tag1, tag2, what, where)
/*tag1 and tag2 = classnames you're filtering for*/
/*what = shared classname of what you're filtering through eg 'menuTile'*/
/*where = id you want to show results in*/
{
    document.querySelectorAll(`.selectedButton`).forEach(el => {
        el.classList.remove('selectedButton');
    });
    document.getElementById(tag1+"Button").classList.add("selectedButton");
    document.getElementById(tag1+tag2+"Button").classList.add("selectedButton");
    clearContent(where);
    document.querySelectorAll(`#mainBody .${what}`).forEach(what => {
        if (what.classList.contains(tag1) && what.classList.contains(tag2)) {
            moveContent(what.id, where);
        }
    }); 
}

function topicMenu(classname, chosen, where)
/*This function ensures only the wanted sub-menu is visible*/
/*classname = the classname shared by all topic menus to scan for visible ones*/
/*chosen = which id you want visible*/
/*id of div where all topic menus contained for query*/
{
    document.querySelectorAll(`#${where} .${classname}`).forEach(el => {
        el.style.display = 'none';
    });
    show(chosen);
}