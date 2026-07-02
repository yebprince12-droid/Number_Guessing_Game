//number guessing game
//initializing minimum and maximum values where the guess must fall in
const minNum = 1;
const maxNum = 100;
//inisializing the answer constant that gives the random outcomes btn. the minimun and maximum values
const answer = Math.floor(Math.random() * (maxNum - minNum + 1) + minNum);

let attempts = 0; //This variables show the number of times before guessing it right
let guess; //his variable collects the input from the user
let isRunning = true; //boolean value for the while loop

while (isRunning) {
  //taking the output from the user
  guess = window.prompt(`Enter a number between ${minNum} - ${maxNum}`);
  guess = Number(guess); //making the input a number data type

  //making sure the input is a number
  if (isNaN(guess)) {
    window.alert("The input must be a number");
  } else if (guess < minNum || guess > maxNum) {
    //Makikng sure the number is btn. the min and max values
    window.alert(`The number must be between ${minNum} and ${maxNum}`);
  } else {
    //if all the conditions are false then it starts counting attemps
    attempts++;
    //tells the user how their number is apart from the answer
    if (guess < answer) {
      window.alert("Your guess is too low");
    } else if (guess > answer) {
      window.alert("Your guess is too high");
    } else if (guess === answer) {
      window.alert(
        `Congratulations!, The answer is: ${answer} attempts ${attempts}`,
      );
    }
  }
}
