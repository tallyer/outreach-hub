
function checkPotionAnswers() {
  const inputs = document.querySelectorAll('.numberInputTable input[type="number"]');
  let allCorrect = true;
  let filledCount = 0;

  inputs.forEach(input => {
    const userAnswer = parseFloat(input.value.trim());
    const correctAnswer = parseFloat(input.getAttribute('data-answer'));

    if (input.value.trim() === '') {
      input.classList.remove('correct', 'incorrect');
      allCorrect = false;
    } else if (userAnswer === correctAnswer) {
      input.classList.add('correct');
      input.classList.remove('incorrect');
      filledCount++;
    } else {
      input.classList.add('incorrect');
      input.classList.remove('correct');
      allCorrect = false;
      filledCount++;
    }
  });

  const feedback = document.getElementById('feedback-message');
  if (filledCount < inputs.length) {
    feedback.textContent = "Please fill in all the blank fields before checking!";
    feedback.className = "feedback-warning";
  } else if (allCorrect) {
    feedback.textContent = "Great job! All unit costs and profits are correct.";
    feedback.className = "feedback-success";
  } else {
    feedback.textContent = "Some answers need another look. Check the red highlighted boxes!";
    feedback.className = "feedback-error";
  }
}
