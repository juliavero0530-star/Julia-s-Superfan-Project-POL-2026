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
var score = 0;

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
  headSlot.src = "images/lego/afroz.png";
  headSlot.classList.remove("gone");
  hairChosen = true;
}
function showMiddlepart() {
  const headSlot = document.getElementById("hair-slot");
  headSlot.src = "images/lego/middlepart.png";
  headSlot.classList.remove("gone");
  hairChosen = true; // removed "var" so it updates the outer variable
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
  headSlot.src = "images/lego/frechead.png";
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
function showConfetti() {
  document.getElementById("x-img").classList.add("gone");
  document.getElementById("confetti-img").classList.remove("gone");
}

function showX() {
  document.getElementById("x-img").classList.remove("gone");
  document.getElementById("checkmark").classList.add("gone");
}

function hideX() {
  document.getElementById("x-img").classList.add("gone");
  document.getElementById("checkmark").classList.remove("gone");
}
function resetProgress() {
  j1.src = "";
  j2.src = "";
  j3.src = "";
  j4.src = "";

  j1.classList.add("gone");
  j2.classList.add("gone");
  j3.classList.add("gone");
  j4.classList.add("gone");

  document.getElementById("checkmark").src = "images/lego/checkmark.png";
  document.getElementById("checkmark").classList.remove("gone");
  document.getElementById("x-img").classList.add("gone");

  hairChosen = false;
  torsoChosen = false;
  faceChosen = false;
  legsChosen = false;
  console.log(hairChosen);
  console.log(faceChosen);
  console.log(torsoChosen);
  console.log(legsChosen);
  score = 0;
}

function playSound() {
  var goodClick = document.getElementById("my-click");
  var badClick = document.getElementById("bad-click");
  var checkmark = document.getElementById("checkmark");

  console.log(hairChosen);
  console.log(faceChosen);
  console.log(torsoChosen);
  console.log(legsChosen);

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
