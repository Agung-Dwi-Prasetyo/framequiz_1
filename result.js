// Menampilkan kartu hasil berdasarkan skor sesi terakhir.
const resultScore = document.getElementById("result-score-value");
const resultHeading = document.getElementById("result-heading");
const resultMessage = document.getElementById("result-message");
const resultCorrect = document.getElementById("result-correct");
const resultWrong = document.getElementById("result-wrong");
const resultDate = document.getElementById("result-date");
const resultPoppy = document.getElementById("result-poppy");

let savedResult = null;
let result = null;
try {
    savedResult = localStorage.getItem("framequiz-result");
} catch (error) {
    savedResult = null;
}
if (savedResult !== null) {
    try {
        result = JSON.parse(savedResult);
    } catch (error) {
        result = null;
    }
}
if (result === null) {
    const resultParams = new URLSearchParams(window.location.search);
    if (resultParams.has("score")) {
        result = {
            score: Number(resultParams.get("score")),
            correct: Number(resultParams.get("correct")),
            total: Number(resultParams.get("total")) || 10,
            date: new Date().toLocaleDateString("id-ID")
        };
    }
}

if (result !== null && typeof result.score === "number") {
    resultScore.textContent = result.score;
    resultCorrect.textContent = result.correct;
    resultWrong.textContent = result.total - result.correct;
    resultDate.textContent = result.date;
    if (result.score === 100) {
        resultHeading.textContent = "PERFORMA SEMPURNA!";
        resultMessage.textContent = "GILA, 10 dari 10! Kamu berhasil menebak semuanya. Poppy resmi jadi teman nontonmu!";
        resultPoppy.textContent = "🏆🍿 Poppy ikut pulang sama kamu!";
        document.body.classList.add("perfect-score");
    } else if (result.score >= 60) {
        resultHeading.textContent = "KEREN BANGET!";
        resultMessage.textContent = "Kamu sudah kenal banyak dialog ikonik. Ajak Poppy main lagi buat mengejar skor 100!";
        resultPoppy.textContent = "🍿 Poppy bangga sama kamu!";
    } else {
        resultHeading.textContent = "INI BELUM AKHIR CERITA!";
        resultMessage.textContent = "Santai, namanya juga pemanasan. Coba lagi dan kenali dialog-dialognya bareng Poppy.";
        resultPoppy.textContent = "💛 Poppy tetap nemenin kamu!";
    }
} else {
    resultScore.textContent = "--";
    resultCorrect.textContent = "--";
    resultWrong.textContent = "--";
    resultDate.textContent = "Belum ada permainan";
    resultHeading.textContent = "BELUM ADA HASIL";
    resultMessage.textContent = "Mainkan kuis dulu, ya. Nanti kartu hasilmu bakal muncul di sini.";
    resultPoppy.textContent = "🍿 Poppy udah siap nemenin kamu!";
}

// Hujan popcorn menyambut pemain di layar penutup hasil.
(function popcornFinale() {
    const rain = document.createElement("div");
    rain.className = "popcorn-rain rain-active";
    rain.setAttribute("aria-hidden", "true");
    document.body.appendChild(rain);
    const popcorn = ["🍿", "🍿", "✨", "⭐", "🍿", "🎟️"];
    for (let i = 0; i < 90; i++) {
        const piece = document.createElement("span");
        piece.className = "rain-piece";
        piece.textContent = popcorn[i % popcorn.length];
        piece.style.left = (Math.random() * 100) + "%";
        piece.style.animationDelay = (Math.random() * 2.4) + "s";
        piece.style.animationDuration = (3 + Math.random() * 2.5) + "s";
        piece.style.setProperty("--sway", ((Math.random() * 180) - 90) + "px");
        piece.style.fontSize = (1.1 + Math.random() * 1.5) + "rem";
        rain.appendChild(piece);
    }
    setTimeout(function () { rain.remove(); }, 6500);
})();
