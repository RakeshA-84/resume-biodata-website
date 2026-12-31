// Welcome message
$(document).ready(function () {

    console.log("Portfolio Website Loaded Successfully!");

    // Smooth card animation
    $(".card").hide().fadeIn(1000);

    // Navigation hover effect
    $(".navbar ul li a").hover(
        function () {
            $(this).css("color", "#fca311");
        },
        function () {
            $(this).css("color", "white");
        }
    );

    // Welcome message
    $(".hero-content").hide().fadeIn(1500);
 
function printResume() {
    window.print();
}

$(document).ready(function () {

    // Fade-in effect for cards
    $(".card").hide().fadeIn(1000);

    // Fade-in effect for homepage
    $(".hero-content").hide().fadeIn(1500);

    // Navigation hover effect
    $(".navbar ul li a").hover(
        function () {
            $(this).css("color", "#fca311");
        },
        function () {
            $(this).css("color", "white");
        }
    );

    // Contact form submission
    $("#contactForm").submit(function (event) {
        event.preventDefault();

        let name = $("#name").val();

        $("#formMessage").text(
            "Thank you " + name +
            "! Your form has been submitted successfully."
        );

        $("#contactForm")[0].reset();
    });

});

});