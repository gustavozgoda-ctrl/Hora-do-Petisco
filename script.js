let lanches = 0;

const botaoLanche = document.getElementById("btn-lanche");
const textoContador = document.getElementById("contador");
const textoMensagem = document.getElementById("mensagem");

botaoLanche.addEventListener("click", function () {
  lanches = lanches + 1;
  textoContador.textContent = "Lanches: " + lanches;

  if (lanches >= 5) {
    textoMensagem.textContent = "🎉 Seu bichinho está feliz!";
  }
});
