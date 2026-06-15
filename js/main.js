// getting the menu button from the page
var menuBtn = document.getElementById("menuBtn");

// getting the navbar menu from the page
var navMenu = document.getElementById("navMenu");

// getting all navbar links from the page
var navLinks = document.querySelectorAll(".nav-link");

// when user clicks the menu button
menuBtn.addEventListener("click", function () {
    // show or hide the mobile menu
    navMenu.classList.toggle("show-menu");
});

// checking each navbar link one by one
for (var i = 0; i < navLinks.length; i++) {
    // when user clicks a navbar link
    navLinks[i].addEventListener("click", function () {
        // close the mobile menu after clicking
        navMenu.classList.remove("show-menu");
    });
}
