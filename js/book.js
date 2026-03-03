let currentPage = 1;
const maxPages = 5; // 5 folhas físicas
const book = document.getElementById("book");

function openBook() {
    book.style.transform = "translateX(50%)"; // Centraliza o livro ao abrir
}

function closeBook(isBeginning) {
    if (isBeginning) {
        book.style.transform = "translateX(0%)";
    } else {
        // Garante que o livro não saia da tela na última página
        book.style.transform = "translateX(50%)";
    }
}

function next() {
    if (currentPage < maxPages) {
        const page = document.getElementById(`p${currentPage}`);
        page.classList.add("flipped");

        if (currentPage === 1) openBook();
        currentPage++;

        if (currentPage === maxPages) closeBook(false);
    }
}

function prev() {
    if (currentPage > 1) {
        currentPage--;
        const page = document.getElementById(`p${currentPage}`);
        page.classList.remove("flipped");

        if (currentPage === 1) closeBook(true);
        if (currentPage === maxPages - 1) openBook();
    }
}

// Poeira flutuante ao invés de estrelas
function createDust() {
    const container = document.getElementById('particles');
    if (!container) return;
    for (let i = 0; i < 60; i++) {
        const dust = document.createElement('div');
        dust.className = 'dust';
        const size = Math.random() * 3 + 1;
        dust.style.width = size + 'px';
        dust.style.height = size + 'px';
        dust.style.left = Math.random() * 100 + 'vw';
        dust.style.top = Math.random() * 100 + 'vh';
        dust.style.setProperty('--speed', (Math.random() * 10 + 10) + 's');
        dust.style.opacity = Math.random() * 0.3;
        container.appendChild(dust);
    }
}

// Datas
const startDate = new Date('2024-04-20T00:00:00');
const targetDate = new Date('2026-04-20T00:00:00');

function updateTimers() {
    const now = new Date();
    const diffSince = now - startDate;
    const diffTill = targetDate - now;

    // Elements
    const sD = document.getElementById('s-d');
    const sH = document.getElementById('s-h');
    const sM = document.getElementById('s-m');
    const sS = document.getElementById('s-s');

    const cD = document.getElementById('c-d');
    const cH = document.getElementById('c-h');
    const cM = document.getElementById('c-m');
    const cS = document.getElementById('c-s');

    if (sD) {
        sD.innerText = Math.floor(diffSince / (1000 * 60 * 60 * 24));
        sH.innerText = String(Math.floor((diffSince % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, '0');
        sM.innerText = String(Math.floor((diffSince % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, '0');
        sS.innerText = String(Math.floor((diffSince % (1000 * 60)) / 1000)).padStart(2, '0');
    }

    if (cD && diffTill > 0) {
        cD.innerText = Math.floor(diffTill / (1000 * 60 * 60 * 24));
        cH.innerText = String(Math.floor((diffTill % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))).padStart(2, '0');
        cM.innerText = String(Math.floor((diffTill % (1000 * 60 * 60)) / (1000 * 60))).padStart(2, '0');
        cS.innerText = String(Math.floor((diffTill % (1000 * 60)) / 1000)).padStart(2, '0');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    createDust();
    setInterval(updateTimers, 1000);
    updateTimers();
});
