function createStars() {
    const container = document.getElementById('particles');
    if (!container) return;
    
    for(let i = 0; i < 150; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        const size = Math.random() * 2 + 1;
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        star.style.left = Math.random() * 100 + 'vw';
        star.style.top = Math.random() * 100 + 'vh';
        star.style.setProperty('--speed', (Math.random() * 3 + 2) + 's');
        star.style.opacity = Math.random();
        container.appendChild(star);
    }
}

document.addEventListener('DOMContentLoaded', createStars);
