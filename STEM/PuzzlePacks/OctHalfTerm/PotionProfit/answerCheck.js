function checkPotionAnswers(lang) {
  // Target inputs directly inside tbody cells to ensure we only get user input boxes
  const inputs = Array.from(document.querySelectorAll('#selectedContent .numberInputTable tbody input'));
  
  let allFilled = true;
  let allCorrect = true;

  inputs.forEach(input => {
    // Read the current live value directly
    const userVal = input.value ? input.value.toString().trim() : '';
    const targetAnswer = input.getAttribute('data-answer');

    // Reset styles
    input.style.borderColor = '';
    input.style.backgroundColor = '';

    // Check if truly empty
    if (userVal === '') {
      allFilled = false;
      return;
    }

    // Compare numerically
    if (parseFloat(userVal) === parseFloat(targetAnswer)) {
      input.style.border = 'solid 5px #00ff00';
      input.style.backgroundColor = '#242753';
      input.style.color = 'white';
    } else {
      input.style.border = 'solid 5px #ff0000';
      input.style.backgroundColor = '#242753';
      input.style.color = 'white';
      allCorrect = false;
    }
  });

  const feedback = document.getElementById('feedback-message');
  if (lang === 'cy'){
    if (!allFilled) {
      feedback.textContent = "Llenwch bob maes gwag cyn gwirio!";
      feedback.style.color = "black";
    } else if (allCorrect) {
      feedback.textContent = "Gwaith gwych! Mae'r costau uned a'r elw i gyd yn gywir.";
      feedback.style.color = "black";
      feedback.style.backgroundColor = '#00ff00';
      feedback.style.padding = '1rem';
      feedback.style.borderRadius = '1rem';
    } else {
      feedback.textContent = "Mae angen ichi fwrw golwg arall ar rai o'r atebion. Gwiriwch y blychau sydd wedi'u hamlygu &acirc; lliw coch!";
      feedback.style.color = "black";
      feedback.style.backgroundColor = 'red';
      feedback.style.padding = '1rem';
      feedback.style.borderRadius = '1rem';
    }
  }
  else {
    if (!allFilled) {
      feedback.textContent = "Please fill in all the blank fields before checking!";
      feedback.style.color = "black";
    } else if (allCorrect) {
      feedback.textContent = "Great job! All unit costs and profits are correct.";
      feedback.style.color = "black";
      feedback.style.backgroundColor = '#00ff00';
      feedback.style.padding = '1rem';
      feedback.style.borderRadius = '1rem';
    } else {
      feedback.textContent = "Some answers need another look. Check the red highlighted boxes!";
      feedback.style.color = "black";
      feedback.style.backgroundColor = 'red';
      feedback.style.padding = '1rem';
      feedback.style.borderRadius = '1rem';
    }
  }
  
}