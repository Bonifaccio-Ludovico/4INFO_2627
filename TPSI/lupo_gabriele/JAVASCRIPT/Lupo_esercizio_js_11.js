function creaAutomobile(modello, targa, anno, produzione, stato) {
    return {
        modello: modello,
        targa: targa,
        anno: anno,
        produzione: produzione,
        stato: stato,
        dati() {
            alert(`${this.produzione} ${this.modello} ${this.stato} | Targa: ${this.targa}`)
        },
        possessore() {
            const nome = prompt(`Nome del possessore della ${this.produzione} ${this.modello}:`) || "Anonimo"
            alert(`Il possessore è ${nome}`)
        },
        anni() {
            const now = new Date().getFullYear()
            alert(`Macchina prodotta ${now - this.anno} anni fa`)
        }
    }
}

const auto1 = creaAutomobile("Panda", "AB123CD", 2000, "Fiat", "usata")
const auto2 = creaAutomobile("Clio", "EF456GH", 2018, "Renault", "usata")
const auto3 = creaAutomobile("Golf", "IL789MN", 2024, "Volkswagen", "nuova")
const auto4 = creaAutomobile("500", "OP012QR", 2015, "Fiat", "usata")
const auto5 = creaAutomobile("Yaris", "ST345UV", 2022, "Toyota", "usata")

const automobili = [auto1, auto2, auto3, auto4, auto5]

for (const i in automobili) {
    automobili[i].dati()
    automobili[i].possessore()
    automobili[i].anni()
}