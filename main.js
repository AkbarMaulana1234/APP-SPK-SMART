const express = require("express");
const multer = require("multer");
const fs = require("fs");
let globalKriteriaNama = [];
let globalAlternatifDataMentah = [];
const {
  KriteriaModel,
  AlternatifModel,
  bacaDanProsesCSV,
  transformDataToModels,
} = require("./ALgoritma/index.js");
const smartProcessor = require("./Algoritma/Smart.js");

const app = express();
const PORT = 3000;

const upload = multer({ dest: "uploads/" });

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.render("index_upload", { error: null });
});
app.post("/kriteria-input", upload.single("csvFile"), async (req, res) => {
  if (!req.file) {
    return res.render("index_upload", { error: "Harap unggah file CSV." });
  }

  try {
    const filePath = req.file.path;
    const { KriteriaNama, AlternatifDataMentah } = await bacaDanProsesCSV(
      filePath
    );
    fs.unlinkSync(filePath);
    globalKriteriaNama = KriteriaNama;
    globalAlternatifDataMentah = AlternatifDataMentah;

    res.render("input_bobot", { kriteriaDitemukan: KriteriaNama });
  } catch (error) {
    console.error("Error saat memproses CSV:", error);
    res.render("index_upload", {
      error: `Gagal memproses file: ${error.message}`,
    });
  }
});

app.post("/hitung-smart", (req, res) => {
  const inputBobot = req.body;
  try {
    const KriteriaLengkap = globalKriteriaNama.map((nama, index) => {
      const tipe = inputBobot[`tipe_${nama}`];
      const bobotAwal = Number(inputBobot[`bobot_${nama}`]);
      return new KriteriaModel(`C${index + 1}`, nama, tipe, bobotAwal);
    });
    const AlternatifLengkap = transformDataToModels(globalAlternatifDataMentah);
    const HasilAkhir = smartProcessor(KriteriaLengkap, AlternatifLengkap);
    res.render("hasil_smart", { hasil: HasilAkhir });
  } catch (error) {
    console.error("Error saat menjalankan SMART:", error);
    res.status(500).send("Terjadi kesalahan saat perhitungan SMART.");
  }
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
