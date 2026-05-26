console.log('Script exo3.js loaded');

const btnExo3 = document.getElementById("btnExo3");
const exo3BaseSelect = document.getElementById("exo3BaseSelect");
const base10Number = document.getElementById("base10Number");
const exo3Result = document.getElementById("exo3Result");

if(!btnExo3)
    throw Error("no btnExo3!");

if(!exo3BaseSelect)
    throw Error("no exo3BaseSelect!");

if(!base10Number)
    throw Error("no base10Number!");

if(!exo3Result)
    throw Error("no exo3Result!");

btnExo3.addEventListener('click', function() {
    let number = base10Number.value;

    if(number === '')
    {
        alert("Aucune valeur définie!");
        base10Number.focus();
        return;
    }

    number = Number(number);
    
    if(isNaN(number))
    {
        alert("Ce n'est pas un nombre!");
        base10Number.focus();
        return;
    }
        
    base = Number(exo3BaseSelect.value);
    if(!base)
    {
        throw error("pas de base valide!");
    }

    exo3Result.value = convertToBase(number, base);
});

