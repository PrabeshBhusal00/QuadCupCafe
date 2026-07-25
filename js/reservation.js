
$(document).ready(function () {

    

    if ($("#date").length) {

        $("#date").datepicker({

            minDate: 0,
            dateFormat: "dd-mm-yy",
            changeMonth: true,
            changeYear: true

        });

    }

    

    $("#reservationForm").submit(function (event) {

        event.preventDefault();

        $(".error-message").remove();

        $("input, select, textarea")
            .removeClass("error success");

        let valid = true;

        const name = $("#name");
        const phone = $("#phone");
        const email = $("#email");
        const date = $("#date");
        const time = $("#time");
        const guests = $("#guests");
        const message = $("#message");

       

        if ($.trim(name.val()).length < 3) {

            showError(name, "Please enter your full name.");
            valid = false;

        } else {

            showSuccess(name);

        }

        

        const phonePattern = /^(98|97)\d{8}$/;

        if (!phonePattern.test($.trim(phone.val()))) {

            showError(phone, "Enter a valid Nepali mobile number.");
            valid = false;

        } else {

            showSuccess(phone);

        }

        if ($.trim(email.val()) !== "") {

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test($.trim(email.val()))) {

                showError(email, "Enter a valid email address.");
                valid = false;

            } else {

                showSuccess(email);

            }

        }


        if ($.trim(date.val()) === "") {

            showError(date, "Please select a reservation date.");
            valid = false;

        } else {

            showSuccess(date);

        }

        
        if ($.trim(time.val()) === "") {

            showError(time, "Please select a reservation time.");
            valid = false;

        } else {

            showSuccess(time);

        }

        
        if (guests.val() === "") {

            showError(guests, "Please select the number of guests.");
            valid = false;

        } else {

            showSuccess(guests);

        }

        
        if ($.trim(message.val()) !== "" &&
            $.trim(message.val()).length < 10) {

            showError(message,
                "Message should contain at least 10 characters.");

            valid = false;

        } else if ($.trim(message.val()) !== "") {

            showSuccess(message);

        }

        

        if (valid) {

            alert("Reservation submitted successfully!");

            this.reset();

            $("input, select, textarea")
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