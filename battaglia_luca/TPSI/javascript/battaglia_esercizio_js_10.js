const utente = {
  nome: "Luca",
  cognome: "Rossi",
  eta: 25,
  citta: "Torino"
};

const chiavi = Object.keys(utente);

for (let i = 0; i < chiavi.length; i++) {
    const chiave = chiavi[i];
    console.log(`${chiave}: ${utente[chiave]}`);
}

