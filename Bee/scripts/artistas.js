const modal = document.getElementById('artista-modal');
const track = modal.querySelector('.slides-track');
const pontos = modal.querySelector('.artista-pontos');
const btnFechar = modal.querySelector('.artista-fechar');
const btnAnterior = modal.querySelector('.anterior');
const btnSeguinte = modal.querySelector('.seguinte');

let slides = [];
let atual = 0;
let cartaoAberto = null; // para devolver o foco ao fechar

function mostrar(i) {
    atual = Math.max(0, Math.min(i, slides.length - 1));
    track.style.transform = `translateX(-${atual * 100}%)`;

    slides.forEach((slide, n) => {
        const ativo = n === atual;
        slide.inert = !ativo;
        slide.setAttribute('aria-hidden', String(!ativo));
        if (ativo) slide.scrollTop = 0;
    });
    pontos.querySelectorAll('.ponto').forEach((p, n) => {
        p.classList.toggle('ativo', n === atual);
        p.setAttribute('aria-current', n === atual ? 'true' : 'false');
    });

    btnAnterior.disabled = atual === 0;
    btnSeguinte.disabled = atual === slides.length - 1;
    // com uma só carta as setas e os pontos não fazem sentido
    const varios = slides.length > 1;
    btnAnterior.hidden = btnSeguinte.hidden = pontos.hidden = !varios;
}

function abrir(cartao) {
    const modelo = document.getElementById('artista-' + cartao.dataset.artista);
    if (!modelo) return;

    track.replaceChildren(modelo.content.cloneNode(true));
    slides = Array.from(track.querySelectorAll('.slide'));
    if (!slides.length) return;

    pontos.replaceChildren();
    slides.forEach((slide, n) => {
        const p = document.createElement('button');
        p.type = 'button';
        p.className = 'ponto';
        p.setAttribute('aria-label', 'Carta ' + (n + 1));
        p.addEventListener('click', () => mostrar(n));
        pontos.appendChild(p);
    });

    modal.setAttribute('aria-label', slides[0].dataset.titulo || cartao.dataset.artista);
    cartaoAberto = cartao;
    modal.classList.add('aberto');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-aberto');

    // abre sempre na primeira carta, sem animação
    track.style.transition = 'none';
    mostrar(0);
    track.offsetHeight; // força o browser a aplicar antes de repor a animação
    track.style.transition = '';
    btnFechar.focus();
}

function fechar() {
    modal.classList.remove('aberto');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-aberto');
    track.replaceChildren();
    if (cartaoAberto) cartaoAberto.focus();
}

// Cartões da página
document.querySelectorAll('.artista-card').forEach(cartao => {
    cartao.addEventListener('click', () => abrir(cartao));
    cartao.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            abrir(cartao);
        }
    });
});

// Botões do menu
btnFechar.addEventListener('click', fechar);
btnAnterior.addEventListener('click', () => mostrar(atual - 1));
btnSeguinte.addEventListener('click', () => mostrar(atual + 1));
modal.addEventListener('click', e => { if (e.target === modal) fechar(); });

// Teclado
document.addEventListener('keydown', e => {
    if (!modal.classList.contains('aberto')) return;
    if (e.key === 'Escape') fechar();
    if (e.key === 'ArrowLeft') mostrar(atual - 1);
    if (e.key === 'ArrowRight') mostrar(atual + 1);
});

// Deslizar com o dedo no telemóvel
let inicioX = null;
track.addEventListener('touchstart', e => { inicioX = e.touches[0].clientX; }, { passive: true });
track.addEventListener('touchend', e => {
    if (inicioX === null) return;
    const dx = e.changedTouches[0].clientX - inicioX;
    inicioX = null;
    if (Math.abs(dx) > 50) mostrar(atual + (dx < 0 ? 1 : -1));
});
