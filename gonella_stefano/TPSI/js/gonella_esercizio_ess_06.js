function add_studente() {
    const ul = document.getElementById("lista");
    const cognome_str = document.getElementById("cognome").value;
    const li = document.createElement("li");
    li.innerText = cognome_str;
    ul.append(li);
    console.log("Studente %s creato", cognome_str);
}
function studenti_bordo() {
    const ul = document.getElementById("lista");
    ul.classList.toggle("bordo");
}
function aggiungi_voti() {
    const ul = document.getElementById("lista");
    const media_str = document.getElementById("media").value;
    const li = document.createElement("li");
    li.innerText = media_str;
    ul.append(li);
    console.log("media %s creato", media_str);
}
