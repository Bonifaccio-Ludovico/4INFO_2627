const tabella = document.querySelector("table");
const inputCognome = document.getElementById("cognome");
const inputNome = document.getElementById("nome");
const inputIndirizzo = document.getElementById("indirizzo");
const inputTelefono = document.getElementById("telefono");

const btnCerca = document.getElementById("btn-cerca");
const btnSalva = document.getElementById("btn-salva");

let rigaSelezionata = null;

function svuotaCampi() {
    inputCognome.value = "";
    inputNome.value = "";
    inputIndirizzo.value = "";
    inputTelefono.value = "";
    rigaSelezionata = null;
}

function rimuoviContatto(pulsante) {
    const riga = pulsante.parentElement.parentElement;
    if (riga === rigaSelezionata) {
        svuotaCampi();
    }
    riga.remove();
}

const pulsantiRimuoviIniziali = document.querySelectorAll(".btn-rimuovi");
for (let i = 0; i < pulsantiRimuoviIniziali.length; i++) {
    pulsantiRimuoviIniziali[i].onclick = function() {
        rimuoviContatto(this);
    };
}

btnCerca.onclick = function() {
    const cognome = inputCognome.value.trim().toLowerCase();
    const telefono = inputTelefono.value.trim();

    if (cognome === "" && telefono === "") {
        alert("Inserisci un cognome o un numero di telefono da cercare.");
        return;
    }

    const righe = tabella.rows;
    let trovato = false;

    for (let i = 2; i < righe.length; i++) {
        const celle = righe[i].cells;
        const cognomeRiga = celle[0].innerText.toLowerCase();
        const telefonoRiga = celle[3].innerText;

        if ((cognome !== "" && cognomeRiga === cognome) || (telefono !== "" && telefonoRiga === telefono)) {
            inputCognome.value = celle[0].innerText;
            inputNome.value = celle[1].innerText;
            inputIndirizzo.value = celle[2].innerText;
            inputTelefono.value = celle[3].innerText;

            rigaSelezionata = righe[i];
            trovato = true;
            break;
        }
    }

    if (!trovato) {
        alert("Contatto non trovato.");
        rigaSelezionata = null;
    }
};

btnSalva.onclick = function() {
    const cognome = inputCognome.value.trim();
    const nome = inputNome.value.trim();
    const indirizzo = inputIndirizzo.value.trim();
    const telefono = inputTelefono.value.trim();

    if (cognome === "" || nome === "" || indirizzo === "" || telefono === "") {
        alert("Compila tutti i campi prima di salvare!");
        return;
    }

    if (rigaSelezionata !== null) {
        const celle = rigaSelezionata.cells;
        celle[0].innerText = cognome;
        celle[1].innerText = nome;
        celle[2].innerText = indirizzo;
        celle[3].innerText = telefono;
    } else {
        const nuovaRiga = tabella.insertRow(-1);
        nuovaRiga.insertCell(0).innerText = cognome;
        nuovaRiga.insertCell(1).innerText = nome;
        nuovaRiga.insertCell(2).innerText = indirizzo;
        nuovaRiga.insertCell(3).innerText = telefono;

        const cellaAzioni = nuovaRiga.insertCell(4);
        cellaAzioni.colSpan = 2;

        const nuovoBtn = document.createElement("button");
        nuovoBtn.innerText = "Rimuovi";
        nuovoBtn.onclick = function() {
            rimuoviContatto(this);
        };
        cellaAzioni.appendChild(nuovoBtn);
    }

    svuotaCampi();
};
