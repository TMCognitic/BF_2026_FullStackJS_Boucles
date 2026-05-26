console.log('Script exo1.js loaded');

const btnExo1 = document.getElementById("btnExo1");
const inputTableValue = document.getElementById("inputTableValue");
const exo1TBody = document.getElementById("exo1TBody");

if(!btnExo1)
    throw Error("no button btnExo1!");

if(!inputTableValue)
    throw Error("no input inputTableValue!");

if(!exo1TBody)
    throw Error("no table body exo1TBody!");

btnExo1.addEventListener('click', function() {
    let tableChoice = inputTableValue.value;

    const addHeader = function(tableValue){
        const tr = document.createElement('tr');
        const td = document.createElement('td');
        td.setAttribute('colspan', 2);

        const h2 = document.createElement("h2");
        h2.innerText = `Table de multiplication de ${tableValue}`;
        td.appendChild(h2);
        tr.appendChild(td);
        exo1TBody.appendChild(tr);
    }

    const addLine = function(x, y){
        const tr = document.createElement('tr');
        const tdCalcul = document.createElement('td');
        tdCalcul.innerText = `${x} x ${y} =`
        const tdResult = document.createElement('td');
        tdResult.innerText = `${x * y}`

        tr.appendChild(tdCalcul);
        tr.appendChild(tdResult);
        exo1TBody.appendChild(tr);
    }

    if(tableChoice === '')
    {
        alert("Aucune table définie!");
        inputTableValue.focus();
        return;
    }

    tableChoice = Number(tableChoice);

    if(isNaN(tableChoice))
    {
        alert("Ce n'est pas un nombre!");
        inputTableValue.focus();
        return;
    }

    exo1TBody.innerHTML = "";

    let table = Math.abs(Math.floor(tableChoice));

    addHeader(table);

    for (let index = 0; index < 30; index++) {
        addLine(table, index + 1);        
    }
});

