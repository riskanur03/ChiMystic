// tarot.js — ChiMystic Tarot

const tarotNames = [
  "The Fool", "The Magician", "The High Priestess", "The Empress",
  "The Emperor", "The Hierophant", "The Lovers", "The Chariot",
  "Strength", "The Hermit", "Wheel of Fortune", "Justice",
  "The Hanged Man", "Death", "Temperance", "The Devil",
  "The Tower", "The Star", "The Moon", "The Sun",
  "Judgement", "The World"
];

const tarotMeaning = {
  "The Fool": "Awal baru, keberanian, spontanitas.",
  "The Magician": "Manifestasi, keahlian, kekuatan diri.",
  "The High Priestess": "Intuisi, rahasia, kebijaksanaan batin.",
  "The Empress": "Cinta, keindahan, kelimpahan.",
  "The Emperor": "Kekuatan, kendali, stabilitas.",
  "The Hierophant": "Tradisi, bimbingan spiritual, pembelajaran.",
  "The Lovers": "Cinta, pilihan besar, hubungan kuat.",
  "The Chariot": "Kemenangan, kemauan kuat, arah hidup.",
  "Strength": "Ketabahan, keberanian, hati lembut.",
  "The Hermit": "Merenung, pencarian diri, keheningan.",
  "Wheel of Fortune": "Takdir berubah, keberuntungan.",
  "Justice": "Keadilan, kebenaran, keputusan.",
  "The Hanged Man": "Sudut pandang baru, pengorbanan.",
  "Death": "Transformasi besar, bab baru.",
  "Temperance": "Keseimbangan, harmoni, penyembuhan.",
  "The Devil": "Godaan, keterikatan, bayangan diri.",
  "The Tower": "Perubahan drastis, kejutan.",
  "The Star": "Harapan, penyembuhan, inspirasi.",
  "The Moon": "Ketidakjelasan, intuisi, mimpi.",
  "The Sun": "Kebahagiaan, kejelasan, energi positif.",
  "Judgement": "Panggilan hidup, kebangkitan.",
  "The World": "Penyelesaian, kesuksesan besar."
};

const card = document.getElementById("tarotCard");
const img = document.getElementById("tarotImg");
const meaningBox = document.getElementById("meaningBox");
const drawBtn = document.getElementById("drawCard");

drawBtn.onclick = () => {
    const index = Math.floor(Math.random() * 22);
    const name = tarotNames[index];

    // ganti gambar
    img.src = `tarot/tarot_${index + 1}.jpg`;

    // flip animation
    const inner = document.querySelector(".card-inner");
    inner.classList.remove("flip");
    setTimeout(() => {
        inner.classList.add("flip");
    }, 80);

    // tampilkan arti
    meaningBox.innerHTML = `
      <h2 style="color:var(--neon);font-family:'Cormorant Garamond',serif;">
        ${name}
      </h2>
      <div class="line"></div>
      <p>${tarotMeaning[name]}</p>
    `;
};
