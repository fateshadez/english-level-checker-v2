// DOM elements

const container = $(".container");
const checkBtn = $(".check-btn");
const idkBtn = $(".idk-btn");
const randomWord = $(".random-word");
const input = $(".input");
const restartBtn = $(".restart-btn");
const displayCorrectGuesses = $(".correct-guesses");
const displayIncorrectGuesses = $(".incorrect-guesses");
const results = $(".results");
const wordsTranslated = $(".words-translated");

// CSS
$("body").css({
  "background-color": "var(--bg-dark)",
  transition: "all 0.3s ease",
  "overscroll-behavior": "none", 
});

$(".results").css({
  "font-size": "0.8rem",
  transition: "all 0.3s ease",
  color: "var(--text-light)",
  "text-align": "center",
  opacity: "0",
  "margin-top": "1rem"
});

$(".objective, .difficulty-selection").css({
  "font-weight": "bold",
  margin: "5px",
  color: "yellow",
});

$(".main-content").css({
  display: "flex",
  "flex-direction": "column",
  width: "100%",
  height: "100d%",
  "justify-content": "center",
  "align-items": "center",
});

$(".container").css({
  display: "flex",
  "flex-direction": "column",
  width: "700px",
  "justify-content": "center",
  "align-items": "center",
  gap: "1rem",
});

$(".difficulties label").css({
  "font-size": "0.8rem",
});

$(".translator").css({
  "flex-direction": "column",
  display: "flex",
  "justify-content": "center",
  "align-items": "center",
  color: "var(--text-light)",
  gap: "1rem",
});

$(".random-word-container").css({
  display: "flex",
  border: "1px dashed var(--bg-light)",
  "border-radius": "15px",
  width: "100%",
  height: "10rem",
  "justify-content": "center",
  "align-items": "center",
  transition: "all 0.3s ease",
});

$(".input").css({
  "font-size": "0.9rem",
  "background-color": "var(--bg-dark)",
  color: "var(--text-light)",
  width: "250px",
  height: "2rem",
  padding: "0.5rem",
  "border-radius": "10px",
  "border-color": "var(--bg-light)",
  color: "var(--text-light)",
  outline: "none",
});

$("button").css({
  "font-size": "0.9rem",
  padding: "15px",
  "background-color": "var(--bg-dark)",
  color: "var(--text-light)",
  "text-align": "center",
  border: "1px solid var(--bg-light)",
  "border-radius": "15px",
});

$(".restart-btn").mouseenter(() => {
  $(".restart-btn").css({
    "background-color": "var(--bg-light)",
    color: "var(--text-dark)",
    cursor: "pointer",
  });
});

$(".restart-btn").mouseleave(() => {
  $(".restart-btn").css({
    "background-color": "var(--bg-dark)",
    color: "var(--text-light)",
    opacity: 1,
  });
});

$(".restart-btn").mousedown(() => {
  $(".restart-btn").css({
    opacity: 0.7,
  });
});

$(".restart-btn").mouseup(() => {
  $(".restart-btn").css({
    opacity: 1,
  });
});

$(".check-btn").mouseenter(() => {
  $(".check-btn").css({
    "background-color": "var(--bg-light)",
    color: "var(--text-dark)",
    cursor: "pointer",
  });
});

$(".check-btn").mouseleave(() => {
  $(".check-btn").css({
    "background-color": "var(--bg-dark)",
    color: "var(--text-light)",
    opacity: 1,
  });
});

$(".check-btn").mousedown(() => {
  $(".check-btn").css({
    opacity: 0.7,
  });
});

$(".check-btn").mouseup(() => {
  $(".check-btn").css({
    opacity: 1,
  });
});

$(".idk-btn").mouseenter(() => {
  $(".idk-btn").css({
    "background-color": "white",
    color: "var(--text-dark)",
    cursor: "pointer",
  });
});

$(".idk-btn").mouseleave(() => {
  $(".idk-btn").css({
    "background-color": "var(--bg-dark)",
    color: "var(--text-light)",
    opacity: 1,
  });
});

$(".idk-btn").mousedown(() => {
  $(".idk-btn").css({
    opacity: 0.7,
  });
});

$(".idk-btn").mouseup(() => {
  $(".idk-btn").css({
    opacity: 1,
  });
});

