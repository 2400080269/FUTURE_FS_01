const form = document.getElementById("contact-form");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (form) {
    form.addEventListener("submit", function(e) {
        e.preventDefault();
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !message) {
            alert("Please fill all fields.");
            return;
        }

        alert("Thank you! Your message was submitted in demo mode.");
        form.reset();
    });
}

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => navLinks.classList.toggle("show"));
    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => navLinks.classList.remove("show"));
    });
}
