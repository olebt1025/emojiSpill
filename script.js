//plays audio when hovering the h1 element.
var audio = document.getElementById("h1Audio");
var hoverElement = document.getElementById("title");

hoverElement.addEventListener('mouseenter', function(){
    audio.play();
});

hoverElement.addEventListener('mouseleave', function() {
    audio.onpause();
    audio.currentTime = 0;
});


// an array holding all the images for our game, they will be copied to make pairs.
const allImages = ["💩", "😘", "🥳", "🌆"];


//function to make the gameboard and sorting them into random slots in the grid
function generateBoard(pairCount) {
  const chosen = allImages.slice(0, pairCount);

  const cards = [...chosen, ...chosen];
  return cards.sort(() => Math.random() - 0.5);
}

//here we make a box for each card and call the flip function when clicking a box in the grid.
const grid = document.getElementById("gameBoard");

function renderBoard(cards) {
  grid.innerHTML = "";

  cards.forEach(value => {
    const card = document.createElement("div");
    card.className = "card";
    card.textContent = "❓";

    card.addEventListener("click", () => flipCard(card, value));
    grid.appendChild(card);
  });
}

let openCards = [];
let busy = false;



function flipCard(card, value) {
  if (busy || openCards.length === 2) return;

  card.textContent = value;
  openCards.push(card);

  if (openCards.length === 2) {
    checkMatch();
  }
}

function checkMatch() {
  busy = true;

  const [a, b] = openCards;

  if (a.textContent === b.textContent) {
    openCards = [];
    busy = false;
  } else {
    setTimeout(() => {
      a.textContent = "❓";
      b.textContent = "❓";
      openCards = [];
      busy = false;
    }, 800);
  }
}

function startGame(pairs) {
  const cards = generateBoard(pairs);
  renderBoard(cards);
}