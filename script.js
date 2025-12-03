// script.js — zodiac

const zodiacDaily = {
  aries: { love:"Kamu lebih berani soal perasaan hari ini.", career:"Ada peluang baru.", money:"Keuangan stabil.", health:"Tubuh butuh nutrisi.", luckyNumber:"7", luckyColor:"Merah" },
  taurus:{ love:"Hubungan butuh komunikasi lembut.", career:"Fokus meningkat.", money:"Ada pemasukan ekstra.", health:"Self-care cocok.", luckyNumber:"4", luckyColor:"Cream" },
  gemini:{ love:"Aura cerah dan menarik.", career:"Komunikasi jadi kunci.", money:"Hati-hati boros.", health:"Butuh tidur cukup.", luckyNumber:"9", luckyColor:"Kuning" },
  cancer:{ love:"Sensitif tapi romantis.", career:"Kerja tim harmonis.", money:"Sebaiknya menabung dulu.", health:"Jaga stres.", luckyNumber:"2", luckyColor:"Silver" },
  leo:{ love:"Karisma meningkat!", career:"Ambil posisi penting.", money:"Ada rezeki tambahan.", health:"Energi tinggi.", luckyNumber:"1", luckyColor:"Gold" },
  virgo:{ love:"Mendapat kepastian.", career:"Perfeksionis kamu terlihat.", money:"Bagus menata keuangan.", health:"Kebanyakan mikir.", luckyNumber:"5", luckyColor:"Olive" },
  libra:{ love:"Momen romantis.", career:"Keseimbangan pulih.", money:"Jangan meminjamkan uang.", health:"Mental tenang.", luckyNumber:"8", luckyColor:"Pink" },
  scorpio:{ love:"Aura misterius terasa.", career:"Fokus tinggi.", money:"Stabil.", health:"Butuh tidur pulas.", luckyNumber:"6", luckyColor:"Hitam" },
  sagittarius:{ love:"Kejujuran dihargai.", career:"Pelajaran baru.", money:"Beruntung.", health:"Olahraga ringan.", luckyNumber:"3", luckyColor:"Ungu" },
  capricorn:{ love:"Cool tapi nyaman.", career:"Produktif.", money:"Ada peluang uang.", health:"Istirahat.", luckyNumber:"10", luckyColor:"Abu" },
  aquarius:{ love:"Lebih terbuka.", career:"Ide kreatif.", money:"Jangan terburu-buru.", health:"Meditasi bagus.", luckyNumber:"11", luckyColor:"Biru" },
  pisces:{ love:"Romantis lembut.", career:"Intuisi kuat.", money:"Aman.", health:"Mood naik turun.", luckyNumber:"12", luckyColor:"Aqua" }
};

// show result
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("showZodiac");

  if (btn) {
    btn.addEventListener("click", () => {

      const z = document.getElementById("zodiacSelect").value;
      const d = zodiacDaily[z];

      document.getElementById("result").innerHTML = `
        <h2>${z.toUpperCase()}</h2>
        <div class="line"></div>
        <p><b>Cinta:</b> ${d.love}</p>
        <p><b>Karir:</b> ${d.career}</p>
        <p><b>Keuangan:</b> ${d.money}</p>
        <p><b>Kesehatan:</b> ${d.health}</p>
        <p><b>Lucky Number:</b> ${d.luckyNumber}</p>
        <p><b>Lucky Color:</b> ${d.luckyColor}</p>
      `;
    });
  }
});
