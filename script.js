// =========================
// START PAGE
// =========================

const startBtn = document.getElementById("startBtn");

if (startBtn) {

    startBtn.addEventListener("click", () => {

        localStorage.removeItem("score");
        localStorage.removeItem("total");

        window.location.href = "quiz.html";
    });
}


// =========================
// QUIZ PAGE
// =========================

const questionElement =
document.getElementById("question");

if (questionElement) {

    const questions = [

{
    question: "What does HTML stand for?",
    answers: [
        "Hyper Text Markup Language",
        "High Text Machine Language",
        "Home Tool Markup Language",
        "Hyper Transfer Markup Language"
    ],
    correct: 0
},

{
    question: "Which language is used for styling webpages?",
    answers: [
        "HTML",
        "Python",
        "CSS",
        "Java"
    ],
    correct: 2
},

{
    question: "Which language is used for webpage interactivity?",
    answers: [
        "JavaScript",
        "CSS",
        "Java",
        "SQL"
    ],
    correct: 0
},

{
    question: "Which symbol is used for single-line comments in JavaScript?",
    answers: [
        "<!-- -->",
        "//",
        "#",
        "**"
    ],
    correct: 1
},

{
    question: "Which company originally developed JavaScript?",
    answers: [
        "Google",
        "Netscape",
        "Apple",
        "Microsoft"
    ],
    correct: 1
},

{
    question: "Which HTML tag is used to create a hyperlink?",
    answers: [
        "<link>",
        "<href>",
        "<a>",
        "<url>"
    ],
    correct: 2
},

{
    question: "Which CSS property changes text color?",
    answers: [
        "font-color",
        "text-style",
        "background-color",
        "color"
    ],
    correct: 3
},

{
    question: "How do you declare a variable in JavaScript?",
    answers: [
        "variable name",
        "let name",
        "create name",
        "new name"
    ],
    correct: 1
},

{
    question: "Which method is used to select an element by ID?",
    answers: [
        "querySelectorAll()",
        "getElementsByClassName()",
        "getElementById()",
        "selectElement()"
    ],
    correct: 2
},

{
    question: "Which data structure is best for storing multiple quiz questions?",
    answers: [
        "String",
        "Boolean",
        "Array",
        "Number"
    ],
    correct: 2
}

];

    let currentQuestion = 0;
    let score = 0;

    const answerButtons =
    document.getElementById("answerButtons");

    const nextBtn =
    document.getElementById("nextBtn");

    const scoreDisplay =
    document.getElementById("score");

    const questionNumber =
    document.getElementById("questionNumber");


    function showQuestion() {

        resetState();

        let currentQuiz =
        questions[currentQuestion];

        questionNumber.innerText =
        `Question ${currentQuestion + 1} of ${questions.length}`;

        questionElement.innerText =
        currentQuiz.question;

        currentQuiz.answers.forEach(
            (answer, index) => {

                const button =
                document.createElement("button");

                button.innerText =
                answer;

                button.classList.add(
                    "answer-btn"
                );

                button.addEventListener(
                    "click",
                    () => selectAnswer(index)
                );

                answerButtons.appendChild(
                    button
                );
            }
        );
    }


    function resetState() {

        nextBtn.classList.add("hidden");
        answerButtons.innerHTML = "";
    }


    function selectAnswer(index) {

        const correctAnswer =
        questions[currentQuestion].correct;

        const buttons =
        document.querySelectorAll(
            ".answer-btn"
        );

        buttons.forEach(btn => {
            btn.disabled = true;
        });

        if (index === correctAnswer) {

            score++;

            scoreDisplay.innerText =
            score;

            buttons[index].classList.add(
                "correct"
            );

        } else {

            buttons[index].classList.add(
                "wrong"
            );

            buttons[correctAnswer]
            .classList.add("correct");
        }

        nextBtn.classList.remove(
            "hidden"
        );
    }


    nextBtn.addEventListener(
        "click",
        () => {

            currentQuestion++;

            if (
                currentQuestion <
                questions.length
            ) {

                showQuestion();

            } else {

                localStorage.setItem(
                    "score",
                    score
                );

                localStorage.setItem(
                    "total",
                    questions.length
                );

                window.location.href =
                "results.html";
            }
        }
    );

    showQuestion();
}



// =========================
// RESULT PAGE
// =========================

const resultText =
document.getElementById("resultText");

if (resultText) {

    const score =
    localStorage.getItem("score");

    const total =
    localStorage.getItem("total");

    resultText.innerText =
    `You scored ${score} out of ${total}!`;

    const restartBtn =
    document.getElementById("restartBtn");

    restartBtn.addEventListener(
        "click",
        () => {

            localStorage.clear();

            window.location.href =
            "index.html";
        }
    );
}