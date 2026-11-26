const penyerang = {
  serang() {
    console.log(`${this.nama} menyerang musuh.`);
  },
};

const penyembuh = {
  sembuhkan() {
    console.log(`${this.nama} menyembuhkan rekan.`);
  },
};

const pelindung = {
  bertahan() {
    console.log(`${this.nama} mengangkat perisai.`);
  },
};

function applyCapabilities(Kelas, ...kemampuan) {
  Object.assign(Kelas.prototype, ...kemampuan);
}

class Ksatria {
  constructor(nama) {
    this.nama = nama;
  }
}

class Penyihir {
  constructor(nama) {
    this.nama = nama;
  }
}

applyCapabilities(Ksatria, penyerang, pelindung);
applyCapabilities(Penyihir, penyembuh);

const Ksatria_3570 = new Ksatria("Ksatria_3570");
const Penyihir_3570 = new Penyihir("Penyihir_3570");

Ksatria_3570.serang();
Ksatria_3570.bertahan();
Penyihir_3570.sembuhkan();

console.log(`${Penyihir_3570.nama} bisa menyerang? ${typeof Penyihir_3570.serang === "function"}`);
console.log(`${Ksatria_3570.nama} bisa menyembuhkan? ${typeof Ksatria_3570.sembuhkan === "function"}`);
