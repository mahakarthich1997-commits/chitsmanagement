import "./WelcomeSplash.css";

export default function showWelcomeSplash() {
  const splash = document.createElement("div");
  splash.className = "splash";

  // ₹ coins
  for (let i = 0; i < 45; i++) {
    const coin = document.createElement("span");
    const size = 28 + Math.random() * 24;

    coin.className = "coin";
    coin.textContent = "₹";
    coin.style.left = Math.random() * 100 + "%";
    coin.style.width = size + "px";
    coin.style.height = size + "px";
    coin.style.fontSize = size * 0.55 + "px";
    coin.style.animationDelay = Math.random() * 1.5 + "s";
    coin.style.animationDuration = 2 + Math.random() * 1.5 + "s";

    splash.appendChild(coin);
  }

  // Welcome message
  const box = document.createElement("div");
  box.className = "splash-text";
  box.innerHTML = "<p>WELCOME TO</p><h1>Karur Kauveri <span>Chits</span></h1>";
  splash.appendChild(box);

  document.body.appendChild(splash);

  // Click panna illa 5 seconds-la close
  splash.onclick = () => splash.remove();
  setTimeout(() => splash.remove(), 5000);
}