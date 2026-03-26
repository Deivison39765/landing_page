
const mensagem = document.createElement('div');
mensagem.id = 'mensagem';
mensagem.style.position = 'fixed';
mensagem.style.top = '10px';
mensagem.style.right = '10px';
mensagem.style.backgroundColor = '#ff0000';
mensagem.style.color = '#fff';
mensagem.style.padding = '10px 20px';
mensagem.style.borderRadius = '5px';
mensagem.style.display = 'none';
mensagem.style.zIndex = '9999';
mensagem.style.fontSize = '1.6rem';
document.body.appendChild(mensagem);

function mostrarMensagem(texto) {
    mensagem.textContent = texto;
    mensagem.style.display = 'block';
    setTimeout(() => {
        mensagem.style.display = 'none';
    }, 3000);
}

const menuBotoes = document.querySelectorAll('.menu-btn');

menuBotoes.forEach(botao => {
    botao.addEventListener('click', (e) => {
        e.preventDefault();
        const idSecao = botao.getAttribute('data-target');
        document.getElementById(idSecao).scrollIntoView({ behavior: 'smooth' });
    });
});

const botaoPedir = document.querySelector('.Pedir');
const botaoEscolher = document.querySelector('.escolher');

botaoPedir.addEventListener('click', () => {
    mostrarMensagem('Redirecionando para o Instagram!');
    window.open('https://www.instagram.com/lcp.biritinga', '_blank');
});

botaoEscolher.addEventListener('click', () => {
    mostrarMensagem('Escolha o sabor desejado!');
    document.getElementById('cardapio').scrollIntoView({ behavior: 'smooth' });
});

const botoesCard = document.querySelectorAll('.btn-pedir');

botoesCard.forEach((botao) => {
    botao.addEventListener('click', () => {
        const nomeProduto = botao.closest('.card').querySelector('h3').innerText;
        const preco = botao.closest('.card').querySelector('.preco').innerText;
        mostrarMensagem(`Você escolheu: ${nomeProduto} - ${preco}`);
        window.open('https://www.instagram.com/lcp.biritinga', '_blank');
    });
});

const contatoInstagram = document.querySelector('.contatos-secao div:nth-child(2)');
contatoInstagram.addEventListener('click', () => {
    mostrarMensagem('Abrindo Instagram!');
    window.open('https://www.instagram.com/lcp.biritinga', '_blank');
});