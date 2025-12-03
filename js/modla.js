$(function(){

//modal1 열기
$(document).on('click', '.btn', function () {
    $('#iteminfo_box').show();
  });

//modal1 닫기
$('.x_con').click(function(){
  $('#iteminfo_box').hide();
});





// 화면구성(탭 메뉴)
// 초기설정
  $('article').hide();        // 모든 콘텐츠 숨기기
  $('#list_1').show();        // 첫 번째 콘텐츠만 보이기

  // 탭 클릭 이벤트
  $('.category_tabs li a').click(function(e){
    e.preventDefault();       // a 태그 기본 동작 막기

   //탭메뉴 변화  =>1. 모든 메뉴에 클래스 제거 + 2. 클릭한 직접적인 메뉴에만 클래스 적용
    $('.category_tabs .tab-item').removeClass('selected');
    $(this).addClass('selected');

    //탭내용 변화 => 1. 모든 내용 숨김 + 2. 클릭한 직접적인 메뉴의 내용만 보임
    $('article').hide();
    $($(this).attr('href')).show();
    return false; //여기까지만 실행
  });






});