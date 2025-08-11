const progressoElemento = document.getElementById('progress-bar');
const listaDivs = Array.from(document.querySelectorAll('.photo'));

let progressoAtual = 0;
let posicao = 0;
const duracaoTotal = 5;
const passo = 100 / (duracaoTotal * 20);

setInterval(() => {
    progressoAtual += passo;
    progressoElemento.value = progressoAtual;

    if (progressoAtual >= 100) {
        progressoAtual = 0;
        listaDivs[posicao].style.display = "none";
        posicao = (posicao + 1) % listaDivs.length;
        listaDivs[posicao].style.display = "flex";
    }
}, 50);
