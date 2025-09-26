// jQuery document ready
$(document).ready(function(){

  // Fade in sections on scroll
  function checkFade() {
    $('.fade-section').each(function(){
      var top_of_element = $(this).offset().top;
      var bottom_of_element = top_of_element + $(this).outerHeight();
      var bottom_of_screen = $(window).scrollTop() + $(window).height();
      var top_of_screen = $(window).scrollTop();

      if ((bottom_of_screen > top_of_element) && (top_of_screen < bottom_of_element)){
        $(this).addClass('visible');
      }
    });
  }

  // Initial check
  checkFade();

  // On scroll
  $(window).scroll(function(){
    checkFade();
  });

  // Smooth scroll for navbar links
  $('.nav-link').click(function(e){
    if(this.hash !== ""){
      e.preventDefault();
      var hash = this.hash;
      $('html, body').animate({
        scrollTop: $(hash).offset().top
      }, 800);
    }
  });

});
