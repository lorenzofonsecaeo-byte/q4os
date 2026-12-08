// 1. Executa automaticamente toda vez que qualquer página carrega
let temaSalvo = localStorage.getItem('tema');

if (temaSalvo === 'escuro') {
    document.body.classList.add('modo-escuro');
    let botao = document.getElementById('btn-tema');
    if (botao) {
        botao.innerText = '☀️ Ativar Modo Claro';
    }
}

// 2. Executa quando o usuário clica no botão
function mudarTema() {
    let corpo = document.body;
    let botao = document.getElementById('btn-tema');

    corpo.classList.toggle('modo-escuro');

    if (corpo.classList.contains('modo-escuro')) {
        botao.innerText = '☀️ Ativar Modo Claro';
        localStorage.setItem('tema', 'escuro'); // Salva 'escuro' na memória
    } else {
        botao.innerText = '🌙 Ativar Modo Escuro';
        localStorage.setItem('tema', 'claro');  // Salva 'claro' na memória
    }
}

// 3. Verificador de Requisitos de RAM (index.html)
function verificarRam() {
    let campo = document.getElementById('campo-ram');
    let resposta = document.getElementById('resultado-ram');
    let ram = Number(campo.value); // Converte o texto digitado em número

    if (ram <= 0) {
        resposta.innerText = '⚠️ Por favor, digite um valor válido em MB (ex: 512).';
    } else if (ram < 128) {
        resposta.innerText = '❌ Abaixo do mínimo (128 MB). O sistema pode não iniciar.';
    } else if (ram < 512) {
        resposta.innerText = '✅ Roda o Q4OS! Escolha o perfil "Sistema Puro" ou "Instalação Básica".';
    } else {
        resposta.innerText = '🚀 Excelente! Seu PC roda o "Desktop Completo" com folga!';
    }
}

// 4. Filtro de Busca Instantânea na Tabela (jogos.html)
function filtrarJogos() {
    let termo = document.getElementById('busca-jogos').value.toLowerCase();
    let linhas = document.querySelectorAll('tbody tr'); // Pega todas as linhas da tabela

    for (let i = 0; i < linhas.length; i++) {
        let textoLinha = linhas[i].innerText.toLowerCase();

        if (textoLinha.includes(termo)) {
            linhas[i].style.display = ''; // Mostra a linha
        } else {
            linhas[i].style.display = 'none'; // Esconde a linha
        }
    }
}

// 5. Botão Copiar Comando (desenvolvimento.html)
function copiarComando(textoComando, botaoClicado) {
    // Copia o comando para a área de transferência do sistema
    navigator.clipboard.writeText(textoComando);

    // Muda o texto e a cor do botão clicado para dar retorno visual
    botaoClicado.innerText = '✅ Copiado!';
    botaoClicado.style.backgroundColor = '#16a34a';

    // Volta o botão ao normal depois de 2000 milissegundos (2 segundos)
    setTimeout(function() {
        botaoClicado.innerText = 'Copiar';
        botaoClicado.style.backgroundColor = '';
    }, 2000);
}

// 6. Saudação por Horário + Contador de Visitas (Todas as páginas)
let agora = new Date();
let hora = agora.getHours(); // Pega a hora atual do relógio do sistema (0 a 23)
let saudacao = '';

if (hora >= 5 && hora < 12) {
    saudacao = '🌅 Bom dia';
} else if (hora >= 12 && hora < 18) {
    saudacao = '☀️ Boa tarde';
} else {
    saudacao = '🌙 Boa noite';
}

// Lê quantas visitas já existiam na memória do navegador (se não existir, começa em 0)
let visitas = Number(localStorage.getItem('totalVisitas')) || 0;
visitas++; // Soma +1 visita atual
localStorage.setItem('totalVisitas', visitas); // Guarda o novo número

// Exibe a mensagem usando Template String (crases)
let paragrafoVisita = document.getElementById('info-visita');
if (paragrafoVisita) {
    paragrafoVisita.innerText = `${saudacao}! Esta é a sua visita de número ${visitas} ao Guia Q4OS 32-Bit.`;
}
