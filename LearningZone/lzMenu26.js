function deptSelect(dept)
{
    clearContent('tileArea');
    document.querySelectorAll('.menuTile').forEach(menuTile => {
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
