



//팩트체크

$(function() {
  $('.qna').each(function(index) {
    $(this).hover(
      function() {
        $('.img_text' + (index + 1)).fadeIn(200);
      },
      function() {
        $('.img_text' + (index + 1)).fadeOut(200);
      }
    );
  });
});


