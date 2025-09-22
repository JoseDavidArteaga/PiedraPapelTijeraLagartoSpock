// Obtenemos los elementos del DOM (mismos que antes)
const userScoreEl = document.getElementById('user-score');
const compScoreEl = document.getElementById('comp-score');
const resultEl = document.querySelector('.result p');
const choices = document.querySelectorAll('.choice');

// Inicializamos los puntajes (mismos que antes)
let userScore = 0;
let compScore = 0;

// Función para generar la elección de la computadora
function getComputerChoice() {
    // Aumentamos el array a 5 opciones
    const choices = ['rock', 'paper', 'scissors', 'lizard', 'spock'];
    const randomIndex = Math.floor(Math.random() * 5);
    return choices[randomIndex];
}

// Función para determinar el ganador con las nuevas reglas
function determineWinner(userChoice, computerChoice) {
    if (userChoice === computerChoice) {
        return 'draw'; // Empate
    }

    // Usaremos un objeto para manejar las reglas de victoria de forma más limpia
    const rules = {
        'rock': ['scissors', 'lizard'],
        'paper': ['rock', 'spock'],
        'scissors': ['paper', 'lizard'],
        'lizard': ['spock', 'paper'],
        'spock': ['scissors', 'rock']
    };

    // Si la elección de la computadora está en el array de victorias del usuario, gana
    if (rules[userChoice].includes(computerChoice)) {
        return 'win';
    } else {
        return 'lose';
    }
}

// Función para actualizar el puntaje y el mensaje
function updateGame(result, userChoice, computerChoice) {
    // Mantenemos la función de actualización del puntaje y el mensaje
    // con un formato un poco más detallado para las nuevas reglas
    const messages = {
        'rock-scissors': 'Piedra aplasta a Tijera',
        'rock-lizard': 'Piedra aplasta a Lagarto',
        'paper-rock': 'Papel cubre a Piedra',
        'paper-spock': 'Papel desautoriza a Spock',
        'scissors-paper': 'Tijera corta a Papel',
        'scissors-lizard': 'Tijera decapita a Lagarto',
        'lizard-spock': 'Lagarto envenena a Spock',
        'lizard-paper': 'Lagarto come a Papel',
        'spock-scissors': 'Spock rompe a Tijera',
        'spock-rock': 'Spock vaporiza a Piedra'
    };
    
    const userChoiceCapital = userChoice.charAt(0).toUpperCase() + userChoice.slice(1);
    const computerChoiceCapital = computerChoice.charAt(0).toUpperCase() + computerChoice.slice(1);

    if (result === 'win') {
        userScore++;
        resultEl.textContent = `¡Ganaste! ${messages[`${userChoice}-${computerChoice}`]}`;
    } else if (result === 'lose') {
        compScore++;
        resultEl.textContent = `¡Perdiste! ${messages[`${computerChoice}-${userChoice}`]}`;
    } else {
        resultEl.textContent = `¡Empate! Ambos eligieron ${userChoiceCapital}.`;
    }

    userScoreEl.textContent = userScore;
    compScoreEl.textContent = compScore;
}

// Agregamos un "event listener" a cada botón (mismo que antes)
choices.forEach(choice => {
    choice.addEventListener('click', () => {
        const userChoice = choice.id;
        const computerChoice = getComputerChoice();
        const result = determineWinner(userChoice, computerChoice);
        updateGame(result, userChoice, computerChoice);
    });
});