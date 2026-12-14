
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

async function printBothDocuments() {
    const printWindow = window.open("", "_blank");

    if (!printWindow) {
        alert("Please allow pop-ups to print your documents.");
        return;
    }

    printWindow.document.write("<p>Preparing Resume and Bio-data...</p>");

    try {
        const [resumeResponse, bioResponse, cssResponse] = await Promise.all([
            fetch("resume.html"),
            fetch("biodata.html"),
            fetch("style.css")
        ]);

        if (!resumeResponse.ok || !bioResponse.ok || !cssResponse.ok) {
            throw new Error("Could not load the documents.");
        }

        const [resumeHTML, bioHTML, cssText] = await Promise.all([
            resumeResponse.text(),
            bioResponse.text(),
            cssResponse.text()
        ]);

        const parser = new DOMParser();

        const resumeDoc = parser.parseFromString(resumeHTML, "text/html");
        const bioDoc = parser.parseFromString(bioHTML, "text/html");

        const resumeContent = resumeDoc.querySelector("main");
        const bioContent = bioDoc.querySelector("main");

        if (!resumeContent || !bioContent) {
            throw new Error("Document content not found.");
        }

        printWindow.onload = async function () {
            if (printWindow.document.fonts) {
                await printWindow.document.fonts.ready;
            }

            printWindow.focus();
            printWindow.print();
        };

        printWindow.document.open();

        printWindow.document.write(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <title>Resume and Bio-data - Ganesh</title>

                <link rel="preconnect" href="https://fonts.googleapis.com">
                <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">

                <style>
                    ${cssText}

                    @page {
                        size: A4;
                        margin: 15mm;
                    }

                    @media print {
                        body {
                            background: white !important;
                            color: black !important;
                        }

                        main {
                            max-width: 100% !important;
                            margin: 0 !important;
                            padding: 0 !important;
                            background: white !important;
                            color: black !important;
                        }

                        main * {
                            color: black !important;
                            box-shadow: none !important;
                        }

                        .resume-card,
                        .bio-profile,
                        .bio-details {
                            background: white !important;
                            border: 1px solid #ddd !important;
                        }

                        .print-page-break {
                            break-before: page;
                            page-break-before: always;
                        }
                    }
                </style>
            </head>

            <body>
                ${resumeContent.outerHTML}

                <div class="print-page-break"></div>

                ${bioContent.outerHTML}
            </body>
            </html>
        `);

        printWindow.document.close();

    } catch (error) {
        printWindow.close();
        alert("Unable to prepare the documents. Please try again.");
        console.error(error);
    }
}
function printBothDocuments() {
    window.open("print.html", "_blank");
}

// Scroll Reveal Animation

$(document).ready(function () {

    function revealOnScroll() {

        $(".reveal").each(function () {

            let elementTop = $(this).offset().top;
            let windowBottom = $(window).scrollTop() + $(window).height();

            if (windowBottom > elementTop + 80) {
                $(this).addClass("active");
            }

        });

    }

    $(window).on("scroll", revealOnScroll);

    revealOnScroll();

});

/* Scroll Reveal for All Website Pages */

$(document).ready(function () {

    // Automatically select content from every page
    $(
        ".resume-heading, " +
        ".resume-section, " +
        ".resume-card, " +
        ".skills-grid, " +
        ".skill-item, " +
        ".bio-profile, " +
        ".bio-details, " +
        ".contact-info, " +
        ".contact-form-box"
    ).addClass("reveal");

    function revealOnScroll() {

        $(".reveal").each(function () {

            let elementTop = $(this).offset().top;
            let windowBottom = $(window).scrollTop() + $(window).height();

            if (windowBottom > elementTop + 80) {
                $(this).addClass("active");
            }

        });

    }

    $(window).on("scroll", revealOnScroll);

    revealOnScroll();

});
