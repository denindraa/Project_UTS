let lahan = [
  ["subur", "subur", "kering", "subur"],
  ["subur", "tandus", "kering", "kering"],
  ["tandus", "subur", "tandus", "subur"],
  ["tandus", "kering", "kering", "tandus"]
];

const cuaca = {
  suhu: 28,
  kelembapan: 55,
  kecepatanAngin: 12
};

let totalSubur = 0;
for (let i = 0; i < lahan.length; i++) {
  for (let j = 0; j < lahan[i].length; j++) {
    if (String(lahan[i][j]).toLowerCase() === "subur") totalSubur++;
  }
}

let cocokTanam =
  cuaca.suhu >= 20 && cuaca.suhu <= 30 &&
  cuaca.kelembapan > 50 &&
  cuaca.kecepatanAngin < 15;

let totalDitanami = cocokTanam ? totalSubur : 0;

console.log("====== ANALISIS LAHAN PERKEBUNAN ======")
console.log("Total petak subur:", totalSubur);
console.log("Total petak yang ditanami:", totalDitanami);

if (!cocokTanam) {
  console.log("Cuaca tidak cocok untuk bercocok tanam.");
} else {
  console.log("Cuaca cocok untuk bercocok tanam, sehingga tidak ada peringatan.");
}
