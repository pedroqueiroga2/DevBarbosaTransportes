const botao = document.querySelector('.menu-botao');
const menu = document.getElementById('menu');

function abrirMenu(aberto) {
    menu.classList.toggle('aberto', aberto);
    botao.setAttribute('aria-expanded', aberto);
    botao.textContent = aberto ? 'Fechar' : 'Menu';
}

botao.addEventListener('click', () => {
    abrirMenu(botao.getAttribute('aria-expanded') !== 'true');
});

menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) abrirMenu(false);
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('aberto')) {
        abrirMenu(false);
        botao.focus();
    }
});

// Monta a mensagem do WhatsApp com o que a pessoa preencheu
const pedido = document.getElementById('orcamento');
pedido.addEventListener('submit', () => {
    const linhas = [
        ['Retirada', 'retirada'],
        ['Entrega', 'entrega'],
        ['Carga', 'carga'],
    ]
        .map(([nome, id]) => [nome, document.getElementById(id).value.trim()])
        .filter(([, valor]) => valor)
        .map(([nome, valor]) => `${nome}: ${valor}`);
    pedido.elements.text.value = ['Olá, quero realizar um orçamento', ...linhas].join('\n');
});

// O botão flutuante some quando já existe outra ação de orçamento na tela
const flutuante = document.querySelector('.btn-whatsapp');
const visiveis = new Set();
const observaAcoes = new IntersectionObserver((itens) => {
    itens.forEach((i) => (i.isIntersecting ? visiveis.add(i.target) : visiveis.delete(i.target)));
    flutuante.classList.toggle('escondido', visiveis.size > 0);
});
document.querySelectorAll('.botao, .link-zap, .campo').forEach((el) => observaAcoes.observe(el));

// Entrada das seções, uma vez só
const observaEntrada = new IntersectionObserver((itens) => {
    itens.forEach((i) => {
        if (!i.isIntersecting) return;
        i.target.classList.add('visto');
        observaEntrada.unobserve(i.target);
    });
}, { rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.surge').forEach((el) => observaEntrada.observe(el));

// A frase principal acende palavra por palavra durante a leitura
const frase = document.querySelector('.revela');
const palavras = frase.textContent.trim().split(/\s+/).map((p) => {
    const span = document.createElement('span');
    span.textContent = p;
    return span;
});
frase.replaceChildren(...palavras.flatMap((s) => [s, ' ']));
let agendado = false;
function acendeFrase() {
    agendado = false;
    const { top, height } = frase.getBoundingClientRect();
    const lido = (innerHeight * 0.88 - top) / (height + innerHeight * 0.3);
    palavras.forEach((s, i) => s.classList.toggle('lida', i < lido * palavras.length));
}
addEventListener('scroll', () => {
    if (agendado) return;
    agendado = true;
    requestAnimationFrame(acendeFrase);
}, { passive: true });
acendeFrase();
