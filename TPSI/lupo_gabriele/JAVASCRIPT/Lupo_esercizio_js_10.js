let utente = {
    nome: "Mario",
    cognome: "Rossi",
};

let chiavi = Object.keys(utente);

for(let i = 0; i < chiavi.length; i++) {
    console.log(`La chiave ${chiavi[i]} ha valore ${utente[chiavi[i]]}`)
};