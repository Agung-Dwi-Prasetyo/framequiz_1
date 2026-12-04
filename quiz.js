// FRAMEQUIZ - Logika permainan, countdown, dan animasi respons.
let currentQuestion = 0;
let score = 0;
let answered = false;
let timeLeft = 20;
let timerInterval;
let autoAdvanceTimeout;

const questionNumber = document.getElementById("question-number");
const scoreLabel = document.getElementById("score-label");
const progressFill = document.getElementById("progress-fill");
const dialogueText = document.getElementById("dialogue-text");
const answerList = document.getElementById("answer-list");
const hintButton = document.getElementById("hint-button");
const hintText = document.getElementById("hint-text");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("next-button");
const timerNumber = document.getElementById("timer-number");
const timerFill = document.getElementById("timer-fill");
const popcornBurst = document.getElementById("popcorn-burst");
const popcornMascot = document.getElementById("popcorn-mascot");
const mascotChat = document.getElementById("mascot-chat");
const answerReveal = document.getElementById("answer-reveal");
let poppyLine = 0;
const instructionLines = [
    "Haiii! Aku Poppy, teman nonton sekaligus pemandu kuis kamu. Klik tombol di bawah buat lanjut, ya! ",
    "Nanti ada 10 dialog ikonik. Tugas kamu cuma nebak judul film dari empat pilihan yang tersedia. Gampang? Eits, belum tentu! ",
    "Setiap soal punya waktu 20 detik. Tapi santai, hitung mundurnya baru mulai setelah kamu menekan tombol siap. Jadi baca instruksi ini dulu sepuasnya! ",
    "Kalau bingung, pencet tombol PETUNJUK. Aku bakal kasih clue kecil. Tapi ingat, petunjuk cuma bisa dipakai sekali di setiap soal, ya! ",
    "Jawaban benar dapat 10 poin. Kalau salah atau waktunya habis, aku bakal kasih tahu jawaban yang benar beserta cerita singkat filmnya. Total skor maksimal 100! ",
    "Satu lagi! Kalau kamu berhasil dapat 100, kamu resmi bawa aku pulang jadi teman nontonmu. Udah paham? Kalau udah, pencet tombol gas di bawah. Kita mulai kalau kamu siap! "
];
const instructionPanel = document.getElementById("quiz-instructions");
const quizPanel = document.getElementById("quiz-panel");
const instructionDialogue = document.getElementById("instruction-dialogue");
const instructionStep = document.getElementById("instruction-step");
const instructionDots = document.getElementById("instruction-dots");
const instructionNext = document.getElementById("instruction-next");
function talkToPoppy() {
    const lines = ["Fokus ke dialognya, jangan sampai ketuker sama film lain! ", "Petunjuk bisa bantu, tapi jangan lupa waktu terus jalan, ya!", "Jawaban benar bikin popcorn-ku loncat. Kalau salah, dia ngumpet dulu. Hahaha!", "Semangat! Sepuluh soal, sepuluh kesempatan buat jadi legenda film! "];
    mascotChat.innerHTML = "<strong>Poppy:</strong> " + lines[poppyLine % lines.length];
    poppyLine++;
    popcornMascot.classList.remove("mascot-wave");
    void popcornMascot.offsetWidth;
    popcornMascot.classList.add("mascot-wave");
}

function advanceInstruction() {
    poppyLine++;
    if (poppyLine < instructionLines.length) {
        instructionDialogue.textContent = instructionLines[poppyLine];
        instructionStep.textContent = "PETUNJUK " + (poppyLine + 1) + " DARI " + instructionLines.length;
        let dots = "";
        for (let i = 0; i < instructionLines.length; i++) dots += i <= poppyLine? "● " : "○ ";
        instructionDots.textContent = dots.trim();
        instructionNext.textContent = poppyLine === instructionLines.length - 1? "GAS! UDAH READY NIH " : "Lanjut, Poppy! →";
        popcornMascot.classList.remove("mascot-wave");
        void popcornMascot.offsetWidth;
        popcornMascot.classList.add("mascot-wave");
        mascotChat.innerHTML = "<strong>Poppy:</strong> " + instructionLines[poppyLine];
    } else {
        instructionPanel.classList.add("instruction-exit");
        setTimeout(function () {
            instructionPanel.hidden = true;
            quizPanel.hidden = false;
            quizPanel.classList.add("quiz-ready");
            mascotChat.innerHTML = "<strong>Poppy:</strong> YEAY, LET'S GOOO! Soal pertama datang! Kamu punya 20 detik. Semangat! ";
            showQuestion();
        }, 380);
    }
}

