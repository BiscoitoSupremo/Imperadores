// Botão "susurro" para iniciar música e cinematica
const susurroBtn = document.getElementById('susurro-btn');
const susurroContainer = document.getElementById('susurro-container');
const audio = document.getElementById('bgm');

susurroBtn.addEventListener('click', () => {
  audio.play(); // inicia música

  // fade out do botão
  susurroContainer.style.transition = "opacity 1s ease";
  susurroContainer.style.opacity = 0;

  setTimeout(() => {
    susurroContainer.style.display = 'none';
    // inicia a cinematica 
    startCinematicaOriginal();
  }, 1000);
});

// =====================================================
// CINEMATICA NÃO MEXER
// =====================================================
const textElement = document.getElementById('text');
const creditsContainer = document.getElementById('credits');
const questionSection = document.getElementById('question-section');
const title = document.getElementById('title');

const introLines = [
  "Caminharam por eras, rasgando o tempo e a carne em nome de algo maior.",
  "O que começou como uma jornada… tornou-se cruzada, e depois, destino.",
  "Viram desde um pequeno javali, morto sob a floresta, à reinos decairem.",
  "Cada cicatriz é um mapa. Cada perda, uma lembrança do que precisa ser vencido.",
  "lembrem-se.. o abismo está mais próximo do que imaginam."
];

const players = [
  "Ceaser o Witcher - Nicolas Eduardo",
  "Achsah a Chronicom - Agatha Leda",
  "Angelo o Rei Azul - Leonardo",
  "Jay o Monge - Pedro Bueno",
  "Ezras o Cavaleiro - Cauã Cabeza",
  "Dmitry o Mago - Yuri Costa",
  "Jorgin o Bardo - Pedro Henrique"
];

let index = 0;

function showLine() {
  if (index < introLines.length) {
    textElement.textContent = introLines[index];
    textElement.style.opacity = 1;
    setTimeout(() => {
      textElement.style.opacity = 0;
      index++;
      setTimeout(showLine, 1000); // 👈 DELAY ENTRE FRASES (antes era 2500)
    }, 6000); // 👈 TEMPO DE EXIBIÇÃO DE CADA FRASE (antes era 3000)
  } else {
    showCredits();
  }
}

function showCredits() {
  textElement.style.display = 'none';
  creditsContainer.classList.remove('hidden');
  players.forEach((player, i) => {
    const line = document.createElement('p');
    line.textContent = player;
    line.classList.add('credit-line');
    creditsContainer.appendChild(line);
    setTimeout(() => line.classList.add('visible'), i * 1200);
  });
  setTimeout(showQuestion, players.length * 1200 + 4000);
}

function showQuestion() {
  setTimeout(() => {
    creditsContainer.style.opacity = 0;
    setTimeout(() => {
      creditsContainer.style.display = 'none';
      questionSection.classList.remove('hidden');
      setTimeout(() => questionSection.style.opacity = 1, 300);
    }, 2000);
  }, 1500);
}

document.getElementById('question').addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target.value.trim() !== "") {
    questionSection.style.opacity = 0;
    setTimeout(() => {
      questionSection.style.display = 'none';
      title.classList.remove('hidden');
      setTimeout(() => title.style.opacity = 1, 300);
    }, 2000);
  }
});

// Função que dispara a cinematica 
function startCinematicaOriginal() {
  showLine();
}
