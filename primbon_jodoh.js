function hitungJodoh() {
    let namaA = document.getElementById("namaA").value;
    let namaB = document.getElementById("namaB").value;
    let tglA = document.getElementById("tglA").value;
    let tglB = document.getElementById("tglB").value;
    let out = document.getElementById("hasilJodoh");

    if (namaA === "" || namaB === "" || tglA === "" || tglB === "") {
        out.innerHTML = "<p style='color:#ff9'>Lengkapi semua datanya dulu bestiii 💜</p>";
        return;
    }

    let hari = ["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];
    let neptu = {
        "Minggu": 5, "Senin": 4, "Selasa": 3,
        "Rabu": 7, "Kamis": 8, "Jumat": 6, "Sabtu": 9
    };

    function hitungWeton(tgl) {
        let d = new Date(tgl);
        let day = hari[d.getDay()];
        return neptu[day];
    }

    let wetonA = hitungWeton(tglA);
    let wetonB = hitungWeton(tglB);

    let total = wetonA + wetonB;

    let arti = "";

    if (total <= 6) {
        arti = "Kalian cocoknya pelan-pelan. Hubungan ini butuh komunikasi ekstra dan saling pengertian. Tapi kalau dijaga, bisa jadi hubungan yang lembut dan penuh ketenangan.";
    } 
    else if (total <= 10) {
        arti = "Kalian punya koneksi alami. Cocok secara energi, mudah menyatu, dan saling mendukung. Ini hubungan yang romantis dan stabil.";
    }
    else if (total <= 14) {
        arti = "Daya tarik kalian kuat banget! Hubungan penuh chemistry, passion tinggi. Kadang bisa meledak-ledak, tapi justru itu yang bikin berkesan.";
    }
    else {
        arti = "Jodoh kuat bestii! Kalian punya ikatan spiritual, cocok secara batin, cocok secara energi, dan saling melengkapi. Ini tipe hubungan jangka panjang.";
    }

    out.innerHTML = `
        <div style="margin-top:15px;background:rgba(255,255,255,0.07);padding:15px;border-radius:12px;">
            <h2 style="font-family:'Cormorant Garamond',serif;color:#c77dff">💜 ${namaA} & ${namaB}</h2>
            <p><b>Neptu Kamu:</b> ${wetonA}</p>
            <p><b>Neptu Pasangan:</b> ${wetonB}</p>
            <p><b>Total Energi Jodoh:</b> ${total}</p>
            <p><b>Analisa ChiMystic:</b> ${arti}</p>
        </div>
    `;
}
