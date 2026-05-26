console.log('Script exoBonus.js loaded');

/*
<div>
    <div class="container">
        <h1>Convertisseur de base x à base y</h1>
    </div>
    <div class="container">
        <label for="baseFromNumber">Quel nombre voulez-vous convertir? :</label>
        <input type="text" id="baseFromNumber" name="baseFromNumber" />
    </div>
    <div class="container">
        <label for="exo6BaseFromSelect">De quelle base? :</label>
        <select id="exo6BaseFromSelect">
            
        </select>
    </div>
    <div class="container">
        <label for="exo6BaseToSelect">A quelle base? :</label>
        <select id="exo6BaseToSelect">
            
        </select>
    </div>
    <div class="container">
        <button id="btnExo6">Lancer</button>
    </div>        
    <div class="container">
        <input id="exo6Result" readonly />
    </div>
</div>
*/

const btnExo6 = document.getElementById("btnExo6");
const exo6BaseFromSelect = document.getElementById("exo6BaseFromSelect");
const exo6BaseToSelect = document.getElementById("exo6BaseToSelect");
const baseFromNumber = document.getElementById("baseFromNumber");
const exo6Result = document.getElementById("exo6Result");

if(!btnExo6)
    throw Error("no btnExo6!");

if(!exo6BaseFromSelect)
    throw Error("no exo6BaseFromSelect!");

if(!exo6BaseToSelect)
    throw Error("no exo6BaseToSelect!");

if(!baseFromNumber)
    throw Error("no baseFromNumber!");

if(!exo6Result)
    throw Error("no exo6Result!");

for (let index = 2; index < 37; index++) {
    const option = document.createElement('option');
    option.setAttribute('value', index);
    option.innerText = `base ${index}`;
    
    exo6BaseFromSelect.appendChild(option);
}

for (let index = 2; index < 37; index++) {
    const option = document.createElement('option');
    option.setAttribute('value', index);
    option.innerText = `base ${index}`;
    
    exo6BaseToSelect.appendChild(option);
}

btnExo6.addEventListener('click', function() {

    let number = baseFromNumber.value;

    if(number === '')
    {
        alert("Aucune valeur définie!");
        baseFromNumber.focus();
        return;
    }
        
    const fromBase = Number(exo6BaseFromSelect.value);
    if(!fromBase)
    {
        throw error("pas de base de départ valide!");
    }

    const toBase = Number(exo6BaseToSelect.value);
    if(!toBase)
    {
        throw error("pas de base de destination valide!");
    }

    base10Value = convertToBase10(number, fromBase);
    exo6Result.value = convertToBase(base10Value, toBase);
});

