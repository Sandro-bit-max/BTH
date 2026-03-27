// script.js
// Generar hojas de fondo
function createLeaf() {
    const leaf = document.createElement('div');
    leaf.className = 'leaf';
    leaf.style.left = Math.random() * 100 + 'vw';
    leaf.style.top = '-40px';
    const duration = Math.random() * 5 + 5;
    leaf.style.animationDuration = duration + 's';

    document.body.appendChild(leaf);
    setTimeout(() => leaf.remove(), duration * 1000);
}

setInterval(createLeaf, 600);

// Interacción extra con el panda
const panda = document.getElementById('panda');
panda.addEventListener('click', () => {
    panda.innerHTML = "🤩";
    setTimeout(() => panda.innerHTML = "🐼", 1000);
});
