
// =====================================
// GANESH - PERSONAL PORTFOLIO
// JavaScript and jQuery Functionality
// =====================================

// JavaScript: Welcome message
document.addEventListener("DOMContentLoaded", function () {
    console.log("Welcome to Ganesh's Personal Portfolio!");

    // Highlight active navigation link
    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".nav-links a").forEach(function (link) {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
        }
    });
});


// JavaScript: Current year in footer
const footerYear = new Date().getFullYear();

document.querySelectorAll("footer p").forEach(function (paragraph) {
    if (paragraph.textContent.includes("©")) {
        paragraph.textContent = paragraph.textContent.replace(/\d{4}/, footerYear);
    }
});


// jQuery: Page animations and interactions
$(document).ready(function () {

    // Smooth scrolling for internal section links
    $("a[href^='#']").on("click", function (event) {
        const target = $(this).attr("href");

        if (target.length > 1 && $(target).length) {
            event.preventDefault();

            $("html, body").animate({
                scrollTop: $(target).offset().top - 70
            }, 600);
        }
    });

    // Profile card hover effect
    $(".profile-card").hover(
        function () {
            $(this).css("border-color", "#38bdf8");
        },
        function () {
            $(this).css("border-color", "#263b58");
        }
    );

    // About section animation
    $(".about-box").hide().fadeIn(1000);

    // Navigation link click effect
    $(".nav-links a").on("click", function () {
        $(".nav-links a").removeClass("active");
        $(this).addClass("active");
    });

    console.log("jQuery functionality loaded successfully!");
});

// =====================================
// CONTACT FORM VALIDATION
// JavaScript and jQuery
// =====================================

// JavaScript form validation

document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.getElementById("contactForm");

    if (!contactForm) return;

    contactForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const formMessage = document.getElementById("formMessage");
        const submitButton = contactForm.querySelector('button[type="submit"]');

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.ok) {
                formMessage.className = "form-message success";
                formMessage.textContent =
                    "Thank you! Your message has been sent successfully.";
                contactForm.reset();
            } else {
                throw new Error("Message could not be sent.");
            }

        } catch (error) {
            formMessage.className = "form-message error";
            formMessage.textContent =
                "Sorry! Message sending failed. Please try again.";
        }

        submitButton.disabled = false;
        submitButton.textContent = "Send Message";
    });
});
