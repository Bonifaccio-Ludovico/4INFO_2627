function aggiungiTodo() {
    let input = document.getElementById("todo-input");
    let select = document.getElementById("priority-select");
    let ul = document.getElementById("todo-list");

    let testo = input.value;
    let priorita = select.value;

    // Controllo campi vuoti o solo spazi con ciclo for
    let soloSpazi = true;
    for (let i = 0; i < testo.length; i++) {
        if (testo[i] !== " ") {
            soloSpazi = false;
        }
    }

    if (testo === "" || soloSpazi === true || priorita === "") {
        alert("Attenzione: compila tutti i campi prima di inserire un ToDo!");
        console.log("Errore: campi mancanti");
        return;
    }

    // Creazione <li>
    let li = document.createElement("li");
    li.classList.add("todo-item");

    // Creazione <span> per il testo
    let spanTesto = document.createElement("span");
    spanTesto.classList.add("todo-text");
    spanTesto.innerText = testo;

    // Contenitore icone
    let divAzioni = document.createElement("div");
    divAzioni.classList.add("todo-actions");

    // 1. Icona Priorità (Material Icons)
    let iconaPriorita = document.createElement("span");
    iconaPriorita.classList.add("material-icons");

    if (priorita === "alta") {
        iconaPriorita.innerText = "arrow_upward";
        iconaPriorita.classList.add("priority-alta");
    } else if (priorita === "media") {
        iconaPriorita.innerText = "arrow_forward";
        iconaPriorita.classList.add("priority-media");
    } else {
        iconaPriorita.innerText = "arrow_downward";
        iconaPriorita.classList.add("priority-bassa");
    }

    // 2. Icona Completa/Attivo (Icona 2)
    let btnCompleta = document.createElement("button");
    btnCompleta.type = "button";
    btnCompleta.classList.add("action-btn");
    btnCompleta.innerHTML = '<span class="material-icons">done_all</span>';
    
    btnCompleta.onclick = function() {
        if (spanTesto.classList.contains("completed")) {
            spanTesto.classList.remove("completed");
            console.log("ToDo attivo: " + testo);
        } else {
            spanTesto.classList.add("completed");
            console.log("ToDo completato: " + testo);
        }
    };

    // 3. Icona Rimuovi (Icona 3)
    let btnElimina = document.createElement("button");
    btnElimina.type = "button";
    btnElimina.classList.add("action-btn");
    btnElimina.innerHTML = '<span class="material-icons">delete</span>';

    btnElimina.onclick = function() {
        ul.removeChild(li);
        console.log("ToDo eliminato: " + testo);
    };

    // Assemblaggio elementi
    divAzioni.appendChild(iconaPriorita);
    divAzioni.appendChild(btnCompleta);
    divAzioni.appendChild(btnElimina);

    li.appendChild(spanTesto);
    li.appendChild(divAzioni);

    ul.appendChild(li);

    console.log("Aggiunto: " + testo + " (" + priorita + ")");

    // Svuota il campo input
    input.value = "";
}
