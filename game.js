var buttonColors = [
    "red",
    "blue",
    "green",
    "yellow"
];
// initializes the level variable to 0, indicating the starting level of the game
var level = 0;
// initializes the started variable to false, indicating that the game has not yet started
var started = false;

var gamePattern = [];
var userClickedPattern = [];

$(document).on("keydown", function(){
    if(started === false){

        $("#level-title").text("Level " + level);
        nextSequence();
        started = true;
    }
});

// adds a click event listener to all elements with the class "btn"
$(".btn").click(function(){

    // gets the id of the button that was clicked and stores it in the userChosenColor variable
    var userChosenColor = $(this).attr('id');

    // adds the userChosenColor to the userClickedPattern array
    userClickedPattern.push(userChosenColor);
    // used for testing purposes to see if the userClickedPattern array is being populated correctly
    // console.log(userClickedPattern);

    
    playSound(userChosenColor);
    animatePress(userChosenColor);

    checkAnswer(userClickedPattern.length - 1);
})

function checkAnswer(currentLevel){

    if( gamePattern[currentLevel] === userClickedPattern[currentLevel] ){
        if(userClickedPattern.length === gamePattern.length){

            setTimeout(function(){
            nextSequence();
            }, 1000);
        }

    } else {

        playSound("wrong");
        $("body").addClass("game-over");
        $("#level-title").text("Game Over, Press Any Key to Restart");

        setTimeout(function(){
        $("body").removeClass("game-over");
        }, 500);
        startOver();
    }
    
}

function nextSequence(){

    userClickedPattern = [];
    level++;
    $("#level-title").text("Level " + level);
    
    //creates a random number between 0 and 3
    var randomNumber = Math.floor(Math.random() * 4);
    // selects a random color from the buttonColors array using the random number as the index
    var randomChosenColor = buttonColors[randomNumber];
    // adds the random color to the gamePattern array
    gamePattern.push(randomChosenColor);

    // selects the button with the id that matches the random color
    // and animates it to indicate to the user that it is part of the sequence
    $("#" + randomChosenColor).fadeIn(100).fadeOut(100).fadeIn(100);

    // plays the sound associated with the random color
    playSound(randomChosenColor);
    
}

function playSound(name){
    // creates a new Audio object with the file path to the sound file associated with the given name
    var audio = new Audio("./sounds/" + name + ".mp3")
    audio.play();
}

function animatePress(currentColor){
    $("#" + currentColor).addClass("pressed");
    setTimeout(function(){
        $("#" + currentColor).removeClass("pressed");
    }, 100);
}

function startOver(){
    level = 0;
    gamePattern = [];
    started = false; 
}
