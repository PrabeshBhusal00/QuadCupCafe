
$(document).ready(function () {

    $("#contactForm").submit(function (event) {

        event.preventDefault();

        $(".error-message").remove();

        $("input, textarea")
            .removeClass("error success");

        let valid = true;

        const name = $("#name");
        const email = $("#email");
        const subject = $("#subject");
        const message = $("#message");

        
        if ($.trim(name.val()).length < 3) {

            showError(name, "Please enter your full name.");

            valid = false;

        } else {

            showSuccess(name);

        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test($.trim(email.val()))) {

            showError(email, "Please enter a valid email address.");

            valid = false;

        } else {

            showSuccess(email);

        }

        if ($.trim(subject.val()).length < 3) {

            showError(subject, "Please enter a subject.");

            valid = false;

        } else {

            showSuccess(subject);

        }

        if ($.trim(message.val()).length < 10) {

            showError(
                message,
                "Message must contain at least 10 characters."
            );

            valid = false;

        } else {

            showSuccess(message);

        }

        
        if (valid) {

            alert("Your message has been sent successfully!");

            $("#contactForm")[0].reset();

            $("input, textarea")
                .removeClass("success");

        }

    });

});


function showError(element, message) {

    element
        .removeClass("success")
        .addClass("error");

    element.next(".error-message").remove();

    element.after(

        '<small class="error-message">' +
        message +
        '</small>'

    );

}

function showSuccess(element) {

    element
        .removeClass("error")
        .addClass("success");

}