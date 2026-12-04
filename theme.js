// FRAMEQUIZ: satu pilihan tema dipakai konsisten di semua halaman.
const themeButton = document.getElementById("theme-button");
let savedTheme = "dark";
try {
    savedTheme = localStorage.getItem("framequiz-theme") || "dark";
} catch (error) {
    // Browser tertentu membatasi penyimpanan pada file://. Gunakan Live Server agar tema sinkron.
}

if (savedTheme === "light") {
    document.body.classList.add("light-mode");
}

function updateThemeButton() {
    if (document.body.classList.contains("light-mode")) {
        themeButton.textContent = "Mode Gelap";
        themeButton.setAttribute("aria-label", "Aktifkan mode gelap");
    } else {
        themeButton.textContent = "Mode Terang";
        themeButton.setAttribute("aria-label", "Aktifkan mode terang");
    }
}

updateThemeButton();
themeButton.addEventListener("click", function () {
    document.body.classList.toggle("light-mode");
    try {
        if (document.body.classList.contains("light-mode")) {
            localStorage.setItem("framequiz-theme", "light");
        } else {
            localStorage.setItem("framequiz-theme", "dark");
        }
    } catch (error) {
        // Tema tetap berganti pada halaman aktif meskipun penyimpanan browser dibatasi.
    }
    updateThemeButton();
});

document.body.classList.add("page-enter");
const pageLinks = document.querySelectorAll('a[href$=".html"]');
for (let i = 0; i < pageLinks.length; i++) {
    pageLinks[i].addEventListener("click", function (event) {
        const target = pageLinks[i].getAttribute("href");
        const current = window.location.pathname.split("/").pop();
        if (target === current || event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) return;
        event.preventDefault();
        document.body.classList.add("page-leave");
        setTimeout(function () { window.location.href = target; }, 260);
    });
}