function startTimer() {
    clearInterval(timerInterval);
    timeLeft = 20;
    timerNumber.textContent = timeLeft;
    timerFill.style.width = "100%";
    timerFill.classList.remove("timer-low");

    timerInterval = setInterval(function () {
        timeLeft = timeLeft - 1;
        timerNumber.textContent = timeLeft;
        timerFill.style.width = (timeLeft * 5) + "%";

        if (timeLeft <= 3) {
            timerFill.classList.add("timer-low");
        }
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timeIsUp();
        }
    }, 1000);
}

function showQuestion() {
    const question = questions[currentQuestion];
    answered = false;
    questionNumber.textContent = "PERTANYAAN " + (currentQuestion + 1) + " / " + TOTAL_QUESTIONS;
    scoreLabel.textContent = "SKOR: " + score;
    progressFill.style.width = ((currentQuestion / TOTAL_QUESTIONS) * 100) + "%";
    dialogueText.textContent = question.dialogue;
    hintText.textContent = "";
    feedback.textContent = "";
    feedback.className = "feedback";
    answerReveal.hidden = true;
    answerReveal.textContent = "";
    hintButton.disabled = false;
    hintButton.style.display = "inline-block";
    clearTimeout(autoAdvanceTimeout);
    nextButton.disabled = true;
    nextButton.textContent = currentQuestion === TOTAL_QUESTIONS - 1? "Menyiapkan hasil…" : "Soal berikutnya dalam 3 detik…";
    nextButton.style.display = "none";
    answerList.textContent = "";
    popcornBurst.textContent = "";
    popcornMascot.classList.remove("mascot-pop", "mascot-sink", "mascot-prize");
    mascotChat.innerHTML = "<strong>Poppy:</strong> Dialog baru nih! Baca baik-baik, pilih jawabanmu sebelum 20 detik habis. Klik aku kalau mau tahu cara mainnya! ";

    for (let i = 0; i < question.choices.length; i++) {
        const answerButton = document.createElement("button");
        answerButton.className = "answer-option";
        answerButton.textContent = question.choices[i];
        answerButton.addEventListener("click", checkAnswer);
        answerList.appendChild(answerButton);
    }
    startTimer();
}

function showHint() {
    hintText.textContent = "Petunjuk Poppy: " + questions[currentQuestion].hint;
    hintButton.disabled = true;
}

function makePopcorn() {
    const popcorn = ["", "", "", "✦", "", "", "", ""];
    popcornBurst.textContent = "";
    for (let i = 0; i < popcorn.length; i++) {
        const piece = document.createElement("span");
        piece.className = "popcorn-piece";
        piece.textContent = popcorn[i];
        piece.style.left = (8 + i * 11) + "%";
        piece.style.setProperty("--drift", ((i - 3.5) * 17) + "px");
        piece.style.animationDelay = (i * 0.055) + "s";
        popcornBurst.appendChild(piece);
    }
}

function makePopcornRain() {
    let rain = document.getElementById("popcorn-rain");
    if (!rain) {
        rain = document.createElement("div");
        rain.id = "popcorn-rain";
        rain.className = "popcorn-rain";
        rain.setAttribute("aria-hidden", "true");
        document.body.appendChild(rain);
    }
    rain.textContent = "";
    const pieces = ["", "", "", "", "", ""];
    for (let i = 0; i < 90; i++) {
        const piece = document.createElement("span");
        piece.className = "rain-piece";
        piece.textContent = pieces[i % pieces.length];
        piece.style.left = (Math.random() * 100) + "%";
        piece.style.animationDelay = (Math.random() * 2.2) + "s";
        piece.style.animationDuration = (2.8 + Math.random() * 2.5) + "s";
        piece.style.setProperty("--sway", ((Math.random() * 180) - 90) + "px");
        piece.style.fontSize = (1.1 + Math.random() * 1.5) + "rem";
        rain.appendChild(piece);
    }
    rain.classList.add("rain-active");
}

