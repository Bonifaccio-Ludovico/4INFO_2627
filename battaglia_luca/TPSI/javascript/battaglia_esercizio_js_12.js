const Animale = {
  specie: "",
  nome: "",
  eta: 0,

  verso() {
    console.log(this.nome + " fa un verso.");
  },

  mangia() {
    console.log(this.nome + " sta mangiando.");
  },

  enumera() {
    for (let chiave in this) {
      if (typeof this[chiave] !== "function") {
        console.log(chiave);
      }
    }
  }
};

const Automobile = {
  marca: "",
  modello: "",
  anno: 0,

  accendi() {
    console.log(this.marca + " " + this.modello + " accesa.") //
  },

  suonaClacson() {
    console.log("Beep beep!");
  },

  enumera() {
    for (let chiave in this) {
      if (typeof this[chiave] !== "function") {
        console.log(chiave);
      }
    }
  }
};

const Poligono = {
  nome: "",
  lati: 0,
  colore: "",

  disegna() {
    console.log("Disegno un " + this.nome);
  },

  descrivi() {
    console.log("Poligono di " + this.lati + " lati.") //
  },

  enumera() {
    for (let chiave in this) {
      if (typeof this[chiave] !== "function") {
        console.log(chiave);
      }
    }
  }
};

const animale1 = Object.assign(Object.create(Animale), { specie: "Cane", nome: "Fido", eta: 4 });
const animale2 = Object.assign(Object.create(Animale), { specie: "Gatto", nome: "Micio", eta: 2 });

const auto1 = Object.assign(Object.create(Automobile), { marca: "Fiat", modello: "500", anno: 2021 });
const auto2 = Object.assign(Object.create(Automobile), { marca: "Ford", modello: "Focus", anno: 2019 });

const poligono1 = Object.assign(Object.create(Poligono), { nome: "Triangolo", lati: 3, colore: "Rosso" });
const poligono2 = Object.assign(Object.create(Poligono), { nome: "Quadrato", lati: 4, colore: "Blu" });

const oggetti = [animale1, animale2, auto1, auto2, poligono1, poligono2];

for (let i = 0; i < oggetti.length; i++) {
  oggetti[i].enumera();
}
