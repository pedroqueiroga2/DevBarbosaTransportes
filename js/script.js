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

// ---------- Animações ----------
const semMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;
const limita = (v) => Math.min(1, Math.max(0, v));

// Strada, bombonas e mascote entram quando a seção aparece.
// Observa o bloco pai, porque a imagem começa fora da tela.
const entradas = new IntersectionObserver((itens) => {
    itens.forEach((i) => {
        if (!i.isIntersecting) return;
        i.target.querySelectorAll('.entra-direita, .cai, .sobe').forEach((el) => el.classList.add('visto'));
        entradas.unobserve(i.target);
    });
}, { threshold: 0.3 });
document.querySelectorAll('.servico-strada, .servico-bombonas, .contato').forEach((el) => entradas.observe(el));

const viagem = document.querySelector('.viagem');
const palco = viagem.querySelector('.palco');
const palavras = [...viagem.querySelectorAll('.palavra')];
const placas = [...viagem.querySelectorAll('.placa')];
const cargas = [...viagem.querySelectorAll('.carga')];
const rodas = [...viagem.querySelectorAll('.roda')];
const corda = viagem.querySelector('.corda');
const carroceria = viagem.querySelector('.carroceria');
const pista = viagem.querySelector('.asfalto');
const longe = viagem.querySelector('.morros-longe');
const perto = viagem.querySelector('.morros-perto');
const caminhaoHero = document.querySelector('.hero-caminhao');
const PASSOS = palavras.length;

// Tudo sai de um número só (0 a 1), então voltar a página desfaz a viagem
function desenha(p) {
    const passo = p * PASSOS;
    const atual = Math.min(PASSOS - 1, Math.floor(passo));
    const largura = palco.clientWidth;
    const espaco = Math.max(largura * 1.05, 620);
    const andou = p * PASSOS * espaco;

    palavras.forEach((el, i) => {
        el.classList.toggle('ativa', i === atual);
        el.classList.toggle('passou', i < atual);
    });
    placas.forEach((el, i) => {
        el.style.transform = `translateX(${largura - el.offsetWidth - 20 + (i + 0.5) * espaco - andou}px)`;
    });

    let tranco = 0;
    cargas.forEach((el, i) => {
        const t = limita((passo - i - 0.08) / 0.34);
        el.setAttribute('transform', `translate(0 ${-620 * (1 - t * t)})`);
        el.style.visibility = t > 0 ? 'visible' : 'hidden';
        const depois = (passo - i - 0.42) / 0.25;
        if (depois > 0 && depois < 1) tranco = Math.sin(depois * Math.PI * 2) * 9 * (1 - depois);
    });
    corda.style.strokeDashoffset = 1 - limita((passo - 4.05) / 0.45);
    corda.style.visibility = passo > 4.05 ? 'visible' : 'hidden';

    carroceria.setAttribute('transform', `translate(0 ${tranco + Math.sin(andou / 38) * 1.4})`);
    rodas.forEach((el) => el.setAttribute('transform', `rotate(${andou * 0.9})`));
    pista.style.setProperty('--anda', `${-(andou % 240)}px`);
    longe.style.transform = `translateX(${-((andou * 0.12) % (longe.clientWidth / 2))}px)`;
    perto.style.transform = `translateX(${-((andou * 0.35) % (perto.clientWidth / 2))}px)`;
}

if (semMovimento) {
    desenha(0.999);
} else {
    const alvo = () => limita(-viagem.getBoundingClientRect().top / (viagem.offsetHeight - palco.offsetHeight));
    let p = alvo();
    let rodando = false;

    // Persegue a rolagem com um pouco de inércia, como um caminhão pesado
    function quadro() {
        const dif = alvo() - p;
        p += Math.abs(dif) < 0.0004 ? dif : dif * 0.14;
        desenha(p);
        const y = scrollY;
        if (y < innerHeight) caminhaoHero.style.transform = `translateX(${y * 1.1}px)`;
        rodando = dif !== 0;
        if (rodando) requestAnimationFrame(quadro);
    }
    function acorda() {
        if (rodando) return;
        rodando = true;
        requestAnimationFrame(quadro);
    }
    addEventListener('scroll', acorda, { passive: true });
    addEventListener('resize', acorda);
    desenha(p);
}
