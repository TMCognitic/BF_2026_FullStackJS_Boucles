console.log('Script exo5.js loaded');

/*
<div>
        <div class="container">
            <h1>Addition Old School</h1>
        </div>
        <div class="container">
            <label for="AddNombre1">Valeur 1 :</label>
            <input type="text" id="AddNombre1" name="AddNombre1" />
        </div>
        <div class="container">
            <label for="AddNombre2">Valeur 2 :</label>
            <input type="text" id="AddNombre2" name="AddNombre2" />
        </div>
        <div class="container">
            <button id="btnExo5">Lancer</button>
        </div>        
        <div class="container">
            <input id="exo5Result" readonly />
        </div>
    </div>
*/

const btnExo5 = document.getElementById("btnExo5");
const AddNombre1 = document.getElementById("AddNombre1");
const AddNombre2 = document.getElementById("AddNombre2");
const exo5Result = document.getElementById("exo5Result");

if(!btnExo5)
    throw Error("no btnExo5!");

if(!AddNombre1)
    throw Error("no AddNombre1!");

if(!AddNombre2)
    throw Error("no AddNombre2!");

if(!exo5Result)
    throw Error("no exo5Result!");

btnExo5.addEventListener('click', function() {
    let number1 = AddNombre1.value;
    let number2 = AddNombre2.value;

    if(number1 === '')
    {
        alert("Aucune valeur 1 définie!");
        AddNombre1.focus();
        return;
    }

    number1 = parseInt(number1);
    if(isNaN(number1))
    {
        alert("Ce n'est pas un nombre!");
        AddNombre1.focus();
        return;
    }

    if(number2 === '')
    {
        alert("Aucune valeur 2 définie!");
        AddNombre2.focus();
        return;
    }

    number2 = parseInt(number2);
    if(isNaN(number2))
    {
        alert("Ce n'est pas un nombre!");
        AddNombre2.focus();
        return;
    }
        
    number1 = `${number1}`.split('');
    number2 = `${number2}`.split('');

    let report = 0;
    let result = [];
    while(number1.length > 0 || number2.length > 0)
    {
        const chiffre1 = number1.length === 0 ? 0 : parseInt(number1.pop());
        const chiffre2 = number2.length === 0 ? 0 : parseInt(number2.pop());

        console.log(`${chiffre1} + ${chiffre2} + ${report}`);
        

        const addition = chiffre1 + chiffre2 + report;

        result.unshift(addition % 10);
        report = Math.floor(addition / 10);
    }

    if(report)
        result.unshift(report);

    console.log(result);


    exo5Result.value = result.join('');
});

