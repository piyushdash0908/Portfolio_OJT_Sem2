// getting the theme button from the page
var themeBtn = document.getElementById("themeBtn");

// getting the saved theme from browser storage
var savedTheme = localStorage.getItem("portfolioTheme");

// keeping the current theme name in a simple variable
var currentTheme = "light";

// checking if the saved theme is dark
if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    currentTheme = "dark";
}

// when user clicks the theme button
themeBtn.addEventListener("click", function () {
    // switch dark mode on or off
    document.body.classList.toggle("dark-mode");

    // save the new theme after the click
    if (currentTheme === "light") {
        localStorage.setItem("portfolioTheme", "dark");
        currentTheme = "dark";
    } else {
        localStorage.setItem("portfolioTheme", "light");
        currentTheme = "light";
    }
});
