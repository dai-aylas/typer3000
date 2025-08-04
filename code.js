
const words = [
    'intoxicados', 'susana', "messi", "pachu",'PAPUCHOO','matecocido','lanus',
    'jujuy','lezama','pastelitos','torta-frita','chocotorta','chamuyero','cornudo','AHRE', 'wachin', 'turrobaby', 'opa',
    'cococho', 'siestita','boedo','sanlooooo','atroden','atorrante','sandro','guardapolvo','magoya','flashear',
    'metegol', 'callejeros', 'charly', 'spinetta', 'burga', 'milanga', 'panchito', 'sanguchito', 'moria','CARPINCHO','corrientes','pizza','faina','fito'
];

const wordContainer = document.getElementById("wordContainer");
const timeEl = document.getElementById("timeSpan");
const scoreEl = document.getElementById("score");

let palabraAleatoria = "";
let time = 10;
let score = 0;
let letterIndex = 0;

function randomWords() {
  return words[Math.floor(Math.random() * words.length)];
}

function addToDOM() {
  palabraAleatoria = randomWords();
  letterIndex = 0;
  wordContainer.innerHTML = "";
  for (const char of palabraAleatoria) {
    const span = document.createElement("span");
    span.textContent = char;
    wordContainer.appendChild(span);
  }
}

function updateScore(){
  score++;
  scoreEl.textContent = score;
}
function gameOver(){
  const content = document.querySelector('.content');
  content.innerHTML = `
    <div class="game-over">
      <h1> ¡Se acabó el tiempo!</h1>
      <p>Tu puntaje final fue: <strong>${score}</strong></p>
      <p>A veces puede pasar, pero que no decaiga !!! </p>
            
      <button onclick="location.reload()">Volvé a empezar</button>
      <a href="code.txt"><img src="gameover.gif" alt=""></a>
      <p>click al caniche para ver js y css</p>
    </div>
  `;
}
function actualizarTiempo() {
  time--;
  timeEl.textContent = time;
  if (time <= 0) {
    gameOver();
  }
}

function handleKey(e) {
  const key = e.key;
  if (key.length !== 1) return;

  const spans = wordContainer.querySelectorAll("span");
  if (key === palabraAleatoria[letterIndex]) {
    spans[letterIndex].classList.add("correct");
    letterIndex++;
    if (letterIndex === palabraAleatoria.length) {
      updateScore();
      time += 3;
      timeEl.textContent = time;
      addToDOM();
    }
  } else {
    spans[letterIndex].classList.add("incorrect");
  }
}

document.addEventListener("keydown", handleKey);
addToDOM();
const timer = setInterval(actualizarTiempo, 1000);
