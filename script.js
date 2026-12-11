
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

  hairChosen = false;
  torsoChosen = false;
  faceChosen = false;
  legsChosen = false;

  score = 0;

  console.log("Progress reset!");
}
