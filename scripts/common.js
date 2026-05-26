
const chiffres = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

function convertToBase(decimalNumber, base)
{
    const modulos = [];

    while(decimalNumber !== 0)
    {
        modulos.unshift(decimalNumber % base);
        decimalNumber = Math.floor(decimalNumber / base);
    }

    return modulos.map(modulo => chiffres[modulo]).join('');
}

function convertToBase10(value, base)
{
    console.log(`value : ${value} - base : ${base}`);
    const modulos = [];

    if(value.toUpperCase().split('').some(c => chiffres.indexOf(c) >= base || chiffres.indexOf(c) === -1))
        throw Error("Le chiffre n'est pas valide selon la base sélectionnée");

    let power = 0;
    let total = 0;

    for (const char of value) {
        modulos.unshift(chiffres.indexOf(char));
    }

    modulos.forEach(modulo => total += Math.pow(base, power++) * modulo);

    return total;
}
