// set up module
const csv = require("csv-parser");
const { name } = require("ejs");
const fs = require("fs");
const { json } = require("stream/consumers");

// set up variabel
function bacaDanProsesCSV(pathFile) {
  const KriteriaNama = [];
  const AlternatifDataMentah = [];

  return new Promise((resolve, reject) => {
    fs.createReadStream(pathFile)
      .pipe(csv({ separator: ";" }))
      .on("headers", (headers) => {
        const kriteriaMentah = headers.filter((h) => h.trim() !== "nama");
        KriteriaNama.push(...kriteriaMentah);
      })
      .on("data", (data) => {
        const cleanedRow = {};

        for (const key in data) {
          if (!Object.hasOwn(data, key)) continue;

          let element = data[key];

          if (typeof element === "string") {
            element = element.trim();
            element = element.replace(",", ".");
          }

          const trimmedKey = key.trim().toLowerCase();

          if (trimmedKey === "nama") {
            cleanedRow.Nama = element;
          } else {
            cleanedRow[key] = Number(element);
          }
        }

        AlternatifDataMentah.push(cleanedRow);
      })
      .on("end", () => {
        resolve({ KriteriaNama, AlternatifDataMentah });
      })
      .on("error", (err) => {
        reject(err);
      });
  });
}

class KriteriaModel {
  constructor(kode, nama, tipe, bobotAwal) {
    this.kode = kode;
    this.nama = nama;
    this.tipe = tipe;
    this.bobotAwal = bobotAwal;

    this.bobotNormalisasi = 0;
    this.Min = Infinity;
    this.Max = -Infinity;
  }
}

class AlternatifModel {
  constructor(nama, skor) {
    this.nama = nama;
    this.skor = skor;

    this.utilitas = {};
    this.nilaiAkhir = 0;
    this.peringkat = 0;
  }
}

module.exports = { KriteriaModel, AlternatifModel, bacaDanProsesCSV };
