/* =========================================
   KEERTHANA PET CARE
   JAVASCRIPT
========================================= */


/* CONTACT FORM */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        if (name !== "") {

            alert(
                "Thank you, " +
                name +
                "! Your message has been received. 🐾"
            );

            contactForm.reset();

        }

    });

}


/* LOGIN FORM */

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email =
            document.getElementById("loginEmail").value.trim();

        const password =
            document.getElementById("loginPassword").value.trim();


        if (email === "" || password === "") {

            alert("Please enter your email and password.");

            return;

        }


        alert(
            "Login successful! Welcome to Keerthana Pet Care 🐾"
        );

        loginForm.reset();

    });

}


/* IMAGE FALLBACK */

document.querySelectorAll("img").forEach(function(image) {

    image.addEventListener("error", function() {

        this.style.background = "#eaf7f2";

        this.alt = "Pet Care Image";

    });

});