// Get the theme button
const themeBtn = document.getElementById("themeBtn");

// Set your default state
let isDark = false;

// 1. Check the browser memory when the page loads
if (localStorage.getItem("portfolioTheme") === "dark") {
    isDark = true;
    themeBtn.innerText = "🌞 Light Mode";
} else {
    isDark = false;
    themeBtn.innerText = "🌙 Dark Mode";
}

// 2. Your click listener and boolean toggle logic
themeBtn.addEventListener("click", function() {
    
    // Flip the state (true becomes false, false becomes true)
    isDark = !isDark;

    // Apply the changes based on the new state
    if (isDark) {
        document.body.classList.add("dark-mode");
        localStorage.setItem("portfolioTheme", "dark");
        themeBtn.innerText = "🌞 Light Mode";
    } else {
        document.body.classList.remove("dark-mode");
        localStorage.setItem("portfolioTheme", "light");
        themeBtn.innerText = "🌙 Dark Mode";
    }
    
});