$(".guesses").css({
  display: "flex",
  "flex-direction": "column",
  "justify-content": "center",
  "align-items": "center"
});

$(".guesses p").css({
  "font-weight": "bold",
  margin: "0.5rem",
});


$(".difficulty-title").css({
  margin: "1px auto",
});

$(".hint").css({
  "font-size": "0.6rem",
  margin: "1px",
  padding: "2px",
});

wordsTranslated.css({
  margin: "0.1rem"
})

$("p:eq(5)").css("color", "green");
$("p:eq(6)").css("color", "red");

// End of the CSS section

let correctGuesses = 0;
let incorrectGuesses = 0;

let englishLvls = {
  A1: 3,
  A2: 9,
  B1: 18,
  B2: 30,
  C1: 40,
};

let englishLvl;
let timeoutId;

// Variables for radio inputs
let firstLvl = $("#a1-a2").is(":checked");
let secondLvl = $("#b1-b2").is(":checked");
let thirdLvl = $("#c1-c2").is(":checked");

// Arrays with words for different levels of English
const beginnerWords = [
  {
    word: "apple",
    translation: "яблуко",
    score: 1,
    level: "A1",
  },
  {
    word: "butter",
    translation: "масло",
    score: 1,
    level: "A1",
  },
  {
    word: "delicious",
    translation: "смачний",
    score: 1,
    level: "A1",
  },
  {
    word: "ability",
    translation: ["здатність", "талант", "хист"],
    score: 2,
    level: "A2",
  },
  {
    word: "benefit",
    translation: ["користь", "перевага", "вигода"],
    score: 2,
    level: "A2",
  },
  {
    word: "necessary",
    translation: ["необхідний", "потрібний"],
    score: 2,
    level: "A2",
  },
  {
    word: "family",
    translation: "сім'я",
    score: 1,
    level: "A1",
  },
  {
    word: "weather",
    translation: "погода",
    score: 1,
    level: "A1",
  },
  {
    word: "improve",
    translation: ["покращувати", "вдосконалювати"],
    score: 2,
    level: "A2",
  },
  {
    word: "opinion",
    translation: ["думка", "погляд"],
    score: 2,
    level: "A2",
  },
];

const intermediateWords = [
  {
    word: "accommodation",
    translation: [
      "проживання",
      "житло",
      "притулок",
      "примирення",
      "припасування",
      "компроміс",
    ],
    score: 3,
    level: "B1",
  },
  {
    word: "entertainment",
    translation: ["розвага", "розваги"],
    score: 3,
    level: "B1",
  },
  {
    word: "luxury",
    translation: ["розкіш", "насолода"],
    score: 3,
    level: "B1",
  },
  {
    word: "adequate",
    translation: ["адекватний", "відповідний", "достатній"],
    score: 4,
    level: "B2",
  },
  {
    word: "consistently",
    translation: "послідовно",
    score: 4,
    level: "B2",
  },
  {
    word: "outstanding",
    translation: ["видатний", "знаменитий", "знатний"],
    score: 4,
    level: "B2",
  },
  {
    word: "challenge",
    translation: ["виклик", "важке завдання"],
    score: 3,
    level: "B1",
  },
  {
    word: "schedule",
    translation: ["розклад", "графік"],
    score: 3,
    level: "B1",
  },
  {
    word: "efficient",
    translation: ["ефективний", "продуктивний"],
    score: 4,
    level: "B2",
  },
  {
    word: "maintain",
    translation: ["підтримувати", "зберігати"],
    score: 4,
    level: "B2",
  },
];

const advancedWords = [
  {
    word: "breakthrough",
    translation: ["прорив", "досягнення", "перемога"],
    score: 5,
    level: "C1",
  },
  {
    word: "ambiguous",
    translation: ["неоднозначний", "двозначний"],
    score: 5,
    level: "C1",
  },
  {
    word: "exquisite",
    translation: ["вишуканий", "пишний", "виборний"],
    score: 5,
    level: "C1",
  },
  {
    word: "comprehensive",
    translation: ["всеохопний", "детальний", "повний"],
    score: 5,
    level: "C1",
  },
  {
    word: "notorious",
    translation: ["сумнозвісний", "скандальний"],
    score: 5,
    level: "C1",
  },
  {
    word: "meticulous",
    translation: ["ретельний", "прискіпливий"],
    score: 6,
    level: "C2",
  },
  {
    word: "perplexing",
    translation: ["заплутаний", "складний"],
    score: 6,
    level: "C2",
  },
  {
    word: "undermine",
    translation: ["підривати", "послаблювати"],
    score: 6,
    level: "C2",
  },
  {
    word: "inevitable",
    translation: ["неминучий", "невідворотний"],
    score: 6,
    level: "C2",
  },
  {
    word: "predominantly",
    translation: ["переважно", "здебільшого"],
    score: 6,
    level: "C2",
  },
];