function markAnswers(selectedAnswer, correctAnswer) {
    const answerButtons = answerList.querySelectorAll("button");
    for (let i = 0; i < answerButtons.length; i++) {
        answerButtons[i].disabled = true;
        if (answerButtons[i].textContent === correctAnswer) {
            answerButtons[i].classList.add("correct-option");
        } else if (answerButtons[i].textContent === selectedAnswer) {
            answerButtons[i].classList.add("wrong-option");
        }
    }
}

function checkAnswer(event) {
    if (answered === true) return;
    const selectedAnswer = event.target.textContent;
    submitAnswer(selectedAnswer, false);
}

function timeIsUp() {
    if (answered === true) return;
    submitAnswer("", true);
}

function submitAnswer(selectedAnswer, timedOut) {
    answered = true;
    clearInterval(timerInterval);
    const question = questions[currentQuestion];
    const correctAnswer = question.answer;
    const isCorrect = selectedAnswer === correctAnswer;

    markAnswers(selectedAnswer, correctAnswer);
    answerReveal.hidden = false;
    answerReveal.innerHTML = '<span class="answer-kicker">JAWABAN YANG BENAR</span><strong>' + correctAnswer + '</strong><p>' + question.description + '</p>';
    if (isCorrect) {
        score = score + POINTS_PER_QUESTION;
        feedback.className = "feedback correct";
        feedback.innerHTML = '<span class="reaction-face"></span><strong>TEPAT SEKALI!</strong><br>YESSS! Tebakanmu bener! Poppy sampai loncat-loncat nih! ';
        makePopcorn();
        popcornMascot.classList.remove("mascot-sink");
        popcornMascot.classList.add("mascot-pop");
        mascotChat.innerHTML = "<strong>Poppy:</strong> YUHUUU! BENAR! Lihat popcorn-ku terbang semuaaa!  Klik aku kalau mau denger tips lagi.";
    } else {
        feedback.className = "feedback incorrect";
        if (timedOut) {
            feedback.innerHTML = '<span class="reaction-face sad-face"></span><strong>WAKTUNYA HABIS!</strong><br>Yah, waktunya kabur duluan! Lihat jawaban yang benar di bawah, ya.';
        } else {
            feedback.innerHTML = '<span class="reaction-face sad-face"></span><strong>YAH, BELUM TEPAT!</strong><br>Gapapa banget, namanya juga nebak. Jawabannya udah Poppy bukain di bawah! ';
        }
        popcornMascot.classList.remove("mascot-pop");
        popcornMascot.classList.add("mascot-sink");
        mascotChat.innerHTML = "<strong>Poppy:</strong> Waduh, popcorn-ku ngumpet ke dalam! Gapapa, kita gas soal berikutnya. ";
    }
    scoreLabel.textContent = "SKOR: " + score;

    // Tampilkan feedback selama 3 detik, lalu lanjut otomatis tanpa scroll/klik.
    nextButton.disabled = true;
    nextButton.style.display = "none";
    let secondsRemaining = 3;
    const autoNextLabel = document.createElement("p");
    autoNextLabel.className = "auto-next-countdown";
    autoNextLabel.setAttribute("aria-live", "polite");
    autoNextLabel.textContent = "Soal berikutnya dalam " + secondsRemaining + " detik";
    feedback.appendChild(autoNextLabel);

    function advanceAfterFeedback() {
        secondsRemaining--;
        if (secondsRemaining <= 0) {
            nextQuestion();
            return;
        }
        autoNextLabel.textContent = "Soal berikutnya dalam " + secondsRemaining + " detik";
        autoAdvanceTimeout = setTimeout(advanceAfterFeedback, 1000);
    }
    autoAdvanceTimeout = setTimeout(advanceAfterFeedback, 1000);
}

function nextQuestion() {
    if (answered === false) return;
    clearTimeout(autoAdvanceTimeout);
    currentQuestion = currentQuestion + 1;
    if (currentQuestion < TOTAL_QUESTIONS) {
        showQuestion();
        requestAnimationFrame(function () {
            const targetTop = quizPanel.getBoundingClientRect().top + window.scrollY - 96;
            window.scrollTo({ top: Math.max(0, targetTop), behavior: "auto" });
        });
    } else {
        showResult();
    }
}

