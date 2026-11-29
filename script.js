
// =========================================
// VOLARÉ - JAVASCRIPT
// =========================================


// =========================================
// 1. MOBILE NAVIGATION
// =========================================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", isOpen);

});


// Close menu when a navigation link is clicked

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// =========================================
// 2. FEEDBACK FORM VALIDATION
// =========================================

const feedbackForm = document.getElementById("feedback-form");

const feedbackStatus = document.getElementById(
    "feedback-message-status"
);

feedbackForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("feedback-name").value.trim();

    const email = document.getElementById("feedback-email").value.trim();

    const rating = document.getElementById("rating").value;

    const message = document.getElementById(
        "feedback-message"
    ).value.trim();


    // Check required information

    if (!name || !email || !rating || !message) {

        feedbackStatus.textContent =
            "Please complete all the required fields.";

        return;

    }


    // Check email format

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        feedbackStatus.textContent =
            "Please enter a valid email address.";

        return;

    }


    // Show success message

    feedbackStatus.textContent =
        "Thank you for sharing your feedback with Volaré!";


    // Clear the form

    feedbackForm.reset();

});


// =========================================
// 3. CUSTOM ORDER FORM
// =========================================

const customOrderForm = document.getElementById(
    "custom-order-form"
);

customOrderForm.addEventListener("submit", function (event) {

    event.preventDefault();


    // Get customer information

    const name = document.getElementById("customer-name").value.trim();

    const email = document.getElementById("customer-email").value.trim();

    const colors = document.getElementById("bead-colors").value.trim();

    const style = document.getElementById("bracelet-style").value;

    const specialDetails = document.getElementById(
        "special-details"
    ).value.trim();

    const description = document.getElementById(
        "design-description"
    ).value.trim();


    // Check required fields

    if (!name || !style || !description) {

        alert("Please complete all required fields.");

        return;

    }


    // Prepare the order message

    const orderMessage = `
Hello Volaré!

I would like to request a custom bracelet.

Name: ${name}

Email: ${email || "Not provided"}

Favorite Colors: ${colors || "Not specified"}

Bracelet Style: ${style}

Special Details: ${specialDetails || "None"}

Design Description: ${description}

Thank you!
    `;


    // Create Instagram contact message

    const instagramURL =
        "https://www.instagram.com/volare03brand/";


    // Show the customer their order details

    alert(
        "Your design details are ready! " +
        "You can now contact Volaré on Instagram."
    );


    // Copy order details to clipboard

    if (navigator.clipboard && window.isSecureContext) {

        navigator.clipboard.writeText(orderMessage)
            .then(function () {

                alert(
                    "Your order message has been copied! " +
                    "Paste it into your Instagram message."
                );

                window.open(instagramURL, "_blank");

            })
            .catch(function () {

                window.open(instagramURL, "_blank");

            });

    } else {

        window.open(instagramURL, "_blank");

    }

});


// =========================================
// 4. SMOOTH NAVIGATION
// =========================================

const allNavigationLinks = document.querySelectorAll(
    'a[href^="#"]'
);

allNavigationLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = link.getAttribute("href");

        const targetSection = document.querySelector(targetId);

        if (targetSection) {

            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


// =========================================
// 5. WELCOME MESSAGE IN CONSOLE
// =========================================

console.log("Welcome to Volaré!");

console.log(
    "Every bracelet tells a story. Make yours unforgettable."
);
