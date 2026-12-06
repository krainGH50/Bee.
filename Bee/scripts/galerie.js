const fotos = Array.from(document.querySelectorAll('#galeria img'));
const lightbox = document.getElementById('lightbox');
const imgGrande = lightbox.querySelector('img');
let atual = 0;

function mostrar(i) {
    atual = (i + fotos.length) % fotos.length;
    imgGrande.src = fotos[atual].src;
    imgGrande.alt = fotos[atual].alt;
}
function abrir(i) {
    mostrar(i);
    lightbox.classList.add('aberto');
    lightbox.setAttribute('aria-hidden', 'false');
}
function fechar() {
    lightbox.classList.remove('aberto');
    lightbox.setAttribute('aria-hidden', 'true');
}

fotos.forEach((img, i) => img.parentElement.addEventListener('click', () => abrir(i)));
lightbox.querySelector('.fechar').addEventListener('click', fechar);
lightbox.querySelector('.anterior').addEventListener('click', () => mostrar(atual - 1));
lightbox.querySelector('.seguinte').addEventListener('click', () => mostrar(atual + 1));
lightbox.addEventListener('click', e => { if (e.target === lightbox) fechar(); });
document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('aberto')) return;
    if (e.key === 'Escape') fechar();
    if (e.key === 'ArrowLeft') mostrar(atual - 1);
    if (e.key === 'ArrowRight') mostrar(atual + 1);
});
