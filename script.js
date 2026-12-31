document.addEventListener("DOMContentLoaded", function () {

    // Welcome message
    console.log("Welcome to My Portfolio!");

    // Update copyright year
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // Contact Form
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("name").value;

            alert("Thank you " + name + "! Your message has been received.");

            contactForm.reset();

        });

    }

});
