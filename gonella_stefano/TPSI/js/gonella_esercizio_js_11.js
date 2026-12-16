let Automobile = function(marca, modello, anno, colore, velocitaMax) {
    this.marca = marca;
    this.modello = modello;
    this.anno = anno;
    this.colore = colore;
    this.velocitaMax = velocitaMax;

    this.descrivi = function() {
        console.log(
            `Automobile: ${this.marca} ${this.modello} (${this.anno}), colore ${this.colore}, velocità max ${this.velocitaMax} km/h`
        );
    };

    this.accelera = function() {
        console.log(
            `La ${this.marca} ${this.modello} sta accelerando fino a ${this.velocitaMax} km/h!`
        );
    };

    this.suonaClacson = function() {
        console.log(`${this.marca} ${this.modello}: Bip bip!`);
    };
};

let auto1 = new Automobile("Fiat", "500", 2022, "Bianco", 160);
let auto2 = new Automobile("Toyota", "Corolla", 2024, "Grigio", 180);
let auto3 = new Automobile("Ford", "Mustang", 2021, "Rosso", 250);
let auto4 = new Automobile("Volkswagen", "Golf", 2023, "Nero", 210);
let auto5 = new Automobile("Tesla", "Model 3", 2025, "Blu", 225);

auto1.descrivi();
auto1.accelera();
auto1.suonaClacson();

auto2.descrivi();
auto2.accelera();
auto2.suonaClacson();

auto3.descrivi();
auto3.accelera();
auto3.suonaClacson();

auto4.descrivi();
auto4.accelera();
auto4.suonaClacson();

auto5.descrivi();
auto5.accelera();
auto5.suonaClacson();