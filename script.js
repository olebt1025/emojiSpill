
let score = 0;
const scoreEl = document.getElementById("score");

//plays audio when hovering the h1 element.
var audio = document.getElementById("h1Audio");
var hoverElement = document.getElementById("title");

hoverElement.addEventListener('mouseenter', function(){
    audio.play();
});

hoverElement.addEventListener('mouseleave', function() {
    audio.pause();
    audio.currentTime = 0;
});



// an array holding all the images for our game, they will be copied to make pairs.
const allImages = ["💩", "😘", "🥳", "🌆","💕","👌","😍","🤣","😂","🤞","😎","🤷‍♂️","😁","😶‍🌫️","🥶","😰","🤡","🐶","😺","🦒","🐻","🐼","🦓","🐃","🦑","🦃","🐝","🦂","⛷️","🎃","🛒","🪮","💋","🏀","🥌","🎯","🥅","🪆","🎤","📢","🥁","🩻","🎥","💻","🔍","📹","📺","💵","🕰️","🖍️"];



function generateBoard(pairCount) {
  const chosen = allImages.slice(0, pairCount);

  const cards = [...chosen, ...chosen];
  return cards.sort(() => Math.random() - 0.5);
}

const grid = document.getElementById("gameBoard");

function renderBoard(cards) {
  grid.innerHTML = "";

  cards.forEach(value => {
    const card = document.createElement("button");
    card.className = "card";
    
    card.innerHTML = `
    <div class = "card-inner">
        <div class = "card-front">❓</div>
        <div class = "card-back">${value}</div>
    </div>`;

    card.addEventListener("click", () => flipCard(card, value));
    grid.appendChild(card);

    card.addEventListener("keydown", e => handleKey(e, card));

    card.addEventListener("click", () => flipCard(card, symbol));

    grid.appendChild(card);
  });
}

let openCards = [];
let locked = false;



function flipCard(card, value) {
  if (locked || card.classList.contains("flipped")) return;

  flipSound.currentTime = 0;
  flipSound.play();

  card.classList.add("flipped");
  openCards.push({card, value});

  if (openCards.length === 2) {
    checkMatch();
  }
}

function checkMatch() {
  locked = true;

  const [first, second] = openCards;

  if (first.value === second.value) {
    matchSound.play();
    openCards = [];
    locked = false;
  } else {
    failSound.play();

    setTimeout(() => {
      first.card.classList.remove("flipped");
      second.card.classList.remove("flipped");
      openCards = [];
      locked = false;
    }, 900);
  }

  if (first.value === second.value) {
  matchSound.play();

  score++; // add 1 point

  scoreEl.textContent = score;

  openCards = [];
  locked = false;
}

}

function startGame(pairs) {
  const cards = generateBoard(pairs);
  renderBoard(cards);
}



