const mainTexts = [
  "gorszy dzień? 🥺",
  "Hej, wszystko w porządku? 🥺",
  "Może potrzebujesz wsparcia?🥺",
  "Jestem tu dla Ciebie 💖",
  "hejka, coś się stało???",
  "kliknij, nie pożałujesz💖",
  "jestem tu dla ciebie :3"
];

const smileTexts = [
  "Jesteś naprawdę wyjątkowa",
  "Twój uśmiech jest piękny",
  "To nigdy nie była twoja wina, pamiętaj o tym, jesteś najcudowniejszą dziewczyną na świecie",
  "Zasługujesz na wszystko co najlepsze",
  "Jesteś wspaniała, nie zmieniaj się",
  "wierzę w ciebie <3",
  "jesteś cudowna",
  "znaczysz więcej niż wszystko",
  "masz piękne oczka",
  "zawsze byłaś i będziesz najważniejsza"
];

const gifs = [
  "cat1.gif",
  "cat3.gif"
];

function random(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/* TYPING */
function typeText(elementId, text, speed = 40) {
  const el = document.getElementById(elementId);
  if (!el) return;

  el.innerHTML = "";
  let i = 0;

  function typing() {
    if (i < text.length) {
      el.innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, speed);
    }
  }

  typing();
}

/* GENEROWANIE */
function generateText() {
  typeText("mainText", random(mainTexts));
}

function generateSmile() {
  typeText("smileText", random(smileTexts));

  const left = document.getElementById("catLeft");
  const right = document.getElementById("catRight");

  if (left && right) {
    left.src = random(gifs);
    right.src = random(gifs);
  }
}

/* NAWIGACJA */
function goNext() {
  window.location.href = "usmiech.html";
}

function goBack() {
  window.history.back();
}

/* SERDUSZKA */
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "💖";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (15 + Math.random() * 20) + "px";

  document.querySelector(".hearts").appendChild(heart);

  setTimeout(() => heart.remove(), 6000);
}

setInterval(createHeart, 500);

/* START */
window.onload = () => {
  generateText();
  generateSmile();
};