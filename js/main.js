// getting the menu button
const menuBtn = document.querySelector("#menuBtn");

// getting the navbar menu
const navMenu = document.querySelector("#navMenu");

// getting all navbar links
const navLinks = document.querySelectorAll(".nav-link");

// when user clicks the menu button
menuBtn.addEventListener("click", function () {
    // show or hide the mobile menu
    navMenu.classList.toggle("show-menu");
});

// checking each navbar link
for (let i = 0; i < navLinks.length; i++) {
    // when user clicks a link
    navLinks[i].addEventListener("click", function () {
        // close the mobile menu
        navMenu.classList.remove("show-menu");
    });
}