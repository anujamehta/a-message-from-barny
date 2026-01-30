const storyImage = document.getElementById("story-image");
const nextBtn = document.getElementById("next-btn");
const choiceButtons = document.getElementById("choice-buttons");
const choiceYes = document.getElementById("choice-a");
const choiceNo = document.getElementById("choice-b");
const restartBtn = document.getElementById("restart-btn");

let currentImage = 1;

storyImage.src = "images/1.jpg";
nextBtn.style.display = "inline-block";
choiceButtons.style.display = "none";
restartBtn.style.display = "none";

nextBtn.addEventListener("click", () => {

  if (currentImage < 3) {
    currentImage++;
    storyImage.src = `images/${currentImage}.jpg`;
    return;
  }

  if (currentImage === 3) {
    currentImage = 4;
    storyImage.src = "images/4.jpg";

    nextBtn.style.display = "none";
    choiceButtons.style.display = "block";
    return;
  }

  if (currentImage === 5 || currentImage === 6) {
    currentImage = 7;
    storyImage.src = "images/7.jpg";

    nextBtn.style.display = "none";
    restartBtn.style.display = "inline-block";
  }
});

choiceYes.addEventListener("click", () => {
  currentImage = 5;
  storyImage.src = "images/5.jpg";

  choiceButtons.style.display = "none";
  nextBtn.style.display = "inline-block";
});

choiceNo.addEventListener("click", () => {
  currentImage = 6;
  storyImage.src = "images/6.jpg";

  choiceButtons.style.display = "none";
  nextBtn.style.display = "inline-block";
});

restartBtn.addEventListener("click", () => {
  currentImage = 1;
  storyImage.src = "images/1.jpg";

  nextBtn.style.display = "inline-block";
  choiceButtons.style.display = "none";
  restartBtn.style.display = "none";
});
