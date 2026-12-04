// FRAMEQUIZ: Poppy menyambut pemain sejak tirai dibuka dan menjadi pemandu Home.
const curtainScene = document.getElementById("curtain-scene");
const curtainPoppy = document.getElementById("curtain-poppy");
const curtainChat = document.getElementById("curtain-poppy-chat");
const homePoppy = document.getElementById("home-poppy");
const homeChat = document.getElementById("home-poppy-chat");

const introLines = [
    "Haiii! Aku Poppy, penjaga bioskop FRAMEQUIZ! Klik aku lagi, ya. ",
    "Di sini kamu bakal nebak judul film cuma dari dialog ikoniknya. Seru, kan?",
    "Ada 10 soal dan tiap soal punya 4 pilihan. Jangan sampai salah masuk studio, hehe!",
    "Kamu punya 20 detik buat jawab setiap soal. Kalau bingung, pakai tombol petunjukku!",
    "Jawaban benar dapat 10 poin. Kalau berhasil dapat 100, kamu boleh bawa aku pulang! ",
    "Yuk, mulai petualangannya! Tekan tombol MULAI KUIS. Aku tunggu di sana!"
];
let introIndex = 0;

function poppyTalk(chat, mascot) {
    chat.innerHTML = "<strong>Poppy:</strong> " + introLines[introIndex];
    introIndex = (introIndex + 1) % introLines.length;
    mascot.classList.remove("mascot-wave");
    void mascot.offsetWidth;
    mascot.classList.add("mascot-wave");
}

curtainPoppy.addEventListener("click", function () {
    poppyTalk(curtainChat, curtainPoppy);
});
homePoppy.addEventListener("click", function () {
    poppyTalk(homeChat, homePoppy);
});

document.body.classList.add("home-intro");
window.addEventListener("load", function () {
    setTimeout(function () {
        curtainScene.classList.add("curtains-open");
    }, 650);
    setTimeout(function () {
        curtainScene.classList.add("curtain-finished");
        document.body.classList.remove("home-intro");
    }, 3300);
});
