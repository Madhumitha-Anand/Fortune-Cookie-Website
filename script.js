// Get elements
const cookie = document.getElementById("cookie");
const fortuneText = document.getElementById("fortune");
const hint = document.getElementById("hint");

// Optional crack sound
const crackSound = new Audio("assets/crack.mp3");
crackSound.volume = 0.4;

// Prevent reopening
let opened = false;

// Fortune messages
const fortunes = [
  "Eat chocolate to have a sweeter life.",
  "There is always something left to love.",
  "Ignore the previous cookie.",
  "To shine is better than to reflect.",
  "It is easier to stay out than to get out.",
  "We tend to get what we expect.",
  "Do or do not, there is no try.",
  "An old love will come back to you.",
  "Follow what calls you.",
  "To be found, stop hiding.",
  "This cookie contains 117 calories.",
  "You think it’s a secret, but they know.",
  "You will find a thing. It may be important."
];

// Click handler
cookie.addEventListener("click", () => {
  if (opened) return;
  opened = true;

  // Switch cookie image
  cookie.classList.remove("closed");
  cookie.classList.add("opened");

  // Play sound
  crackSound.play();

  // Hide hint text
  hint.style.display = "none";

  // Pick random fortune
  const randomIndex = Math.floor(Math.random() * fortunes.length);
  fortuneText.textContent = fortunes[randomIndex];

  // Show fortune
  fortuneText.classList.remove("hidden");
});
