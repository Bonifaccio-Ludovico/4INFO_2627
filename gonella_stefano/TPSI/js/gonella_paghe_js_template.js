window.onload = function () {
    const icone = document.getElementsByClassName("icon");
    const tastoAggiungi = icone[0];
    const tastoTotale = icone[1];
    const tastoMedia = icone[2];

    const mesiInglese = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    tastoAggiungi.onclick = function () {
        const dipartimento = document.getElementById("dipartimento").value;
        const cognome = document.getElementById("cognome").value;
        const nome = document.getElementById("nome").value;
        const mese = document.getElementById("mese").value;
        const importo = document.getElementById("importo").value;

        if (dipartimento == "" || cognome == "" || nome == "" || mese == "" || importo == "") {
            alert("Compila tutti i campi!");
            return;
        }

        if (Number(importo) < 500) {
            alert("L'importo deve essere almeno 500 €");
            return;
        }

        const partiData = mese.split("-");
        const anno = partiData[0];
        const numeroMese = Number(partiData[1]) - 1;
        const meseFormattato = mesiInglese[numeroMese] + " " + anno;

        const tabella = document.getElementById("paghe");
        const posizioneInserimento = tabella.rows.length - 6;

        const nuovaRiga = tabella.insertRow(posizioneInserimento);
        const cella1 = nuovaRiga.insertCell(0);
        const cella2 = nuovaRiga.insertCell(1);
        const cella3 = nuovaRiga.insertCell(2);
        const cella4 = nuovaRiga.insertCell(3);
        const cella5 = nuovaRiga.insertCell(4);

        cella1.innerHTML = dipartimento;
        cella2.innerHTML = cognome;
        cella3.innerHTML = nome;
        cella4.innerHTML = meseFormattato;
        cella5.innerHTML = importo + " €";
        cella5.className = "importo";

        console.log("Riga aggiunta:", cognome, nome, importo);

        document.getElementById("dipartimento").value = "";
        document.getElementById("cognome").value = "";
        document.getElementById("nome").value = "";
        document.getElementById("mese").value = "";
        document.getElementById("importo").value = "";
    };

    tastoTotale.onclick = function () {
        const somma = calcolaSomma();
        const tabella = document.getElementById("paghe");
        const rigaTotale = tabella.rows[tabella.rows.length - 5];
        rigaTotale.cells[1].innerHTML = somma + " €";
        console.log("Totale calcolato:", somma);
    };

    tastoMedia.onclick = function () {
        const somma = calcolaSomma();
        const tabella = document.getElementById("paghe");
        const numeroDipendenti = tabella.rows.length - 8;
        const media = Math.round(somma / numeroDipendenti);
        const rigaMedia = tabella.rows[tabella.rows.length - 2];
        rigaMedia.cells[1].innerHTML = media + " €";
        console.log("Media calcolata:", media);
    };

    function calcolaSomma() {
        const tabella = document.getElementById("paghe");
        var somma = 0;

        for (var i = 2; i < tabella.rows.length - 6; i++) {
            const testoCella = tabella.rows[i].cells[4].innerHTML;
            const numero = parseFloat(testoCella);
            somma = somma + numero;
        }
        return somma;
    }
};
