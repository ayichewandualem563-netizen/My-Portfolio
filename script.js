// Welcome message
document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to My Portfolio!");

    // Update copyright year
    const footer = document.querySelector("footer p");

    if (footer) {
        const year = new Date().getFullYear();
        footer.textContent =
            "Copyright © " + year + " My Portfolio";
    }

    // Explore More button
    const exploreButton =
        document.querySelector("#home a");

    if (exploreButton) {
        exploreButton.addEventListener("click", function () {
            console.log("Welcome to About Me section!");
        // Contact Form
const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value;

        alert("Thank you " + name + "! Your message has been received.");

        contactForm.reset();


    }

});
