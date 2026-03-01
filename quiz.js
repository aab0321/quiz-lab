var questions = [
    "What planet do we live on?",
    "What color is a banana?",
    "What animal barks?"
];

var answers = [
    "earth",
    "yellow",
    "dog"
];

function quiz() {

    var points = 0;

    for (var i = 0; i < questions.length; i++) {

        var guesses = 3;

        while (guesses > 0) {

            var userAnswer = prompt(questions[i]);

            userAnswer = userAnswer.toLowerCase();

            if (userAnswer == answers[i]) {

                if (guesses == 3) {
                    points += 3;
                } else if (guesses == 2) {
                    points += 2;
                } else {
                    points += 1;
                }

                alert("Correct!");
                guesses = 0;

            } else {

                guesses--;

                if (guesses > 0) {
                    alert("Incorrect. Try again.");
                } else {
                    alert("Incorrect. Moving to next question.");
                }
            }
        }
    }

    return points;
}