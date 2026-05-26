console.log('Script exo2.js loaded');

const btnExo2 = document.getElementById("btnExo2");
const inputPrimeCount = document.getElementById("inputPrimeCount");
const exo2Ul = document.getElementById("exo2Ul");

if(!btnExo2)
    throw Error("no button btnExo2!");

if(!inputPrimeCount)
    throw Error("no input inputPrimeCount!");

if(!exo2Ul)
    throw Error("no <ul> exo2Ul!");

btnExo2.addEventListener('click', function() {
    let number = inputPrimeCount.value;

    if(number === '')
    {
        alert("Aucune valeur définie!");
        inputPrimeCount.focus();
        return;
    }

    number = Number(number);

    if(isNaN(number))
    {
        alert("Ce n'est pas un nombre!");
        inputTableValue.focus();
        return;
    }

    const primes = [];

    const addLi = function(value){
        primes.push(value);
        const li = document.createElement("li");
        li.innerText = value;

        exo2Ul.appendChild(li);
    };
    
    exo2Ul.innerHTML = "";
    number = Math.abs(Math.floor(number));    

    for(let count = 0, value = 2; count < number; value++)
    {
        const sqrt = Math.floor(Math.sqrt(value))
        let found = false;

        for(let index = 0; !found && sqrt > 1 && primes[index] <= sqrt; index++)
        {
            if(value % primes[index] == 0)
                found = true;
        }

        if(!found)
        {
            primes.push(value);
            addLi(value);
            count++;
        }
    }
});

