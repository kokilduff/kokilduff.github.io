(function($) {
    "use strict";

    // Hide the preloader as soon as the HTML is ready.
    $(function() {
        $('.preloader').stop(true, true).fadeOut(250);
    });

    // Close mobile navigation after selecting a link.
    $('.navbar-collapse a').on('click', function() {
        $(".navbar-collapse").collapse('hide');
    });

    // Smooth scrolling navigation.
    $(function() {
        $('.navbar-default a, #home a').on('click', function(event) {
            var $anchor = $(this);

            $('html, body').stop().animate({
                scrollTop: $($anchor.attr('href')).offset().top - 49
            }, 1000);

            event.preventDefault();
        });
    });

})(jQuery);
