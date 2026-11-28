
// Navbar menu button ko select karna
const menuBtn = document.getElementById("menuBtn");

// Navigation links ko select karna
const navLinks = document.getElementById("navLinks");

// Button click hone par menu open/close hoga
menuBtn.addEventListener("click", function() {

    navLinks.classList.toggle("show");

});

// Kisi navigation link par click karne ke baad menu close hoga
document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {
        navLinks.classList.remove("show");
    });

});


// Contact Form ko select karna
const contactForm = document.getElementById("contactForm");

// Form status message ko select karna
const formStatus = document.getElementById("formStatus");

// Form submit hone par
contactForm.addEventListener("submit", function(event) {

    // Page reload hone se rokna
    event.preventDefault();

    // Input fields ki values lena
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    // Apna actual email address yahan likhna
    const recipientEmail = "your-email@example.com";

    // Email ka subject aur body banana
    const emailSubject = encodeURIComponent(subject);

    const emailBody = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage: " + message
    );

    // Email application open karna
    const mailtoLink =
        "mailto:" + recipientEmail +
        "?subject=" + emailSubject +
        "&body=" + emailBody;

    formStatus.textContent =
        "Opening your email application...";

    window.location.href = mailtoLink;

});
