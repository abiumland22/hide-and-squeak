
//timer
const bells = new Audio("bell.wav");
const startBtn = document.querySelector(".btn-start");
const session = document.querySelector(".minutes");
let myInterval;
let state = true;
let totalSeconds;


const appTimer = () => {
  const sessionAmount = Number.parseInt(session.textContent);


  if (state) {
    state = false;
    totalSeconds = sessionAmount * 60;


    const updateSeconds = () => {
  const minuteDiv = document.querySelector(".minutes");
  const secondDiv = document.querySelector(".seconds");


  totalSeconds--;


  let minutesLeft = Math.floor(totalSeconds / 60);
  let secondsLeft = totalSeconds % 60;


  if (secondsLeft < 10) {
    secondDiv.textContent = "0" + secondsLeft;
  } else {
    secondDiv.textContent = secondsLeft;
  }
  minuteDiv.textContent = `${minutesLeft}`;


  if (minutesLeft === 0 && secondsLeft === 0) {
    bells.play();
    clearInterval(myInterval);
  }
};


    myInterval = setInterval(updateSeconds, 1000);
  } else {
    alert("Session has already started.");
  }
};

startBtn.addEventListener("click", appTimer);
//backgrounds 
let sound1 = $("#beach")[0];
let sound2 = $("#forest")[0];
let sound3 = $("#cafe")[0];
let sound4 = $("#city")[0];

$("#pause-button").click(function () {
     sound1.pause(); sound2.pause(); sound3.pause(); sound4.pause(); ;
    sound1.currentTime = 0; sound2.currentTime = 0; sound3.currentTime = 0; sound4.currentTime = 0;// Keep the current playback position.
});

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
    $("#play-forest").click(function () {
    sound2.play(); // Start or resume from the current position.
});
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
    $("#play-beach").click(function () {
    sound1.play(); // Start or resume from the current position.
});
  })
  .click();
})();


//cityscape
(function(){
  var clickCount = 0;
  var backgroundImg = [
   'citybg.jpg',
   'citybg2.jpg',
   'citybg3.jpg'
  ];


  $("#div3").on('click', function(){
    var i = clickCount % backgroundImg.length;
    $('body').css('background-image', 'url(' + backgroundImg[i] + ')');
    clickCount++;
    $("#play-city").click(function () {
    sound4.play(); // Start or resume from the current position.
});
  })
  .click();
})();

//cafe
(function(){
  var clickCount = 0;
  var backgroundImg = [
   'cafebg.jpg',
   'cafebg2.jpg',
   'cafebg3.jpg'
  ];

  $("#div4").on('click', function(){
    var i = clickCount % backgroundImg.length;
    $('body').css('background-image', 'url(' + backgroundImg[i] + ')');
    clickCount++;
    $("#play-cafe").click(function () {
    sound3.play(); // Start or resume from the current position.
});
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









