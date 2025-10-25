// Typewriter
const text = "Explore experiências visuais, produtos inovadores e o poder do design digital.";
let index = 0;
function typeWriter() {
  if (index < text.length) {
    document.getElementById("typewriter").innerHTML += text.charAt(index);
    index++;
    setTimeout(typeWriter, 50);
  }
}
window.onload = typeWriter;

// Textos produtos
const descricoes = [
  "Sabemos o quanto é importante ter ferramentas que acompanham o seu ritmo. Essa engrenagem foi feita para impulsionar suas ideias com gentileza e eficiência.",
  "Toda grande inovação começa com um pequeno brilho. Essa ideia quântica nasce para inspirar e apoiar sua criatividade em cada passo.",
  "Construir conexões é sobre empatia e colaboração. A Rede Sináptica existe para aproximar pessoas e sonhos.",
  "A leveza do Hover Module representa liberdade — seu design é um lembrete de que a tecnologia pode flutuar com propósito e humanidade."
];

// Mostrar descrição ao clicar
function mostrarDescricao(i) {
  const cards = document.querySelectorAll(".card");
  cards.forEach((c, index) => {
    const desc = c.querySelector(".descricao");
    if (index === i) {
      c.classList.toggle("mostrar");
      desc.innerText = descricoes[i];
    } else {
      c.classList.remove("mostrar");
      c.querySelector(".descricao").innerText = "";
    }
  });
}

// Botão produtos e fechar
const btnProdutos = document.getElementById("btn-ver-produtos");
const btnFecharProdutos = document.getElementById("btn-fechar-produtos");
const secaoProdutos = document.getElementById("produtos");

btnProdutos.addEventListener("click", () => {
  secaoProdutos.classList.remove("oculto");
  btnFecharProdutos.style.display = "inline-block";
  secaoProdutos.scrollIntoView({ behavior: "smooth" });
});

btnFecharProdutos.addEventListener("click", () => {
  secaoProdutos.classList.add("oculto");
  btnFecharProdutos.style.display = "none";
});

// Mensagem futurista ao enviar
function showMessage() {
  const alertBox = document.createElement("div");
  alertBox.className = "neon-alert";
  alertBox.innerHTML = `
    <p>🚀 Mensagem simulada com sucesso!<br>
    O futuro do design começa com você 💫</p>
  `;
  document.body.appendChild(alertBox);

  // Som digital leve
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = "sine";
  o.frequency.setValueAtTime(880, ctx.currentTime);
  g.gain.setValueAtTime(0.05, ctx.currentTime);
  o.connect(g).connect(ctx.destination);
  o.start();
  o.stop(ctx.currentTime + 0.15);

  // Remove após 3s
  setTimeout(() => {
    alertBox.classList.add("hide");
    setTimeout(() => alertBox.remove(), 500);
  }, 3000);
}
