$(document).ready(function(){
    // Navbar effect on scroll
    $(window).scroll(function() {
        if ($(this).scrollTop() > 50) {
            $('.main-navigation').addClass('scrolled');
        } else {
            $('.main-navigation').removeClass('scrolled');
        }
    });

    // Slider horizontal scroll control
    const slider = $('.product-slider');
    $('.slider-next').on('click', function() {
        slider.animate({ scrollLeft: slider.scrollLeft() + 310 }, 500);
    });
    $('.slider-prev').on('click', function() {
        slider.animate({ scrollLeft: slider.scrollLeft() - 310 }, 500);
    });
});