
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
  })
  .click();
})();

//cafe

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









