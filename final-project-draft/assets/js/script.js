const darkButton = document.querySelector("#dark-mode-toggle");

darkButton.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        darkButton.textContent = "Light Mode";
        darkButton.setAttribute("aria-pressed", "true");
    } else {
        darkButton.textContent = "Dark Mode";
        darkButton.setAttribute("aria-pressed", "false");
    }
});

$(document).ready(function () {

    $('.center').slick({
        centerMode: true,
        centerPadding: '60px',
        slidesToShow: 3,
        arrows: true,
        dots: true,

        responsive: [
            {
                breakpoint: 768,
                settings: {
                    arrows: false,
                    centerMode: true,
                    centerPadding: '40px',
                    slidesToShow: 1
                }
            },
            {
                breakpoint: 480,
                settings: {
                    arrows: false,
                    centerMode: true,
                    centerPadding: '30px',
                    slidesToShow: 1
                }
            }
        ]
    });

});