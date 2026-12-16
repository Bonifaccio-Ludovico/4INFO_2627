const Automobile = {
  marca: "",
  modello: "",
  anno: 0,
  colore: "",
  km: 0,

  dettagli() {
    console.log(this.marca + " " + this.modello + " - " + this.anno + " - " + this.colore + " - " + this.km + " km");
  },

  guida(distanza) {
    this.km += distanza;
    console.log("Km aggiornati: " + this.km) //
  },

  vernicia(nuovoColore) {
    this.colore = nuovoColore;
    console.log("Nuovo colore: " + this.colore);
  }
};

const auto1 = Object.assign(Object.create(Automobile), { marca: "Fiat", modello: "Panda", anno: 2021, colore: "Rosso", km: 15000 });
const auto2 = Object.assign(Object.create(Automobile), { marca: "Ford", modello: "Fiesta", anno: 2019, colore: "Nero", km: 40000 });
const auto3 = Object.assign(Object.create(Automobile), { marca: "Toyota", modello: "Yaris", anno: 2023, colore: "Bianco", km: 5000 });
const auto4 = Object.assign(Object.create(Automobile), { marca: "Audi", modello: "A3", anno: 2020, colore: "Grigio", km: 32000 });
const auto5 = Object.assign(Object.create(Automobile), { marca: "BMW", modello: "Serie 1", anno: 2022, colore: "Blu", km: 18000 });

const listaAuto = [auto1, auto2, auto3, auto4, auto5];

for (let i = 0; i < listaAuto.length; i++) {
  listaAuto[i].dettagli();
  listaAuto[i].guida(100);
  listaAuto[i].vernicia("Verde");
}
