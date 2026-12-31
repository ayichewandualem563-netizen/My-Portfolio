document.addEventListener("DOMContentLoaded", function () {

    // Copyright Year
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // Read More Function
    const readMoreButtons =
        document.querySelectorAll(".ad-card button");

    const detailsBox =
        document.getElementById("ad-details");

    readMoreButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            const card = this.closest(".ad-card");

            const title =
                card.querySelector("h3").textContent;

            const description =
                card.querySelector("p").textContent;

            detailsBox.innerHTML = `
                <h2>${title}</h2>

                <p>${description}</p>

                <p>
                    More information about ${title}
                    will be available soon.
                </p>

                <button id="close-details">
                    Close
                </button>
            `;

            detailsBox.style.display = "block";

            document.getElementById("close-details")
                .addEventListener("click", function() {

                    detailsBox.style.display = "none";

                });

            detailsBox.scrollIntoView({
                behavior: "smooth"
            });

        });

    });

    // Contact Form Function
    const contactForm =
        document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function(event) {

            event.preventDefault();

            const name =
                document.getElementById("name").value;

            alert(
                "Thank you, " + name +
                "! Your message has been received."
            );

            contactForm.reset();

        });

    }

});
