console.log("JavaScript is linked and ready to go!");

// use variables to make your code shorter
var j1 = document.getElementById("hair-slot");
var j2 = document.getElementById("head-slot");
var j3 = document.getElementById("torso-slot");
var j4 = document.getElementById("legs-slot");
var hairChosen = false;
var torsoChosen = false;
var faceChosen = false;
var legsChosen = false;

function showSidepart() {
  const hairSlot = document.getElementById("hair-slot");
  hairSlot.src = "images/lego/sidepart.png";
  hairSlot.classList.remove("gone"); // Unhides the image slot
  hairChosen = true;
}

function showUpdo() {
  const hairSlot = document.getElementById("hair-slot");
  hairSlot.src = "images/lego/updo.png";
  hairSlot.classList.remove("gone");
  hairChosen = true;
}
function showAfro() {
  const headSlot = document.getElementById("hair-slot");
  headSlot.src = "images/lego/afro.png";
  headSlot.classList.remove("gone");
  hairChosen = true;
}
function showMiddlepart() {
  const headSlot = document.getElementById("hair-slot");
  headSlot.src = "images/lego/middlepart.png";
  headSlot.classList.remove("gone");
  hairChosen = true;
}
function showGumhead() {
  const headSlot = document.getElementById("head-slot");
  headSlot.src = "images/lego/gumhead.png";
  headSlot.classList.remove("gone");
  faceChosen = true;
}
function showManhead() {
  const headSlot = document.getElementById("head-slot");
  headSlot.src = "images/lego/manhead.png";
  headSlot.classList.remove("gone");
  faceChosen = true;
}
function showFrecklehead() {
  const headSlot = document.getElementById("head-slot");
  headSlot.src = "images/lego/frecklehead.png";
  headSlot.classList.remove("gone");
  faceChosen = true;
}
function showSpiderman() {
  const headSlot = document.getElementById("head-slot");
  headSlot.src = "images/lego/spiderman.png";
  headSlot.classList.remove("gone");
  faceChosen = true;
}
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
function allClicked() {
  score = score + 1;
  document.getElementById("clickcount").innerHTML = score;
  position = position + 5;

  document.getElementById("rope").style.bottom = position + "px";
  if (score > 1) {
    document.getElementById("clickcount").style.color = "green";
  } else if (score > 0) {
    document.getElementById("clickcount").style.color = "red";
  }
}

//https://www.w3schools.com/jsref/met_audio_play.asp
function playSound() {
  if (
    hairChosen == true &&
    faceChosen == true &&
    torsoChosen == true &&
    legsChosen == true
  ) {
    document.getElementById("my-click").play();
  } else if (
    hairChosen == false ||
    faceChosen == false ||
    torsoChosen == false ||
    legsChosen == false
  ) {
    document.getElementById("bad-click").play();
  }
}
