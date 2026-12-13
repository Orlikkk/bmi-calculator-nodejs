const express = require('express');
const path = require('path');
const router = express.Router();


router.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'views', 'index.html'));
});


router.post('/calculate-bmi', (req, res) => {
  const weight = parseFloat(req.body.weight);
  const height = parseFloat(req.body.height);


  if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
    return res.status(400).send(renderResultPage({
      error: 'Please enter valid positive numbers for both weight and height.'
    }));
  }


  const bmi = weight / (height * height);
  const roundedBmi = bmi.toFixed(1);


  let category = '';
  let colorClass = '';
  let message = '';

  if (bmi < 18.5) {
    category = 'Underweight';
    colorClass = 'underweight';
    message = 'Your BMI indicates that you are underweight.';
  } else if (bmi < 25) {

    category = 'Normal weight';
    colorClass = 'normal';
    message = 'Great job! Your weight is within the normal range.';
  } else if (bmi < 30) {
    category = 'Overweight';
    colorClass = 'overweight';
    message = 'Your BMI indicates that you are slightly overweight.';
  } else {
    category = 'Obese';
    colorClass = 'obese';
    message = 'Your BMI falls into the obese category. Consider consulting a specialist.';
  }

  res.send(renderResultPage({
    bmi: roundedBmi,
    category,
    colorClass,
    message,
    weight,
    height
  }));
});


function renderResultPage(data) {
  const content = data.error
    ? `<div class="result-box error">
         <h2>Invalid Input</h2>
         <p>${data.error}</p>
       </div>`
    : `<div class="result-box ${data.colorClass}">
         <h2>Your BMI: ${data.bmi}</h2>
         <p class="category-badge">${data.category}</p>
         <p>${data.message}</p>
         <small>Weight: ${data.weight} kg | Height: ${data.height} m</small>
       </div>`;

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>BMI Result</title>
      <link rel="stylesheet" href="/style.css" />
    </head>
    <body>
      <div class="container">
        <h1>BMI Calculator Result</h1>
        ${content}
        <a href="/" class="btn back-btn">Calculate Again</a>
      </div>
    </body>
    </html>
  `;
}

module.exports = router;