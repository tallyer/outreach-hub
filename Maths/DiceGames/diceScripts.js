var redDiceArray = [4, 4, 4, 9, 4, 4];
var greenDiceArray = [5, 5, 5, 0, 5, 5];
var blueDiceArray = [2, 7, 2, 7, 2, 7];
var yellowDiceArray = [3, 3, 8, 8, 3, 3];
var purpleDiceArray = [6, 6, 1, 1, 6, 6];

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

function rollDice(type)
{
    var idName = type + "Result";
    if (type === 'red')
    {
        document.getElementById(idName).innerHTML = randomSelect(redDiceArray);
    }
    else if (type === 'green')
    {
        document.getElementById(idName).innerHTML = randomSelect(greenDiceArray);
    }
    else if (type === 'blue')
    {
        document.getElementById(idName).innerHTML = randomSelect(blueDiceArray);
    }
    else if (type === 'yellow')
    {
        document.getElementById(idName).innerHTML = randomSelect(yellowDiceArray);
    }
    else if (type === 'purple')
    {
        document.getElementById(idName).innerHTML = randomSelect(purpleDiceArray);
    }
    else if (type === 'all')
    {
        rollDice('red');
        rollDice('green');
        rollDice('blue');
        rollDice('yellow');
        rollDice('purple');
    }
    else if (type === '2d6')
    {
        var first = diceRoll(6);
        var second = diceRoll(6);
        document.getElementById('2d6').innerHTML = first + second;
       
    }
    else if (type === '1d12')
    {
        document.getElementById('d12').innerHTML = diceRoll(12);
    }
    else if (type === 'both')
    {
        rollDice('2d6');
        rollDice('1d12');
    }
}

function roll2Dice(type)
{
    var divOne = type + "One";
    var divTwo = type + "Two";
    var divTotal = type + "Total";
    if (type === 'red')
    {
        var rollOne = randomSelect(redDiceArray);
        var rollTwo = randomSelect(redDiceArray);
        var rollTotal = rollOne + rollTwo;
        document.getElementById(divOne).innerHTML = rollOne;
        document.getElementById(divTwo).innerHTML = rollTwo;
        document.getElementById(divTotal).innerHTML = "Dice Total: " + rollTotal;
    }
    else if (type === 'green')
    {
        var rollOne = randomSelect(greenDiceArray);
        var rollTwo = randomSelect(greenDiceArray);
        var rollTotal = rollOne + rollTwo;
        document.getElementById(divOne).innerHTML = rollOne;
        document.getElementById(divTwo).innerHTML = rollTwo;
        document.getElementById(divTotal).innerHTML = "Dice Total: " + rollTotal;
    }
    else if (type === 'blue')
    {
        var rollOne = randomSelect(blueDiceArray);
        var rollTwo = randomSelect(blueDiceArray);
        var rollTotal = rollOne + rollTwo;
        document.getElementById(divOne).innerHTML = rollOne;
        document.getElementById(divTwo).innerHTML = rollTwo;
        document.getElementById(divTotal).innerHTML = "Dice Total: " + rollTotal;
    }
    else if (type === 'yellow')
    {
        var rollOne = randomSelect(yellowDiceArray);
        var rollTwo = randomSelect(yellowDiceArray);
        var rollTotal = rollOne + rollTwo;
        document.getElementById(divOne).innerHTML = rollOne;
        document.getElementById(divTwo).innerHTML = rollTwo;
        document.getElementById(divTotal).innerHTML = "Dice Total: " + rollTotal;
    }
    else if (type === 'purple')
    {
        var rollOne = randomSelect(purpleDiceArray);
        var rollTwo = randomSelect(purpleDiceArray);
        var rollTotal = rollOne + rollTwo;
        document.getElementById(divOne).innerHTML = rollOne;
        document.getElementById(divTwo).innerHTML = rollTwo;
        document.getElementById(divTotal).innerHTML = "Dice Total: " + rollTotal;
    }
    else if (type === 'all')
    {
        roll2Dice('red');
        roll2Dice('green');
        roll2Dice('blue');
        roll2Dice('yellow');
        roll2Dice('purple');
    }
}