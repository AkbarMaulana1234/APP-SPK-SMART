// import module

const { KriteriaModel, AlternatifModel, bacaDanProsesCSV } = require("./data");
const Smart = require("./Smart");

// setup Kebutuhan
const alternatif = [];
const Kriteria = [];

function transformDataToModels(AlternatifDataMentah) {
  const alternatifModelArray = [];
  for (const obj of AlternatifDataMentah) {
    let skor = {};
    const nama = obj.Nama;
    for (const key in obj) {
      if (!Object.hasOwn(obj, key)) continue;
      const element = obj[key];

      if (key !== "Nama") {
        skor[key] = Number(element);
      }
    }
    alternatifModelArray.push(new AlternatifModel(nama, skor));
  }
  return alternatifModelArray;
}

module.exports = {
  KriteriaModel,
  AlternatifModel,
  bacaDanProsesCSV,
  transformDataToModels,
};
