let input1 = document.querySelector(".questionOne");
let input2 = document.querySelector(".questionTwo");
let button = document.querySelector(".button");

button.onclick = function () {
  let answer1 = input1.value;
  let answer2 = input2.value;

  if (answer1 === "Sasuke" && answer2 === "Naruto") {
    alert("You are the Hero | Loyal, determined, and brave.");
  } 
  else if (answer1 === "Sasuke" && answer2 === "Shikamaru") {
    alert("You are the Strategist | Calm, smart, and logical.");
  } 
  else if (answer1 === "Gaara" && answer2 === "Naruto") {
    alert("You are the Redeemed Warrior | Quiet but powerful.");
  } 
  else if (answer1 === "Gaara" && answer2 === "Shikamaru") {
    alert("You are the Strategist | Calm, smart, and logical.");
  } 
  else {
    alert("Try using Naruto, Sasuke, Gaara, or Shikamaru!");
  }
};