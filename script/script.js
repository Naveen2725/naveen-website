
const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

// MOBILE MENU

menuBtn.addEventListener("click", function () {

    navbar.classList.toggle("active");

    if (navbar.classList.contains("active")) {
        menuBtn.textContent = "✕";
    } else {
        menuBtn.textContent = "☰";
    }

});

// CLOSE MENU AFTER CLICKING A LINK

const navLinks = document.querySelectorAll("#navbar a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navbar.classList.remove("active");
        menuBtn.textContent = "☰";

    });

});

// COPY EMAIL

const copyBtn = document.getElementById("copyBtn");

copyBtn.addEventListener("click", async function() {

    const email = "naveenkumarmarimuthu27@gmail.com";

    try {

        await navigator.clipboard.writeText(email);

        copyBtn.textContent = "Copied!";

    } catch (error) {

        copyBtn.textContent = "Copy manually: " + email;

    }

    setTimeout(function() {

        copyBtn.textContent = "Copy Email";

    }, 2000);

});
