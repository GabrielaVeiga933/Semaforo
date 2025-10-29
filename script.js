const luzVermelha = document.getElementById("vermelho");
const luzAmarela = document.getElementById("amarelo");
const luzVerde = document.getElementById("verde");
const statusTexto = document.getElementById("status");
const inputVelocidade = document.getElementById("velocidade");
const valorVelocidade = document.getElementById("valorVelocidade");

let intervalo = null;
let etapaAtual = 0;
let tempo = parseInt(inputVelocidade.value);

valorVelocidade.textContent = tempo;

// Atualiza velocidade sem criar intervalos duplicados
inputVelocidade.addEventListener("input", () => {
  tempo = parseInt(inputVelocidade.value);
  valorVelocidade.textContent = tempo;
  if (intervalo !== null) iniciarSequencia(); // reinicia sem duplicar
});

// Apaga todas as luzes
function apagarTodas() {
  luzVermelha.classList.remove("aceso");
  luzAmarela.classList.remove("aceso");
  luzVerde.classList.remove("aceso");
}

// Funções individuais com status
function acenderVermelho() {
  apagarTodas();
  luzVermelha.classList.add("aceso");
  statusTexto.textContent = "VERMELHO";
}

function acenderAmarelo() {
  apagarTodas();
  luzAmarela.classList.add("aceso");
  statusTexto.textContent = "AMARELO";
}

function acenderVerde() {
  apagarTodas();
  luzVerde.classList.add("aceso");
  statusTexto.textContent = "VERDE";
}

// Sequência automática controlada por setInterval
function iniciarSequencia() {
  pararSequencia(); // evita intervalos duplicados
  etapaAtual = 0;

  intervalo = setInterval(() => {
    if (etapaAtual === 0) acenderVermelho();
    else if (etapaAtual === 1) acenderAmarelo();
    else acenderVerde();

    etapaAtual = (etapaAtual + 1) % 3;
  }, tempo);

  statusTexto.textContent = "Modo automático";
}

// Interrompe a sequência e apaga as luzes 
function pararSequencia() {
  clearInterval(intervalo);
  intervalo = null;
  apagarTodas();
  statusTexto.textContent = "Sequência pausada";
}

// Botões
document.getElementById("btnIniciar").addEventListener("click", iniciarSequencia);
document.getElementById("btnParar").addEventListener("click", pararSequencia);
document.getElementById("btnVermelho").addEventListener("click", () => { pararSequencia(); acenderVermelho(); });
document.getElementById("btnAmarelo").addEventListener("click", () => { pararSequencia(); acenderAmarelo(); });
document.getElementById("btnVerde").addEventListener("click", () => { pararSequencia(); acenderVerde(); });
