function deptSelect(dept)
{
    clearContent('tileArea');
    console.log(document.querySelectorAll('.menuTile'));
    /*The below needed the added div of #mainBody due to page generation creating a copy of the relevant language section - duplicating all relevant tiles.*/
    document.querySelectorAll('#mainBody .menuTile').forEach(menuTile => {
        if (menuTile.classList.contains(dept)) {
            moveContent(menuTile.id, 'tileArea');
        }
    });
}
function clearContent(where)
{
    document.getElementById(where).innerHTML = "";
}
function moveContent(whatID, whereID)
{
    document.getElementById(whereID).innerHTML += document.getElementById(whatID).innerHTML;
}
