const themeBtn = document.getElementById("themeBtn");

let darkMode = false;

themeBtn.addEventListener("click", function () {
    darkMode = !darkMode;

    if (darkMode) {
        document.documentElement.style.setProperty("--background", "#171923");
        document.documentElement.style.setProperty("--card", "rgba(37, 42, 56, 0.9)");
        document.documentElement.style.setProperty("--text", "#ffffff");

        themeBtn.textContent = "☀️ Light Theme";
    } else {
        document.documentElement.style.setProperty("--background", "#f4f5fb");
        document.documentElement.style.setProperty("--card", "rgba(255, 255, 255, 0.8)");
        document.documentElement.style.setProperty("--text", "#252541");

        themeBtn.textContent = "🌙 Dark Theme";
    }
});

