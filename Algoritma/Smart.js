function normaliasiW(Kriteria) {
  const totalBobotAwal = Kriteria.reduce((sum, k) => sum + k.bobotAwal, 0);

  if (totalBobotAwal === 0) return Kriteria;

  Kriteria.forEach((k) => {
    k.bobotNormalisasi = k.bobotAwal / totalBobotAwal;
  });
  return Kriteria;
}

function MinMax(Kriteria, Alternatif) {
  Kriteria.forEach((Kriteria) => {
    let Min = Infinity;
    let Max = -Infinity;
    Alternatif.forEach((Alternatif) => {
      for (const key in Alternatif.skor) {
        if (!Object.hasOwn(Alternatif.skor, key)) continue;
        const cek = Kriteria.nama == key;
        if (cek) {
          Min = Min < Alternatif.skor[key] ? Min : Alternatif.skor[key];
          Max = Max > Alternatif.skor[key] ? Max : Alternatif.skor[key];
        }
      }
    });
    Kriteria.Min = Min;
    Kriteria.Max = Max;
  });
  return Kriteria;
}

function Utilitas(Kriteria, Alternatif) {
  Alternatif.forEach((a) => {
    a.utilitas = {};

    for (const namaKriteria in a.skor) {
      if (!Object.hasOwn(a.skor, namaKriteria)) continue;

      const skor = a.skor[namaKriteria];
      const kriteriaObjek = Kriteria.find((k) => k.nama === namaKriteria);

      if (kriteriaObjek) {
        const { Min, Max, tipe } = kriteriaObjek;
        const range = Max - Min;
        let U;
        if (range === 0) {
          U = 1;
        } else if (tipe === "Cost") {
          U = (Max - skor) / range;
        } else {
          U = (skor - Min) / range;
        }

        a.utilitas[namaKriteria] = U;
      }
    }
  });
  return Alternatif;
}

function NilaiAkhir(Alternatif, Kriteria) {
  Alternatif.forEach((alternatif) => {
    const { utilitas } = alternatif;
    let totalNilaiAkhir = 0;

    for (const namaKriteria in utilitas) {
      if (!Object.hasOwn(utilitas, namaKriteria)) continue;

      const kriteriaObjek = Kriteria.find((k) => k.nama === namaKriteria);

      if (kriteriaObjek && kriteriaObjek.bobotNormalisasi) {
        const nilaiUtilitas = utilitas[namaKriteria];
        const bobot = kriteriaObjek.bobotNormalisasi;

        totalNilaiAkhir += bobot * nilaiUtilitas;
      }
    }

    alternatif.nilaiAkhir = totalNilaiAkhir;
  });

  Alternatif.sort((a, b) => b.nilaiAkhir - a.nilaiAkhir);

  Alternatif.forEach((alternatif, index) => {
    alternatif.peringkat = index + 1;
  });

  return Alternatif;
}
function Main(Kriteria, Alternatif) {
  normaliasiW(Kriteria);
  MinMax(Kriteria, Alternatif);
  Utilitas(Kriteria, Alternatif);
  NilaiAkhir(Alternatif, Kriteria);
  console.log(Alternatif);
  return Alternatif;
}

module.exports = Main;
