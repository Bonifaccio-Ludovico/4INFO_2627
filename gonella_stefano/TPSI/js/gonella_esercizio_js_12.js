let Animale = function(specie, nome, eta) {
    this.specie = specie;
    this.nome = nome;
    this.eta = eta;

    this.verso = function() {
        console.log(`${this.nome} (${this.specie}) emette un verso.`);
    };

    this.mangia = function() {
        console.log(`${this.nome} sta mangiando.`);
    };

    this.enumera = function() {
        console.log("--- Attributi di Animale ---");
        for (let chiave in this) {
            if (this.hasOwnProperty(chiave) && typeof this[chiave] !== "function") {
                console.log(chiave);
            }
        }
    };
};

let Automobile = function(marca, modello, targa) {
    this.marca = marca;
    this.modello = modello;
    this.targa = targa;

    this.avvia = function() {
        console.log(`${this.marca} ${this.modello} avviata.`);
    };

    this.ferma = function() {
        console.log(`${this.marca} ${this.modello} spenta.`);
    };

    this.enumera = function() {
        console.log("--- Attributi di Automobile ---");
        for (let chiave in this) {
            if (this.hasOwnProperty(chiave) && typeof this[chiave] !== "function") {
                console.log(chiave);
            }
        }
    };
};

let Poligono = function(nome, numeroLati, lunghezzaLato) {
    this.nome = nome;
    this.numeroLati = numeroLati;
    this.lunghezzaLato = lunghezzaLato;

    this.perimetro = function() {
        let p = this.numeroLati * this.lunghezzaLato;
        console.log(`Perimetro di ${this.nome}: ${p}`);
        return p;
    };

    this.descrivi = function() {
        console.log(`Poligono: ${this.nome} con ${this.numeroLati} lati.`);
    };

    this.enumera = function() {
        console.log("--- Attributi di Poligono ---");
        for (let chiave in this) {
            if (this.hasOwnProperty(chiave) && typeof this[chiave] !== "function") {
                console.log(chiave);
            }
        }
    };
};

let animale1 = new Animale("Gatto", "Micio", 3);
let animale2 = new Animale("Cane", "Rex", 5);

let auto1 = new Automobile("Fiat", "Panda", "AB123CD");
let auto2 = new Automobile("Toyota", "Yaris", "EF456GH");

let poligono1 = new Poligono("Quadrato", 4, 10);
let poligono2 = new Poligono("Esagono", 6, 7);

animale1.enumera();
animale2.enumera();

auto1.enumera();
auto2.enumera();

poligono1.enumera();
poligono2.enumera();