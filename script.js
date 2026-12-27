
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


// =====================================
// PROFESSIONAL RESUME + BIO-DATA PRINT
// =====================================

async function printBothDocuments() {

    // Open immediately to avoid popup blocking
    const printWindow = window.open("", "_blank");

    if (!printWindow) {
        alert("Please allow pop-ups to print your documents.");
        return;
    }

    printWindow.document.write("<h3>Preparing your documents...</h3>");

    try {

        const [resumeResponse, bioResponse, indexResponse] =
            await Promise.all([
                fetch("resume.html"),
                fetch("biodata.html"),
                fetch("index.html")
            ]);

        if (!resumeResponse.ok || !bioResponse.ok || !indexResponse.ok) {
            throw new Error("Unable to load website pages.");
        }

        const [resumeHTML, bioHTML, indexHTML] = await Promise.all([
            resumeResponse.text(),
            bioResponse.text(),
            indexResponse.text()
        ]);

        const parser = new DOMParser();

        const resumeDoc = parser.parseFromString(resumeHTML, "text/html");
        const bioDoc = parser.parseFromString(bioHTML, "text/html");
        const indexDoc = parser.parseFromString(indexHTML, "text/html");

        const resumeContent = resumeDoc.querySelector("main");
        const bioContent = bioDoc.querySelector("main");

        if (!resumeContent || !bioContent) {
            throw new Error("Resume or Bio-data content missing.");
        }

        // Find your actual profile photograph
        const photoElement =
            bioDoc.querySelector(".bio-avatar img") ||
            indexDoc.querySelector(".hero-image img");

        const photoURL = photoElement
            ? new URL(photoElement.getAttribute("src"), window.location.href).href
            : null;

        // Add photo to resume heading
        const resumePhoto = photoURL
            ? `<img class="print-photo" src="${photoURL}" alt="Ganesh">`
            : "";

        const resumeHeader = `
            <div class="print-header">
                <div>
                    <h1>GANESH</h1>
                    <p>B.E. Engineering Student</p>
                    <p>Moodlakatte Institute Of Technology</p>
                </div>
                ${resumePhoto}
            </div>
        `;

        // Replace Bio-data avatar with actual photograph
        const bioAvatar = bioContent.querySelector(".bio-avatar");

        if (bioAvatar && photoURL) {
            bioAvatar.innerHTML =
                `<img src="${photoURL}" alt="Ganesh" class="print-photo">`;
        }

        // Remove unnecessary online-only elements
        resumeContent.querySelectorAll(".reveal").forEach(el => {
            el.classList.remove("reveal", "active");
        });

        bioContent.querySelectorAll(".reveal").forEach(el => {
            el.classList.remove("reveal", "active");
        });

        printWindow.document.open();

        printWindow.document.write(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <title>Ganesh - Resume and Bio-data</title>

                <style>
                    @page {
                        size: A4;
                        margin: 14mm;
                    }

                    * {
                        box-sizing: border-box;
                    }

                    body {
                        font-family: Arial, sans-serif;
                        background: white;
                        color: black;
                        font-size: 10pt;
                        line-height: 1.45;
                        margin: 0;
                    }

                    main {
                        width: 100%;
                        max-width: none;
                        margin: 0;
                        padding: 0;
                        background: white;
                    }

                    .print-header {
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                        border-bottom: 2px solid black;
                        padding-bottom: 12px;
                        margin-bottom: 14px;
                    }

                    .print-header h1 {
                        font-size: 23pt;
                        margin: 0 0 5px;
                        letter-spacing: 1px;
                    }

                    .print-header p {
                        margin: 2px 0;
                    }

                    .print-photo {
                        width: 30mm;
                        height: 36mm;
                        object-fit: cover;
                        border: 1px solid black;
                        border-radius: 0;
                    }

                    .resume-heading {
                        text-align: center;
                        margin-bottom: 14px;
                    }

                    h1, h2, h3, p, li, span, strong {
                        color: black !important;
                        text-shadow: none !important;
                    }

                    h1 {
                        font-size: 19pt;
                    }

                    h2 {
                        font-size: 12pt;
                        border-bottom: 1px solid black;
                        padding-bottom: 4px;
                        margin: 15px 0 7px;
                    }

                    h3 {
                        font-size: 10pt;
                        margin: 5px 0;
                    }

                    p {
                        margin: 4px 0;
                    }

                    ul {
                        padding-left: 20px;
                    }

                    li {
                        margin-bottom: 3px;
                    }

                    .resume-card,
                    .skill-item,
                    .bio-details,
                    .bio-profile {
                        background: white !important;
                        color: black !important;
                        border: 1px solid #999 !important;
                        border-radius: 0 !important;
                        box-shadow: none !important;
                        padding: 9px !important;
                        margin-bottom: 7px;
                    }

                    .skills-grid {
                        display: grid;
                        grid-template-columns: 1fr 1fr;
                        gap: 7px;
                    }

                    .bio-avatar {
                        background: white !important;
                        border: none !important;
                    }

                    .bio-avatar img {
                        width: 30mm;
                        height: 36mm;
                        object-fit: cover;
                    }

                    .resume-tag {
                        border: 1px solid black;
                        background: white !important;
                        padding: 2px 5px;
                    }

                    .muted-text,
                    .resume-subtitle {
                        color: #333 !important;
                    }

                    .print-page-break {
                        break-before: page;
                        page-break-before: always;
                    }

                    section, .resume-card, .skill-item {
                        break-inside: avoid;
                        page-break-inside: avoid;
                    }

                    .print-header,
                    .resume-heading {
                        break-inside: avoid;
                    }

                    @media screen {
                        body {
                            max-width: 210mm;
                            margin: 20px auto;
                            padding: 15mm;
                            box-shadow: 0 0 8px #aaa;
                        }
                    }

                    @media print {
                        body {
                            margin: 0;
                            padding: 0;
                        }

                        .print-page-break {
                            display: block;
                        }
                    }
                </style>
            </head>

            <body>

                ${resumeHeader}

                ${resumeContent.outerHTML}

                <div class="print-page-break"></div>

                ${bioContent.outerHTML}

            </body>
            </html>
        `);

        printWindow.document.close();

        // Wait until photographs have loaded
        await new Promise(resolve => {
            const images = Array.from(printWindow.document.images);

            Promise.all(images.map(img => {
                if (img.complete) return Promise.resolve();

                return new Promise(done => {
                    img.onload = done;
                    img.onerror = done;
                });
            })).then(resolve);
        });

        printWindow.focus();
        printWindow.print();

    } catch (error) {

        console.error(error);
        printWindow.close();

        alert("Unable to prepare the PDF. Please try again.");
    }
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
