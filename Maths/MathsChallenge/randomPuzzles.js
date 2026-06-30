var ks2 = ['ks2.1', 'ks2.2', 'ks2.3', 'ks2.4', 'ks2.5', 'ks2.6'];
var ks3 = ['ks3.1', 'ks3.2', 'ks3.3', 'ks3.4', 'ks3.5', 'ks3.6', 'ks3.7', 'ks3.8', 'ks3.9'];
var gcse = ['gcse.1', 'gcse.2'];
var alevel = ['a.1'];
var uni = [];

function randomSelect(arr)
{
    const randomIndex = Math.floor(Math.random() * arr.length);
    return arr[randomIndex];
}

function diceRoll(sides) 
{
    const randomRoll = (Math.floor(Math.random() * sides)) + 1;
    return randomRoll;
}

function randomPuzzle(level)
{
    var pickArray = diceRoll(level);
    if (pickArray === 1)
    {
        var puzzle = randomSelect(ks2);
    }
    else if (pickArray === 2)
    {
        var puzzle = randomSelect(ks3);
    }
    else if (pickArray === 3)
    {
        var puzzle = randomSelect(gcse);
    }
    else if (pickArray === 4)
    {
        var puzzle = randomSelect(alevel);
    }
    else if (pickArray === 5)
    {
        var puzzle = randomSelect(uni);
    }
    console.log(puzzle);
    contentSelection(puzzle, 'current');
}