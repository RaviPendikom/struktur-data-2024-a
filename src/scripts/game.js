// This file contains the JavaScript code for the interactive game. It manages game logic, user input, and updates the game state, providing an engaging experience for users.

let score = 0;
let currentQuestionIndex = 0;

const questions = [
    {
        question: "What is the chemical symbol for water?",
        options: ["H2O", "O2", "CO2", "NaCl"],
        answer: "H2O"
    },
    {
        question: "What is the pH level of pure water?",
        options: ["0", "7", "14", "10"],
        answer: "7"
    },
    {
        question: "Which element has the atomic number 1?",
        options: ["Oxygen", "Hydrogen", "Carbon", "Nitrogen"],
        answer: "Hydrogen"
    }
];

function startGame() {
    score = 0;
    currentQuestionIndex = 0;
    document.getElementById('score').innerText = `Score: ${score}`;
    showQuestion();
}

function showQuestion() {
    if (currentQuestionIndex < questions.length) {
        const questionElement = document.getElementById('question');
        const optionsElement = document.getElementById('options');
        
        questionElement.innerText = questions[currentQuestionIndex].question;
        optionsElement.innerHTML = '';

        questions[currentQuestionIndex].options.forEach(option => {
            const button = document.createElement('button');
            button.innerText = option;
            button.onclick = () => selectOption(option);
            optionsElement.appendChild(button);
        });
    } else {
        endGame();
    }
}

function selectOption(selectedOption) {
    const correctAnswer = questions[currentQuestionIndex].answer;
    if (selectedOption === correctAnswer) {
        score++;
    }
    currentQuestionIndex++;
    showQuestion();
}

function endGame() {
    const questionElement = document.getElementById('question');
    const optionsElement = document.getElementById('options');
    
    questionElement.innerText = `Game Over! Your score is ${score}.`;
    optionsElement.innerHTML = '';
}

document.getElementById('start-button').onclick = startGame;