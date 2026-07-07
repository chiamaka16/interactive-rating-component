"use strict";

const ratingBtnCont = document.querySelector(".rating-btn");
const submitBtnCont = document.getElementById("submit-btn");
const thankStateCont = document.getElementById("thank-state");
const selectedBadgeCont = document.getElementById("selected-badge");
const cardCont = document.querySelector(".card");
const btn1 = document.getElementById("btn-1");
const btn2 = document.getElementById("btn-2");
const btn3 = document.getElementById("btn-3");
const btn4 = document.getElementById("btn-4");
const btn5 = document.getElementById("btn-5");
let num;
function handleBtn1() {
  btn1.style.backgroundColor = "white";
  btn1.style.color = "black";
  btn2.style.backgroundColor = "hsl(216, 12%, 8%)";
  btn3.style.backgroundColor = "hsl(216, 12%, 8%)";
  btn4.style.backgroundColor = "hsl(216, 12%, 8%)";
  btn5.style.backgroundColor = "hsl(216, 12%, 8%)";
  btn2.style.color = "hsl(217, 12%, 63%)";
  btn3.style.color = "hsl(217, 12%, 63%)";
  btn4.style.color = "hsl(217, 12%, 63%)";
  btn5.style.color = "hsl(217, 12%, 63%)";
  num = btn1.textContent;
  console.log(num);
  selectedBadgeCont.textContent = "You Selected 1 Out Of 5";
}

btn1.addEventListener("click", handleBtn1);

function handleBtn2() {
  btn2.style.backgroundColor = "white";
  btn2.style.color = "black";
  btn1.style.backgroundColor = "hsl(216, 12%, 8%)";
  btn3.style.backgroundColor = "hsl(216, 12%, 8%)";
  btn4.style.backgroundColor = "hsl(216, 12%, 8%)";
  btn5.style.backgroundColor = "hsl(216, 12%, 8%)";
  btn1.style.color = "hsl(217, 12%, 63%)";
  btn3.style.color = "hsl(217, 12%, 63%)";
  btn4.style.color = "hsl(217, 12%, 63%)";
  btn5.style.color = "hsl(217, 12%, 63%)";
  num = btn2.textContent;
  console.log(num);
  selectedBadgeCont.textContent = "You Selected 2 Out Of 5";
}

btn2.addEventListener("click", handleBtn2);

function handleBtn3() {
  btn3.style.backgroundColor = "white";
  btn3.style.color = "black";
  btn4.style.backgroundColor = "hsl(216, 12%, 8%)";
  btn5.style.backgroundColor = "hsl(216, 12%, 8%)";
  btn1.style.backgroundColor = "hsl(216, 12%, 8%)";
  btn2.style.backgroundColor = "hsl(216, 12%, 8%)";
  btn1.style.color = "hsl(217, 12%, 63%)";
  btn2.style.color = "hsl(217, 12%, 63%)";
  btn4.style.color = "hsl(217, 12%, 63%)";
  btn5.style.color = "hsl(217, 12%, 63%)";
  num = btn3.textContent;
  console.log(num);
  selectedBadgeCont.textContent = "You Selected 3 Out Of 5";
}

btn3.addEventListener("click", handleBtn3);

function handleBtn4() {
  btn4.style.backgroundColor = "white";
  btn4.style.color = "black";
  btn3.style.backgroundColor = "hsl(216, 12%, 8%)";
  btn5.style.backgroundColor = "hsl(216, 12%, 8%)";
  btn1.style.backgroundColor = "hsl(216, 12%, 8%)";
  btn2.style.backgroundColor = "hsl(216, 12%, 8%)";
  btn1.style.color = "hsl(217, 12%, 63%)";
  btn2.style.color = "hsl(217, 12%, 63%)";
  btn3.style.color = "hsl(217, 12%, 63%)";
  btn5.style.color = "hsl(217, 12%, 63%)";
  num = btn4.textContent;
  console.log(num);
  selectedBadgeCont.textContent = "You Selected 4 Out Of 5";
}

btn4.addEventListener("click", handleBtn4);

function handleBtn5() {
  btn5.style.backgroundColor = "white";
  btn5.style.color = "black";
  btn3.style.backgroundColor = "hsl(216, 12%, 8%)";
  btn4.style.backgroundColor = "hsl(216, 12%, 8%)";
  btn1.style.backgroundColor = "hsl(216, 12%, 8%)";
  btn2.style.backgroundColor = "hsl(216, 12%, 8%)";
  btn1.style.color = "hsl(217, 12%, 63%)";
  btn2.style.color = "hsl(217, 12%, 63%)";
  btn3.style.color = "hsl(217, 12%, 63%)";
  btn4.style.color = "hsl(217, 12%, 63%)";
  num = btn5.textContent;
  console.log(num);
  selectedBadgeCont.textContent = "You Selected 5 Out Of 5";
}

btn5.addEventListener("click", handleBtn5);

function handleSubmit() {
  if (num === undefined) {
    return;
  }
  cardCont.style.display = "none";
  thankStateCont.style.display = "block";
}

submitBtnCont.addEventListener("click", handleSubmit);
