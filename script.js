const prompt = require('prompt-sync')();
console.log('Welcome to the Quiz!');
const name = prompt('What is your name? ');
console.log(`Hello, ${name}!`);
let correctAnswers = 0;
const q1 = prompt('When did India got independence?');
const aq1 = '1947';
if (q1 === aq1) {
  console.log('Correct!');
  correctAnswers++;
} else {
  console.log('Incorrect. The correct answer is 1947.');
}
const q2 = prompt('What is the capital of India?');
const aq2 = 'New Delhi';
if (q2 === aq2) {
  console.log('Correct!');
    correctAnswers++;
} else {
    console.log('Incorrect. The correct answer is New Delhi.');
}
const q3 = prompt('Who is the Prime Minister of India?');
const aq3 = 'Narendra Modi';
if (q3 === aq3) {
  console.log('Correct!');
    correctAnswers++;
} else {
    console.log('Incorrect. The correct answer is Narendra Modi.');
}
const q4 = prompt('What is the currency of India?');
const aq4 = 'Rupee';
if (q4===aq4) {
  console.log('Correct!');
    correctAnswers++;
} else {
    console.log('Incorrect. The correct answer is Rupee.');
}
console.log(`You got ${correctAnswers} out of 4 correct.`);