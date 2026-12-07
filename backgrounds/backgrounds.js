//forest
(function(){
  var clickCount = 0;
  var backgroundImg = [
   'forestbg.jpg',
   'forestbg2.jpg',
   'forestbg3.jpg'
  ];


  $("#div1").on('click', function(){
    var i = clickCount % backgroundImg.length;
    $('body').css('background-image', 'url(' + backgroundImg[i] + ')');
    clickCount++;
  })
  .click();
})();

//beach
(function(){
  var clickCount = 0;
  var backgroundImg = [
   'beachbg.jpg',
   'beachbg2.jpg',
   'beachbg3.jpg'
  ];


  $("#div2").on('click', function(){
    var i = clickCount % backgroundImg.length;
    $('body').css('background-image', 'url(' + backgroundImg[i] + ')');
    clickCount++;
  })
  .click();
})();


//cafe


//cityscape
(function(){
  var clickCount = 0;
  var backgroundImg = [
   'citybg.jpg',
   'citybg2.jpg',
   'citybg3.jpg'
  ];


  $("#div4").on('click', function(){
    var i = clickCount % backgroundImg.length;
    $('body').css('background-image', 'url(' + backgroundImg[i] + ')');
    clickCount++;
  })
  .click();
})();

//sticky notes
function limitTextareaLine(e) {
    if(e.keyCode == 13 && $(this).val().split("\n").length >= $(this).attr('rows')) {
        return false;
    }
}


$(function() {
  $('textarea.limited').keydown(limitTextareaLine);
});




$(function blue() {
    $( "div" ).draggable();
});

var x = "<div class='darkBlue'><div class='close'>x</div>sticky note <div class='lightBlue'><textarea maxlength='150' rows='14' cols='27' class='limited'></textarea></div></div>";
   
   
$('#note-button').click(function () {
    $('#one').append(x);
    $( ".darkBlue" ).draggable();
    $('.close').each(function(){
        $('.close').click(function() {
            $(this).parent().remove();
        });
    });
});


$('.darkBlue').live("click", function() {
        $(".index").removeClass("index");
        $(this).addClass("index");
        console.log($(this));
});


// sounds
// jQuery returns a collection; [0] gets the audio element itself.
let sound1 = $("#beach")[0];
let sound2 = $("#forest")[0];
let sound3 = $("#cafe")[0];
let sound4 = $("#city")[0];

// .click(...) runs this function when Play is clicked.
$("#play-beach").click(function () {
    sound1.play(); // Start or resume from the current position.
});

$("#play-forest").click(function () {
    sound2.play(); // Start or resume from the current position.
});

$("#play-cafe").click(function () {
    sound3.play(); // Start or resume from the current position.
});

$("#play-city").click(function () {
    sound4.play(); // Start or resume from the current position.
});



