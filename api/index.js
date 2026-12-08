
const quotes = [
  { quote: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { quote: "It always seems impossible until it's done.", author: "Nelson Mandela" },
  { quote: "The future depends on what you do today.", author: "Mahatma Gandhi" },
  { quote: "Great things never come from comfort zones.", author: "Unknown" },
  { quote: "Dream big and dare to fail.", author: "Norman Vaughan" },
  { quote: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { quote: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
  { quote: "Everything you've ever wanted is on the other side of fear.", author: "George Addair" },
  { quote: "Act as if what you do makes a difference. It does.", author: "William James" },
  { quote: "Success is not final, failure is not fatal.", author: "Winston Churchill" },
  { quote: "You are never too old to set another goal or dream a new dream.", author: "C. S. Lewis" },
  { quote: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
  { quote: "What we think, we become.", author: "Buddha" },
  { quote: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
  { quote: "Turn your wounds into wisdom.", author: "Oprah Winfrey" },
  { quote: "The best way out is always through.", author: "Robert Frost" },
  { quote: "Nothing will work unless you do.", author: "Maya Angelou" },
  { quote: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky" },
  { quote: "If opportunity doesn't knock, build a door.", author: "Milton Berle" },
  { quote: "Difficulties in life are intended to make us better, not bitter.", author: "Dan Reeves" },
  { quote: "Happiness is not by chance, but by choice.", author: "Jim Rohn" },
  { quote: "The only limit to our realization of tomorrow is our doubts of today.", author: "Franklin D. Roosevelt" },
  { quote: "Small deeds done are better than great deeds planned.", author: "Peter Marshall" },
  { quote: "Be so good they can't ignore you.", author: "Steve Martin" },
  { quote: "Great things are done by a series of small things brought together.", author: "Vincent van Gogh" },
  { quote: "You must be the change you wish to see in the world.", author: "Mahatma Gandhi" },
  { quote: "Keep your face always toward the sunshine, and shadows will fall behind you.", author: "Walt Whitman" },
  { quote: "The harder you work for something, the greater you'll feel when you achieve it.", author: "Unknown" },
  { quote: "Don't let yesterday take up too much of today.", author: "Will Rogers" },
  { quote: "Your only limit is your mind.", author: "Unknown" }
];

function escapeXML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&apos;"
  })[char]);
}

function wrapText(text, maxLength = 48) {
  const words = text.split(" ");
  const lines = [];
  let line = "";

  for (const word of words) {
    if ((line + " " + word).trim().length > maxLength && line) {
      lines.push(line);
      line = word;
    } else {
      line = (line + " " + word).trim();
    }
  }

  if (line) lines.push(line);
  return lines;
}

export default function handler(req, res) {
  const quote = quotes[Math.floor(Math.random() * quotes.length)];
  const lines = wrapText(quote.quote);

  const height = Math.max(145, 105 + lines.length * 25);

  const quoteLines = lines.map((line, i) =>
    `<tspan x="25" dy="${i === 0 ? 0 : 25}">${escapeXML(line)}</tspan>`
  ).join("");

  const authorY = 85 + (lines.length - 1) * 25 + 35;

  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg"
       width="500" height="${height}"
       viewBox="0 0 500 ${height}">
    <rect x="1" y="1" width="498" height="${height - 2}"
          rx="10" fill="#242423" stroke="#8ac926" stroke-width="2"/>

    <text x="25" y="43" font-family="Arial, sans-serif"
          font-size="18" fill="#ffca3a">
      <tspan fill="red" font-weight="bold">Q.</tspan>
      <tspan>${quoteLines}</tspan>
    </text>

    <text x="475" y="${authorY}" text-anchor="end"
          font-family="Arial, sans-serif" font-size="16"
          fill="#8ac926">— ${escapeXML(quote.author)}</text>
  </svg>`;

  res.setHeader("Content-Type", "image/svg+xml; charset=utf-8");
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate");
  res.status(200).send(svg);
}
