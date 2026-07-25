$(document).ready(function () {


let currentSlide = 0;

const slides = $(".slide");

slides.removeClass("active");
slides.eq(0).addClass("active");

setInterval(function () {

    slides.eq(currentSlide).removeClass("active");

    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    slides.eq(currentSlide).addClass("active");

}, 4000);

    $(".gallery-btn").click(function () {

        $(".gallery-btn").removeClass("active");

        $(this).addClass("active");

        const filter = $(this).data("filter");

        $(".gallery-btn").click(function () {

    $(".gallery-btn").removeClass("active");
    $(this).addClass("active");

    const filter = $(this).data("filter");

    $(".gallery-item").stop(true, true);

    if (filter === "all") {

        $(".gallery-item").fadeIn(300);

    } else {

        $(".gallery-item").each(function () {

            if ($(this).hasClass(filter)) {

                $(this).fadeIn(300);

            } else {

                $(this).fadeOut(300);

            }

        });

    }

});

    });

    $("body").append(`

        <div id="lightbox">

            <span id="close-lightbox">&times;</span>

            <img id="lightbox-image" src="" alt="Gallery Image">

        </div>

    `);

    $(".gallery-item img").click(function () {

        const image = $(this).attr("src");

        $("#lightbox-image").attr("src", image);

         $("#lightbox")
            .css("display", "flex")
            .hide()
            .fadeIn(300);

    });

    $("#close-lightbox").click(function () {

        $("#lightbox").fadeOut(300);

    });

    $("#lightbox").click(function (e) {

        if (e.target.id === "lightbox") {

            $("#lightbox").fadeOut(300);

        }

    });

});