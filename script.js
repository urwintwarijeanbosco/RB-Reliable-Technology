
const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
});

document.getElementById("current-year").textContent =
    new Date().getFullYear();

document.getElementById("contact-form").addEventListener("submit", (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const name = form.elements["name"].value.trim();
    const email = form.elements["email"].value.trim();
    const request = form.elements["request"].value;
    const message = form.elements["message"].value.trim();

    const subject = encodeURIComponent(
        "Website enquiry: " + request
    );

    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\nRequest: " + request +
        "\nMessage: " + message
    );

    
    document.getElementById("form-status").textContent =
    "Preparing your enquiry...";

    // Replace this placeholder with the company's confirmed email address.
    const companyEmail ="rbreliabletech@gmail.com";

    if (!companyEmail) {
        document.getElementById("form-status").textContent =
            "The form is working, but the company's email address has not been added yet.";
        return;
    }

    window.location.href =
    "https://mail.google.com/mail/?view=cm&fs=1&to=" +
    encodeURIComponent(companyEmail) +
    "&su=" + subject +
    "&body=" + body;
});
