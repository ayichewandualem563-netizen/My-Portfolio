document.addEventListener("DOMContentLoaded", function () {

    // Read More Button Function
    const buttons = document.querySelectorAll(".ad-card button");

    const details = {
        "Education":
        "University announcements, admission information and educational opportunities.",

        "Job Opportunities":
        "Find job vacancies, employment announcements and career opportunities.",

        "Business":
        "Discover business advertisements, products and commercial opportunities.",

        "Scholarship":
        "Find local and international scholarship opportunities.",

        "Training":
        "Discover professional training programs and skill development opportunities.",

        "Other Services":
        "Explore different services and important announcements."
    };

    buttons.forEach(function(button) {

        button.addEventListener("click", function() {

            const card = this.closest(".ad-card");

            const title = card.querySelector("h3").textContent;

            const description = card.querySelector("p").textContent;

            const detailsBox = document.getElementById("ad-details");

            detailsBox.innerHTML = `
                <h2>${title}</h2>

                <p>${description}</p>

                <p>${details[title]}</p>

                <button onclick="closeDetails()">
                    Close
                </button>
            `;

            detailsBox.style.display = "block";

            detailsBox.scrollIntoView({
                behavior: "smooth"
            });

        });

    });

});

// Close Details Function
function closeDetails() {

    document.getElementById("ad-details").style.display = "none";

}
