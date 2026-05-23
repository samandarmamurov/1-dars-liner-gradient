const body = document.body;

function getRandomHex() {
  const hexColor = "abcdef0123456789";
  let hex = "#";
  for (let i = 0; i < 6; i++) {
    hex += hexColor[Math.trunc(Math.random() * 16)];
  }
  return hex;
}

function getRandomGradient() {
  const color1 = getRandomHex();
  const color2 = getRandomHex() ;

  const angle = Math.trunc(Math.random () * 360);

  body.style.background = `linear-gradient(${angle}deg, ${color1}, ${color2})`;
  document.querySelector("h1").textContent = `${color1}  ${color2}`;
}