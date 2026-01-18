const currentLocation = window.location.pathname;
const navLinks = document.querySelectorAll('nav ul li a');

navLinks.forEach(link => {
    if (link.href.includes(currentLocation)) {
        link.classList.add('active');
    }
});


if (document.getElementById('quizForm')) {
    document.getElementById('quizForm').addEventListener('submit', function(e) {
        e.preventDefault();
    
        const bonnesReponses = {
            question1: "A",
            question2: "A",
            question3: "A",
            question4: "A",
            question5: "C",
            question6: "B",
            question7: "A",
            question8: "B",
            question9: "A",
            question10: "A",
            question11: "C",
            question12: "C",
            question13: "A",
            question14: "B",
            question15: "A"
        };
    
        let score = 0;
        const totalQuestions = 15;
    
        for (let i = 1; i <= totalQuestions; i++) {
            const questionName = "question" + i;
            const selected = document.querySelector('input[name="' + questionName + '"]:checked');
            const bonneReponse = bonnesReponses[questionName];
            
            if (selected && selected.value === bonneReponse) {
                score = score + 1;
            }
        }
    
        const resultatDiv = document.getElementById('resultat');
        resultatDiv.innerHTML = '<h2>Votre score: ' + score + ' / ' + totalQuestions + '</h2>';
        resultatDiv.style.display = 'block';
    });
}
