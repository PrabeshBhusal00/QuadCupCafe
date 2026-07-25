
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("registerForm");

    if (!form) return;

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        clearErrors();

        let valid = true;

        const fullName = document.getElementById("fullname");
        const email = document.getElementById("email");
        const phone = document.getElementById("phone");
        const password = document.getElementById("password");
        const confirmPassword = document.getElementById("confirmPassword");
        const terms = document.getElementById("terms");

       
        if (fullName.value.trim().length < 3) {

            showError(fullName, "Enter your full name.");

            valid = false;

        } else {

            showSuccess(fullName);

        }

       

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.value.trim())) {

            showError(email, "Enter a valid email.");

            valid = false;

        } else {

            showSuccess(email);

        }

        

        const phonePattern =
            /^(98|97)\d{8}$/;

        const phoneValue =
            phone.value.replace(/\s+/g, "");

        if (!phonePattern.test(phoneValue)) {

            showError(
                phone,
                "Enter a valid Nepali mobile number."
            );

            valid = false;

        } else {

            showSuccess(phone);

        }

        

        if (password.value.length < 6) {

            showError(
                password,
                "Password must be at least 6 characters."
            );

            valid = false;

        } else {

            showSuccess(password);

        }

        
        if (confirmPassword.value !== password.value) {

            showError(
                confirmPassword,
                "Passwords do not match."
            );

            valid = false;

        } else {

            showSuccess(confirmPassword);

        }

        

        if (!terms.checked) {

            alert("Please accept the Terms & Conditions.");

            valid = false;

        }

        
        if (valid) {

            alert("Registration Successful!");

            form.reset();

            clearSuccess();

        }

    });

});


function showError(input, message) {

    input.classList.remove("success");

    input.classList.add("error");

    const error = document.createElement("small");

    error.className = "error-message";

    error.innerText = message;

    input.parentElement.appendChild(error);

}

function showSuccess(input) {

    input.classList.remove("error");

    input.classList.add("success");

}

function clearErrors() {

    document
        .querySelectorAll(".error-message")
        .forEach(function (item) {

            item.remove();

        });

    document
        .querySelectorAll(".error")
        .forEach(function (item) {

            item.classList.remove("error");

        });

}

function clearSuccess() {

    document
        .querySelectorAll(".success")
        .forEach(function (item) {

            item.classList.remove("success");

        });

}