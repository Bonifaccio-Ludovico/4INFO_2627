const utente = {
  nome: "Giulia",
  cognome: "Rossi",
  eta: 22,
  citta: "Milano"
};

const chiavi = Object.keys(utente);

for (let i = 0; i < chiavi.length; i++) {
  const chiave = chiavi[i];
  const valore = utente[chiave];
  console.log(`${chiave}: ${valore}`);
}