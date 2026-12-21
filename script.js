const noButton = document.getElementById("noButton");

// O botão "NÃO" tenta escapar da pergunta 😂
noButton.addEventListener("mouseover", moveButton);
noButton.addEventListener("touchstart", function (event) {
  event.preventDefault();
  moveButton();
}, { passive: false });

function moveButton() {
  const maxX = Math.max(10, window.innerWidth - noButton.offsetWidth - 20);
  const maxY = Math.max(10, window.innerHeight - noButton.offsetHeight - 20);

  noButton.style.position = "fixed";
  noButton.style.left = Math.random() * maxX + "px";
  noButton.style.top = Math.random() * maxY + "px";
}

// O botão SIM abre uma conversa no WhatsApp com uma mensagem divertida.
function sendWhatsApp() {
  const phone = "5511961671532";
  const message = encodeURIComponent(
    "Oi, Pavanelli! 😂❤️ Aceito o convite! Pode preparar as flores, calibrar os pneus do Uninho e escolher o destino. Só não vale amarelar na hora do encontro! 🌹🚗"
  );

  window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
}

// Corações flutuando
function createHeart() {
  const heart = document.createElement("span");
  heart.className = "heart";
  heart.textContent = "♥";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (12 + Math.random() * 20) + "px";
  heart.style.animationDuration = (5 + Math.random() * 5) + "s";
  document.getElementById("hearts").appendChild(heart);
  setTimeout(() => heart.remove(), 10000);
}

setInterval(createHeart, 600);

// A foto preenche a moldura sem distorcer. Basta trocar meu-carro.jpg
// pela foto do seu carro, mantendo esse nome.
const carPhoto = document.getElementById("carPhoto");
carPhoto.addEventListener("error", function () {
  this.alt = "Adicione sua foto na pasta principal com o nome meu-carro.jpg";
});
