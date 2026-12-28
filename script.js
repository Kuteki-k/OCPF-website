const projects = [
  {
    img: "img/2.jpeg",
    h1: "Vizita Elfilor",
    p: "Un proiect important al asociației a fost „Vizita Elfilor”, prin care am oferit atât famililor din cadrul asistenței sociale din localitatea Păușești-Măglași, cât şi şcoliilor Copaceni Racovita si Bolta donații constând în haine, jucării, dulciuri și produse necesare acestora. În cadrul acestui proiect: am revenit în comunitate pentru a oferi un brad de Crăciun unei familii fără posibilități; am organizat vizite alături de Moș Crăciun, inclusiv în zone greu accesibile, pentru ca copiii, vârstnicii și familiile izolate să poată beneficia de aceste momente.",
  },
  {
    img: "img/1.jpeg",
    h1: "Școala Copaceni",
    p: "Asociația a desfășurat un proiect educațional la Școala Copaceni. unde au fost organizate jocuri educative și activități interactive pentru copii.Prin implicarea tinerilor voluntari, proiectul oferă elevilor exemple de comportament social-pozitiv, creând un mediu prietenos, amuzant, interactiv și sigur, în care elevii se pot exprima liber, fiecare simțindu-se valorizat.",
  },
  {
    img: "img/3.jpeg",
    h1: "Activități educative și recreative",
    p: "În perioada sărbătorilor de iarnă, am organizat: ateliere de jocuri și activități handmade pentru copii; realizarea de brăduți și decorațiuni, oferind părinților posibilitatea de a se ocupa de cumpărăturile de sezon; colectare de donații (jucării, haine) pentru proiectele sociale din Păușești-Măglași.",
  },
  {
    img: "img/4.jpeg",
    h1: "Implicare în protecția animalelor",
    p: "Asociația s-a implicat și în cazuri punctuale de protecție a animalelor, printre care: salvarea pisicuței Spookie, diagnosticată cu rahitism, căreia i-au fost oferite adăpost, hrană, tratament medical și recuperare completă, fiind ulterior adoptată responsabil; sprijinirea a două pisici rămase fără frățior (decedat dintr-o boală contagioasă), care au fost verificate medical, vaccinate și date spre adopție.",
  },
];
const leftButton = document.getElementById("leftButton");
const rightButton = document.getElementById("rightButton");
const info = document.getElementById("info");
const projectText = document.getElementById("projectText");
const projectImg = document.getElementById("projectImg");
const ibanText = document.getElementById("iban");

let isInfoOpen = false;
let lock = false;
let currentProject = 0;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function clickInfo() {
  if (lock) {
    return;
  }
  if (isInfoOpen) {
    leftButton.style.display = "flex";
    rightButton.style.display = "flex";
    projectText.style.display = "none";
    info.style.border = "4px solid #ffffff";
    info.children[0].style.color = "#ffffff";
    isInfoOpen = false;
  } else {
    leftButton.style.display = "none";
    rightButton.style.display = "none";
    projectText.style.display = "block";
    info.style.border = "4px solid #2C5F2D";
    info.children[0].style.color = "#2C5F2D";
    isInfoOpen = true;
  }
}

function switchProject(index) {
  projectImg.src = projects[index].img;
  projectText.children[0].innerHTML = projects[index].h1;
  projectText.children[1].innerHTML = projects[index].p;
}

async function swipe(index) {
  //  s
  const duration = 0.4;
  lock = true;
  projectImg.style.animation =
    "fadeOut " + (duration / 2).toString() + "s linear";
  await sleep((duration / 2) * 1000);
  switchProject(index);
  projectImg.style.animation =
    "fadeIn " + (duration / 2).toString() + "s linear";
  await sleep((duration / 2) * 1000);
  projectImg.style.animation = "none";
  lock = false;
}

async function clickRightButton() {
  if (lock) {
    return;
  }
  currentProject = (currentProject + 1) % projects.length;
  swipe(currentProject);
}

async function clickLeftButton() {
  if (lock) {
    return;
  }
  currentProject = currentProject - 1;
  if (currentProject < 0) {
    currentProject = projects.length - 1;
  }
  swipe(currentProject);
}

function copyIban() {
  let iban = "RO37 RNCB 0263 1820 5919 0001";
  navigator.clipboard.writeText(iban);
  alert("IBAN-ul a fost copiat in clipboard.");
}

function loadImages () {
  for (let i = 0; i < projects.length; ++i) {
    let img = new Image();
    img.src = projects[i].img;
  }
}

info.addEventListener("click", clickInfo);
rightButton.addEventListener("click", clickRightButton);
leftButton.addEventListener("click", clickLeftButton);
ibanText.addEventListener("click", copyIban);

loadImages();
switchProject(0);
