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
// Read More Button Function

const readMoreButtons =
document.querySelectorAll(".ad-card button");

const details = {

    "Education":
    "University announcements, admission information and educational opportunities.",

    "Job Opportunities":
    "Find job vacancies and employment opportunities.",

    "Business":
    "Discover business advertisements and commercial services.",

    "Scholarship":
    "Find local and international scholarship opportunities.",

    "Training":
    "Discover professional training programs.",

    "Other Services":
    "Explore different services and announcements."

};

readMoreButtons.forEach(button => {

    button.addEventListener("click", function() {

        const card = this.closest(".ad-card");

        const title = card.querySelector("h3").innerText;

        const description = card.querySelector("p").innerText;

        const box = document.getElementById("ad-details");

        box.innerHTML = `
            <h2>${title}</h2>
            <p>${description}</p>
            <p>${details[title]}</p>
            <button onclick="closeDetails()">Close</button>
        `;

        box.hidden = false;

        box.scrollIntoView({
            behavior: "smooth"
        });

    });

});

function closeDetails() {
    document.getElementById("ad-details").hidden = true;
}

    "Job Opportunities":
    "Find job vacancies, employment announcements and career opportunities.",

    "Business":
    "Discover business advertisements, products and commercial services.",

    "Scholarship":
    "Find local and international scholarship opportunities.",

    "Training":
    "Discover professional training programs and skill development courses.",

    "Other Services":
    "Explore different services and important announcements."

};

alert(title + "\n\n" + description +
"\n\n" + details[title]);

    });
});
