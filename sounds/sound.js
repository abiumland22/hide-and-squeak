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








$("#pause-button").click(function () {
    sound1.pause(); sound2.pause(); sound3.pause(); sound4.pause(); // Keep the current playback position.
});

$("#stop-button").click(function () {
     sound1.pause(); sound2.pause(); sound3.pause(); sound4.pause(); ;
    sound1.currentTime = 0; sound2.currentTime = 0; sound3.currentTime = 0; sound4.currentTime = 0; // Playback positions are measured in seconds.
    $("#status").text("Not playing.");
});

// These events report the audio's state, not just a button click.
$("#sound").on("playing", function () {
    $("#status").text("Playing.");
});
$("#sound").on("pause", function () {
    $("#status").text("Not playing.");
});
$("#sound").on("ended", function () {
    $("#status").text("Finished.");
});