const utente = {
    nome: "Mario",
    cognome: "Rossi"
}

for (let i=0; i <Object.keys(utente).length;i++){
    console.log(`in utente c'è: ${Object.keys(utente)[i]}`);
}