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

// O botão flutuante some quando já existe um botão de WhatsApp grande na tela
const flutuante = document.querySelector('.btn-whatsapp');
const visiveis = new Set();
const observador = new IntersectionObserver((itens) => {
    itens.forEach((i) => (i.isIntersecting ? visiveis.add(i.target) : visiveis.delete(i.target)));
    flutuante.classList.toggle('escondido', visiveis.size > 0);
});
document.querySelectorAll('.botao').forEach((b) => observador.observe(b));
