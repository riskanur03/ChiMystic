function hitungPrimbon() {
    let nama = document.getElementById("namaP").value;
    let tgl = document.getElementById("tglLahir").value;
    let out = document.getElementById("hasilPrimbon");

    if (nama === "" || tgl === "") {
        out.innerHTML = "<p style='color:#ff9'>Isi dulu semuanya, bestiii 💜</p>";
        return;
    }

    // Hitung weton (sangat sederhana, versi ChiMystic)
    let hari = ["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];
    let neptu = {
        "Minggu": 5, "Senin": 4, "Selasa": 3,
        "Rabu": 7, "Kamis": 8, "Jumat": 6, "Sabtu": 9
    };

    let dateObj = new Date(tgl);
    let dayName = hari[dateObj.getDay()];
    let nilaiWeton = neptu[dayName];

    // Ramalan berdasarkan nilai weton
    let arti = "";

    if (nilaiWeton <= 4) arti = "Kamu orang yang lembut, penuh intuisi, dan punya daya tarik misterius.";
    else if (nilaiWeton <= 6) arti = "Kamu tipe yang cerdas, mudah bergaul, banyak rezeki datang tak terduga.";
    else if (nilaiWeton <= 8) arti = "Kamu punya karisma kuat, wibawa, dan tak mudah goyah saat ambil keputusan.";
    else arti = "Kamu sangat kuat secara spiritual, punya energi besar dan pengaruh yang luar biasa.";

    out.innerHTML = `
        <div style="margin-top:15px;background:rgba(255,255,255,0.07);padding:15px;border-radius:12px;text-align:left">
            <h2 style="font-family:'Cormorant Garamond',serif;color:#c77dff">${nama}</h2>
            <p><b>Weton:</b> ${dayName}</p>
            <p><b>Neptu:</b> ${nilaiWeton}</p>
            <p><b>Primbon ChiMystic:</b> ${arti}</p>
        </div>
    `;
}
