(function ($) {

    "use strict";

        // PRE loader
        $(window).load(function(){
          $('.preloader').delay(100).slideUp('slow'); // set duration in brackets    
        });


        //Navigation Section
        $('.navbar-collapse a').on('click',function(){
          $(".navbar-collapse").collapse('hide');
        });


      // smoothScroll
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
