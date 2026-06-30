const contactForm = document.querySelector("#contactForm");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");

const nameError = document.querySelector(".name-error");
const emailError = document.querySelector(".email-error");
const messageError = document.querySelector(".message-error");
const successMsg = document.querySelector("#successMsg");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault(); // Stop page refresh

    // 1. Hide all messages to start fresh
    nameError.classList.remove("show-error");
    emailError.classList.remove("show-error");
    messageError.classList.remove("show-error");
    successMsg.classList.remove("show-success");

    let hasError = false;

    // 2. Check Name
    if (nameInput.value === "") {
        nameError.classList.add("show-error");
        hasError = true;
    }

    // 3. Check Email (Using the .includes() shortcut!)
    if (emailInput.value === "" || emailInput.value.includes("@") === false) {
        emailError.classList.add("show-error");
        hasError = true;
    }

    // 4. Check Message
    if (messageInput.value === "") {
        messageError.classList.add("show-error");
        hasError = true;
    }

    // 5. Success Check!
    if (hasError === false) {
        successMsg.classList.add("show-success");
        contactForm.reset(); // Shortcut to clear every input box instantly!
    }
});