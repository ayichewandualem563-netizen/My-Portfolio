document.addEventListener("DOMContentLoaded", function () {

    const buttons = document.querySelectorAll(".ad-card button");

    buttons.forEach(function(button) {

        button.addEventListener("click", function() {

            const card = this.closest(".ad-card");

            const title = card.querySelector("h3").textContent;
            const description = card.querySelector("p").textContent;

            const detailsBox = document.getElementById("ad-details");

            detailsBox.innerHTML = `
                <h2>${title}</h2>
                <p>${description}</p>
                <p>More information about ${title} will be available soon.</p>
                <button id="close-details">Close</button>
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

});
document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;

    alert("Thank you, " + name + "! Your message has been received.");

    this.reset();
});