let difficulty;
let wordArr;
let totalWords = 10;
let currentWord = null;

// Diffiuclty selection
const diffSelection = () => {
  if ($("#a1-a2").is(":checked")) {
    difficulty = "First";
  } else if ($("#b1-b2").is(":checked")) {
    difficulty = "Second";
  } else if ($("#c1-c2").is(":checked")) {
    difficulty = "Third";
  }
};

let usedWords = new Set();

// Pick next word
const nextWord = () => {
  if (difficulty === "First") {
    wordArr = beginnerWords;
  } else if (difficulty === "Second") {
    wordArr = intermediateWords;
  } else if (difficulty === "Third") {
    wordArr = advancedWords;
  }

  if (!wordArr) {
    alert("Difficulty not selected!");
    return;
  }

  if (usedWords.size == wordArr.length) {
    showResults();
    diffSelection();
    restart();
  }

  let word;
  do {
    word = wordArr[Math.floor(Math.random() * wordArr.length)];
  } while (usedWords.has(word));

  usedWords.add(word);
  randomWord.text(word.word);
  currentWord = word;
};

// Check users input
const translate = (Input) => {
  if (Input === "Skip") {
    incorrectGuesses++;
    updateGuesses();
    nextWord();
    return;
  }

  Input = input.val().trim().toLowerCase();

  if (!Input) {
    clearTimeout(timeoutId);
    $(".results").css("opacity", "1");
    $(".results").text("Please, enter a translation");
    timeoutId = setTimeout(() => {
      $(".results").css("opacity", "0");
    }, 2000);
    return;
  }

  let isCorrect = false;
  if (Array.isArray(currentWord.translation)) {
    isCorrect = currentWord.translation.includes(Input);
  } else {
    isCorrect = Input === currentWord.translation;
  }

  if (isCorrect) {
    correctGuesses++;
    score += currentWord.score;
  } else {
    incorrectGuesses++;
  }

  console.log(score);
  updateGuesses();
  input.val("");
  nextWord();
};

// Notify the user that their translation is (in)correct
const updateGuesses = () => {
  displayCorrectGuesses.text(correctGuesses);
  displayIncorrectGuesses.text(incorrectGuesses);
  wordsTranslated.text(`Word ${usedWords.size + 1} of ${totalWords}`);
};

// Restart function that resets all variables
const restart = () => {
  score = 0;
  correctGuesses = 0;
  incorrectGuesses = 0;
  usedWords = new Set();
  input.val("");
  updateGuesses();
};

// Show user their results
const showResults = () => {
  clearTimeout(timeoutId);
  $(".results").css("opacity", "1");
  timeoutId = setTimeout(() => {
    $(".results").css("opacity", "0");
  }, 3000);
  if (correctGuesses >= totalWords / 2 && difficulty === "Third") {
    englishLvl = "C1 - C2!";
  } else if (correctGuesses >= totalWords / 2 && difficulty === "Second") {
    englishLvl = "B1 - B2!";
  } else if (correctGuesses >= totalWords / 2 && difficulty === "First") {
    englishLvl = "A1 - A2!";
  } else if (score <= totalWords / 2) {
    englishLvl =
      "bad! You need to translate at least half of the words to qualify. Please, lower the difficulty!";
  }
  results.text(`Well done! Your approximate English level is ${englishLvl}`);
};

// Event listeners
$(document).ready(() => {
  diffSelection();
  restart();
  updateGuesses();
  nextWord();
});

$("button").on("click", function () {
    const btn = $(this);
    btn.prop("disabled", true);

    setTimeout(() => btn.prop("disabled", false), 250);
});

checkBtn.on("click", () => translate());
restartBtn.on("click", () => { restart(); nextWord(); });
idkBtn.on("click", () => translate("Skip"));