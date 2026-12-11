/**
 * @typedef Quote
 * @property {string} sentence
 * @property {string} author
 */

// === Constants ===
/*
 * **Constants**, denoted by SCREAMING_SNAKE_CASE, are values that do not change
 * during the lifetime of an application. Examples include:
 *  - application settings and configuration
 *  - math constants
 */

const NUM_QUOTES = 20;
const SENTENCES = [
  "The journey of a thousand miles begins with one step.",
  "Every sunrise brings with it a new chance to be the person you were meant to be.",
  "Rise above the clouds, and you'll see that the sky is not the limit, but the beginning.",
  "Success is not a destination; it's a well-planned detour.",
  "Don't chase dreams; walk beside them and let them guide you.",
];
const AUTHORS = ["Isabel Chang", "Clara Wyndham", "Agnes Woods", "Jasper Brown", "Samuel Kumar"];

// === State ===
/*
 * **State** refers to data that _might_ change or update during the liftetime
 * of an application. Different HTML is rendered based on the current state.
 */

/** @returns {Quote} a quote with a random sentence and random author */
function makeQuote() {
  const sentenceIdx = Math.floor(Math.random() * SENTENCES.length);
  const authorIdx = Math.floor(Math.random() * AUTHORS.length);
  const quote = {
    sentence: SENTENCES[sentenceIdx],
    author: AUTHORS[authorIdx],
  };
  return quote;
}

const quotes = [];
for (let i = 0; i < NUM_QUOTES; i++) {
  quotes.push(makeQuote());
}

// === Components ===
/*
 * **Components** are functions that return HTML elements, often based on state.
 * They are the main building blocks of a web application.
 */

/**
 * A single card with a quote and its author
 * @param {Quote} quote
 */
function QuoteCard(quote) {
  const card = document.createElement("figure");
  card.classList.add("quote");
  card.innerHTML = `
    <blockquote>${quote.sentence}</blockquote>
    <figcaption>${quote.author}</figcaption>
  `;
  return card;
}

/** An article of many QuoteCards */
function QuoteCards() {
  const cards = document.createElement("article");
  cards.classList.add("quotes");

  const allQuotes = quotes.map(QuoteCard);

  cards.replaceChildren(...allQuotes);
  //...allQuotes --> allQuotes[0], allquotes[1], allquotes[2].... allQuotes[n]

  return cards;
}

// === Render ===
/*
 * **Rendering** is when we _call_ the component functions. Even though we
 * are building and creating elements in JS, users will not see them until
 * the components are **mounted** onto an existing element in the document.
 */

function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
    <h1>Inspirational Quotes</h1>
    <article></article>
  `;
  $app.querySelector("article").replaceWith(QuoteCards(quotes));
}
render();
