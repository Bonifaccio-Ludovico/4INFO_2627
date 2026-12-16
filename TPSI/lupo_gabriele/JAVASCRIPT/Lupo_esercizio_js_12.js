

let creaAutomobile = (modello, targa, anno) => {
    return {
        modello: modello,
        targa: targa,
        anno: anno,
        dati() {
            alert(`${this.modello} | Targa: ${this.targa}`)
        },
        anni() {
            const now = new Date().getFullYear()
            alert(`Macchina prodotta ${now - this.anno} anni fa`)
        },
        enumera() {
            alert(Object.keys(this))
        }
    }
}

let creaAnimale = (nome, tipo, nascita) => {
    return {
        nome: nome,
        tipo: tipo,
        nascita: nascita,
        scheda() {
            alert(`${this.nome}: ${this.tipo}`)
        },
        annoNascita() {
            const now = new Date().getFullYear()
            alert(`Animale nato nel ${now - this.nascita}`)
        },
        enumera() {
            alert(Object.keys(this))
        }
    }
}

let creaPoligono = (forma, lati, lunghezza) => {
    return {
        forma: forma,
        lati: lati,
        lunghezza: lunghezza,
        descrizione() {
            alert(`Poligono: ${this.forma} con ${this.lati} lati`)
        },
        perimetro() {
            alert(`Perimetro: ${this.lati * this.lunghezza}`)
        },
        enumera() {
            alert(Object.keys(this))
        }
    }
}

const automobili = [creaAutomobile("Panda", "AB123CD", 2000), creaAutomobile("Clio", "EF456GH", 2018)]
const animali = [creaAnimale("Panda", "Mammifero", 20), creaAnimale("Corvo", "Uccello", 10)]
const poligoni = [creaPoligono("Triangolo", 3, 5), creaPoligono("Quadrato", 4, 8)]
const gruppi = [automobili, animali, poligoni]

for (const gruppo of gruppi) {
    for (const oggetto of gruppo) {
        for (const chiave of Object.keys(oggetto)) {
            if (typeof oggetto[chiave] === "function") {
                oggetto[chiave]()
            }
        }
    }
}