function showResult() {
    clearInterval(timerInterval);
    clearTimeout(autoAdvanceTimeout);
    makePopcornRain();
    progressFill.style.width = "100%";
    questionNumber.textContent = "KUIS SELESAI";
    timerNumber.textContent = "✓";
    timerFill.style.width = "100%";
    dialogueText.textContent = "Tirai ditutup! Sampai jumpa di pemutaran berikutnya.";
    answerList.textContent = "";
    hintButton.style.display = "none";
    hintText.textContent = "";
    popcornBurst.textContent = "";
    feedback.className = "feedback final-result";
    if (score === MAX_SCORE) {
        feedback.innerHTML = '<div class="perfect-celebration">    </div><strong>PERFORMA SEMPURNA!</strong><br>10 dari 10! Kamu resmi jadi sahabat sejati dunia perfilman. Poppy sekarang jadi milikmu!';
        makePopcorn();
        popcornMascot.classList.remove("mascot-sink");
        popcornMascot.classList.add("mascot-prize");
        mascotChat.innerHTML = "<strong>Poppy:</strong> KAMU MENANG! Mulai sekarang aku ikut kamu, ya! ";
        document.body.classList.add("perfect-score");
    } else if (score >= 60) {
        feedback.innerHTML = '<span class="reaction-face"></span><strong>PEMUTARAN YANG HEBAT!</strong><br>Skor akhirmu: ' + score + ' / ' + MAX_SCORE + '. Jawaban benar: ' + (score / POINTS_PER_QUESTION) + ' dari ' + TOTAL_QUESTIONS + '. Poppy bangga sama kamu!';
        mascotChat.innerHTML = "<strong>Poppy:</strong> Keren! Kita hampir sempurna. Mau coba lagi biar aku bisa ikut pulang?";
    } else {
        feedback.innerHTML = '<span class="reaction-face"></span><strong>INI BELUM AKHIR CERITA!</strong><br>Skor akhirmu: ' + score + ' / ' + MAX_SCORE + '. Jawaban benar: ' + (score / POINTS_PER_QUESTION) + ' dari ' + TOTAL_QUESTIONS + '. Yuk, coba lagi!';
        mascotChat.innerHTML = "<strong>Poppy:</strong> Jangan menyerah! Film favoritmu pasti bisa kamu kenali. ";
    }
    const correctCount = score / POINTS_PER_QUESTION;
    const finalResult = {
        score: score,
        correct: correctCount,
        total: TOTAL_QUESTIONS,
        date: new Date().toLocaleDateString("id-ID")
    };
    try {
        localStorage.setItem("framequiz-result", JSON.stringify(finalResult));
    } catch (error) {
        // Kartu hasil tetap dapat dibuka melalui data pada URL.
    }
    nextButton.textContent = "Lihat kartu hasil →";
    nextButton.style.display = "inline-block";
    nextButton.disabled = false;
    nextButton.removeEventListener("click", nextQuestion);
    nextButton.addEventListener("click", showResultPage);
    nextButton.textContent = "Lihat kartu hasil →";
}

function showResultPage() {
    document.body.classList.add("page-leave");
    const resultUrl = "result.html?score=" + score + "&correct=" + (score / POINTS_PER_QUESTION) + "&total=" + TOTAL_QUESTIONS;
    setTimeout(function () {
        window.location.href = resultUrl;
    }, 260);
}

function restartQuiz() {
    clearTimeout(autoAdvanceTimeout);
    document.body.classList.remove("perfect-score");
    popcornMascot.classList.remove("mascot-pop", "mascot-sink", "mascot-prize");
    currentQuestion = 0;
    score = 0;
    nextButton.removeEventListener("click", showResultPage);
    nextButton.addEventListener("click", nextQuestion);
    showQuestion();
}

hintButton.addEventListener("click", showHint);
popcornMascot.addEventListener("click", function () {
    if (instructionPanel.hidden === false) advanceInstruction();
    else talkToPoppy();
});
nextButton.addEventListener("click", nextQuestion);
instructionNext.addEventListener("click", advanceInstruction);
mascotChat.innerHTML = "<strong>Poppy:</strong> " + instructionLines[0];
