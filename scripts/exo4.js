console.log('Script exo4.js loaded');

const btnExo4 = document.getElementById("btnExo4");
const exo4BaseSelect = document.getElementById("exo4BaseSelect");
const baseXNumber = document.getElementById("baseXNumber");
const exo4Result = document.getElementById("exo4Result");

if(!btnExo4)
    throw Error("no btnExo4!");

if(!exo4BaseSelect)
    throw Error("no exo4BaseSelect!");

if(!baseXNumber)
    throw Error("no baseXNumber!");

if(!exo4Result)
    throw Error("no exo4Result!");

btnExo4.addEventListener('click', function() {
    let number = baseXNumber.value;

    if(number === '')
    {
        alert("Aucune valeur définie!");
        baseXNumber.focus();
        return;
    }
        
    base = Number(exo4BaseSelect.value);
    if(!base)
    {
        throw error("pas de base valide!");
    }

    exo4Result.value = convertToBase10(number, base);
});

