function add_studente() {
    const tbody = document.getElementById("corpo-tabella");
    const cognome_str = document.getElementById("cognome").value;
    const media_str = document.getElementById("media").value;
    if (cognome_str.trim() === "") return;
    const tr = document.createElement("tr");
    const td_cognome = document.createElement("td");
    td_cognome.innerText = cognome_str;
    tr.append(td_cognome);
    const td_media = document.createElement("td");
    td_media.innerText = media_str;
    tr.append(td_media);
    tbody.append(tr);
    document.getElementById("cognome").value = "";
    document.getElementById("media").value = "";
    console.log("Studente %s con media %s creato", cognome_str, media_str);
  }
  function colora_studenti() {
    const righe = document.querySelectorAll("#corpo-tabella tr");
    righe.forEach((riga, indice) => {
      riga.classList.remove("pari", "dispari");
      if (indice % 2 === 0) {
        riga.classList.add("dispari");
      } else {
        riga.classList.add("pari");
      }
    });
  }