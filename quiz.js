const questions = [
    {
        question: "What is Goku’s Saiyan birth name?",
        answers: [
            { text: "Bardock", correct: false },
            { text: "Raditz", correct: false },
            { text: "Kakarot", correct: true },
            { text: "Vegeta", correct: false }
        ]
    },
    {
        question: "Who is Naruto’s first sensei?",
        answers: [
            { text: "Jiraiya", correct: false },
            { text: "Iruka Umino", correct: true },
            { text: "Kakashi Hatake", correct: false },
            { text: "Asuma Sarutobi", correct: false }
        ]
    },
    {
        question: "What is the name of Luffy’s pirate crew?",
        answers: [
            { text: "Red Hair Pirates", correct: false },
            { text: "Heart Pirates", correct: false },
            { text: "Straw Hat Pirates", correct: true },
            { text: "Whitebeard Pirates", correct: false }
        ]
    },
    {
        question: "What is Izuku Midoriya’s Quirk called?",
        answers: [
            { text: "All For One", correct: false },
            { text: "Explosion", correct: false },
            { text: "One For All", correct: true },
            { text: "Full Cowl", correct: false }
        ]
    },
    {
        question: "What type of Breathing technique does Zenitsu Agatsuma primarily use?",
        answers: [
            { text: "Water Breathing", correct: false },
            { text: "Flame Breathing", correct: false },
            { text: "Thunder Breathing", correct: true },
            { text: "Wind Breathing", correct: false }
        ]
    },
    {
        question: "What is Saitama’s hero rank at the beginning of the series?",
        answers: [
            { text: "C-Class", correct: true },
            { text: "B-Class", correct: false },
            { text: "A-Class", correct: false },
            { text: "S-Class", correct: false }
        ]
    },
    {
        question: "What is the name of Sukuna’s Domain Expansion?",
        answers: [
            { text: "Infinite Void", correct: false },
            { text: "Malevolent Shrine", correct: true },
            { text: "Chimera Shadow Garden", correct: false },
            { text: "Coffin of the Iron Mountain", correct: false }
        ]
    },
    {
        question: "What is the name of the Titan power originally possessed by Eren Yeager?",
        answers: [
            { text: "Armored Titan", correct: false },
            { text: "Beast Titan", correct: false },
            { text: "Attack Titan", correct: true },
            { text: "War Hammer Titan", correct: false }
        ]
    },
    {
        question: "Who was the original creator of the Rasengan?",
        answers: [
            { text: "Jiraiya", correct: false },
            { text: "Minato Namikaze", correct: true },
            { text: "Tobirama Senju", correct: false },
            { text: "Hiruzen Sarutobi", correct: false }
        ]
    },
    {
        question: "Who was the first character to achieve Super Saiyan 2 on-screen in DBZ?",
        answers: [
            { text: "Goku", correct: false },
            { text: "Vegeta", correct: false },
            { text: "Gohan", correct: true },
            { text: "Future Trunks", correct: false }
        ]
    }
];
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion() {
    resetState();

    let currentQuestion = questions[currentQuestionIndex];
    questionElement.innerHTML = currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);

        button.addEventListener("click", function () {
            selectAnswer(answer.correct, button);
        });
    });
}

function resetState() {
    nextButton.style.display = "none";
    answerButtons.innerHTML = "";
}

function selectAnswer(isCorrect, button) {

    if (isCorrect) {
        button.classList.add("correct");
        score++; 
    } else {
        button.classList.add("wrong");
    }

    Array.from(answerButtons.children).forEach(btn => {
        btn.disabled = true;
    });

    nextButton.style.display = "block";
}

nextButton.addEventListener("click", function () {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showFinalScore();
    }
});

function showFinalScore() {
    resetState();
    questionElement.innerHTML = 
        "Quiz Finished! <br><br>Your Final Score: " 
        + score + " / " + questions.length;

    nextButton.innerHTML = "Restart";
    nextButton.style.display = "block";

    nextButton.onclick = function () {
        startQuiz();
    };
}

startQuiz();