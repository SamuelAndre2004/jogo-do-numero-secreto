let ListadeNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = gerarNumeroaleatorio();
let tentativas = 1;

function verificarChute() {
    console.log(numeroSecreto);
    let chute = document.querySelector('input').value;
    if (chute == numeroSecreto) {
        exibirTextosNaTela('h1', 'Acertou!');
        let palavraTentativas = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Você descobriu o número secreto com ${tentativas} ${palavraTentativas}!`;
        exibirTextosNaTela('p', mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (chute > numeroSecreto) {
            exibirTextosNaTela('p', 'O número secreto é menor!');
        } else {
            exibirTextosNaTela('p', 'O número secreto é maior!');
        }
        tentativas++;
        limparCampo();
    }
}

function exibirTextosNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
}

function exibirMensagemInicial() {
    exibirTextosNaTela('h1', 'Jogo do número secreto');
    exibirTextosNaTela('p', 'Escolha um número entre 1 e 10');
}
exibirMensagemInicial();

function gerarNumeroaleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let QuantidadeDeElementosNaLista = ListadeNumerosSorteados.length;

    if (QuantidadeDeElementosNaLista == numeroLimite) {
        ListadeNumerosSorteados = [];
    }

    if (ListadeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroaleatorio();
    } else {
        ListadeNumerosSorteados.push(numeroEscolhido);
        console.log(ListadeNumerosSorteados);
        return numeroEscolhido;
    }
}


function limparCampo() {
    let chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroaleatorio(); 
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}

function pegarNumerosRepetidos() {
    let repetidos = [];
}