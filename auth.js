// auth.js — ChiMystic simple login/register (no payment)

// REGISTER
function registerUser() {
    const name = document.getElementById("regName").value?.trim();
    const email = document.getElementById("regEmail").value?.trim().toLowerCase();
    const pass = document.getElementById("regPass").value;

    if (!name || !email || !pass) {
        alert("Semua data harus diisi!");
        return;
    }

    if (localStorage.getItem(`user_${email}`)) {
        alert("Akun sudah terdaftar, silakan login.");
        window.location.href = "login.html";
        return;
    }

    const user = { 
        name, 
        email, 
        password: pass, 
        created: Date.now()
    };

    localStorage.setItem(`user_${email}`, JSON.stringify(user));

    // auto-login setelah daftar
    localStorage.setItem("session_email", email);

    alert("Pendaftaran berhasil! Selamat datang di ChiMystic 💜✨");
    window.location.href = "index.html";
}



// LOGIN
function loginUser() {
    const email = document.getElementById("loginEmail").value?.trim().toLowerCase();
    const pass = document.getElementById("loginPass").value;

    if (!email || !pass) {
        alert("Semua data harus diisi!");
        return;
    }

    const raw = localStorage.getItem(`user_${email}`);
    if (!raw) {
        alert("Akun tidak ditemukan.");
        return;
    }

    const user = JSON.parse(raw);

    if (user.password !== pass) {
        alert("Password salah!");
        return;
    }

    // save session
    localStorage.setItem("session_email", email);

    window.location.href = "index.html";
}



// LOAD DASHBOARD
function loadDashboard() {
    const email = localStorage.getItem("session_email");

    if (!email) {
        window.location.href = "login.html";
        return;
    }

    const raw = localStorage.getItem(`user_${email}`);
    if (!raw) {
        window.location.href = "login.html";
        return;
    }

    const user = JSON.parse(raw);

    const w = document.getElementById("welcomeName");
    if (w) w.innerText = user.name;
}



// LOGOUT
function logoutUser() {
    localStorage.removeItem("session_email");
    window.location.href = "login.html";
}

