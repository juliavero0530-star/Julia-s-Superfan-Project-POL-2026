
console.log("JavaScript is linked and ready to go!");

// VARIABLES
var j1 = document.getElementById("hair-slot");
var j2 = document.getElementById("head-slot");
var j3 = document.getElementById("torso-slot");
var j4 = document.getElementById("legs-slot");

var hairChosen = false;
var torsoChosen = false;
var faceChosen = false;
var legsChosen = false;
var score = 0;


// HAIR OPTIONS
function showSidepart() {
  j1.src = "images/lego/sidepart.png";
  j1.classList.remove("gone");
  hairChosen = true;
}

function showUpdo() {
  j1.src = "images/lego/updo.png";
  j1.classList.remove("gone");
  hairChosen = true;
}

function showAfro() {
  j1.src = "images/lego/afroz.png";
  j1.classList.remove("gone");
  hairChosen = true;
}

function showMiddlepart() {
  j1.src = "images/lego/middlepart.png";
  j1.classList.remove("gone");
  hairChosen = true;
}


// FACE OPTIONS
function showGumhead() {
  j2.src = "images/lego/gumhead.png";
  j2.classList.remove("gone");
  faceChosen = true;
}

function showManhead() {
  j2.src = "images/lego/manhead.png";
  j2.classList.remove("gone");
  faceChosen = true;
}

function showFrecklehead() {
  j2.src = "images/lego/frechead.png";
  j2.classList.remove("gone");
  faceChosen = true;
}

function showSpiderman() {
  j2.src = "images/lego/spiderman.png";
  j2.classList.remove("gone");
  faceChosen = true;
}


// TORSO OPTIONS
function showTux() {
  j3.src = "images/lego/tux.png";
  j3.classList.remove("gone");
  torsoChosen = true;
}

function showWeddingtux() {
  j3.src = "images/lego/weddingtux.png";
  j3.classList.remove("gone");
  torsoChosen = true;
}

function showLongsleeve() {
  j3.src = "images/lego/longsleeve.png";
  j3.classList.remove("gone");
  torsoChosen = true;
}

function showTanktop() {
  j3.src = "images/lego/tanktop.png";
  j3.classList.remove("gone");
  torsoChosen = true;
}


// LEG OPTIONS
function showJeans() {
  j4.src = "images/lego/jeans.png";
  j4.classList.remove("gone");
  legsChosen = true;
}

function showJorts() {
  j4.src = "images/lego/jorts.png";
  j4.classList.remove("gone");
  legsChosen = true;
}

function showMonster() {
  j4.src = "images/lego/monster.png";
  j4.classList.remove("gone");
  legsChosen = true;
}

function showPinkpants() {
  j4.src = "images/lego/pinkpants.png";
  j4.classList.remove("gone");
  legsChosen = true;
}


// CONFETTI
function showConfetti() {
  document.getElementById("x-img").classList.add("gone");
  document.getElementById("confetti-img").classList.remove("gone");
}


// CHECKMARK AND X
function showX() {
  document.getElementById("x-img").classList.remove("gone");
  document.getElementById("checkmark").classList.add("gone");
}

function hideX() {
  document.getElementById("x-img").classList.add("gone");
  document.getElementById("checkmark").classList.remove("gone");
}


// RESET EVERYTHING
function resetProgress() {
  j1.src = "";
  j2.src = "";
  j3.src = "";
  j4.src = "";

  j1.classList.add("gone");
  j2.classList.add("gone");
  j3.classList.add("gone");
  j4.classList.add("gone");

  document.getElementById("checkmark").src =
    "images/lego/checkmark.png";

  document.getElementById("checkmark").classList.remove("gone");
  document.getElementById("x-img").classList.add("gone");

  document.getElementById("confetti-img").classList.add("gone");

  hairChosen = false;
  torsoChosen = false;
  faceChosen = false;
  legsChosen = false;

  score = 0;

  console.log("Progress reset!");
}


// SOUND AND COMPLETION CHECK
function playSound() {
  var goodClick = document.getElementById("my-click");
  var badClick = document.getElementById("bad-click");
  var checkmark = document.getElementById("checkmark");

  console.log("Hair:", hairChosen);
  console.log("Face:", faceChosen);
  console.log("Torso:", torsoChosen);
  console.log("Legs:", legsChosen);

  if (hairChosen && faceChosen && torsoChosen && legsChosen) {

    badClick.pause();

    goodClick.currentTime = 0;
    goodClick.play();

    checkmark.src = "images/lego/confetti.png";

    hideX();

  } else {

    goodClick.pause();

    badClick.currentTime = 0;
    badClick.play();

    showX();
  }
}
