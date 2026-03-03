const startDate = new Date('2024-04-20T00:00:00');
const targetDate = new Date('2026-04-20T00:00:00');

function updateTimers() {
    const now = new Date();

    // SINCE TIMER
    const diffSince = now - startDate;
    const sinceElems = {
        days: document.getElementById('s-days'),
        hours: document.getElementById('s-hours'),
        mins: document.getElementById('s-mins'),
        secs: document.getElementById('s-secs')
    };

    if (sinceElems.days) {
        const sDays = Math.floor(diffSince / (1000 * 60 * 60 * 24));
        const sHours = Math.floor((diffSince % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const sMins = Math.floor((diffSince % (1000 * 60 * 60)) / (1000 * 60));
        const sSecs = Math.floor((diffSince % (1000 * 60)) / 1000);

        sinceElems.days.innerText = sDays;
        sinceElems.hours.innerText = String(sHours).padStart(2, '0');
        sinceElems.mins.innerText = String(sMins).padStart(2, '0');
        sinceElems.secs.innerText = String(sSecs).padStart(2, '0');
    }

    // COUNTDOWN TIMER
    const countdownElems = {
        days: document.getElementById('c-days'),
        hours: document.getElementById('c-hours'),
        mins: document.getElementById('c-mins'),
        secs: document.getElementById('c-secs'),
        box: document.getElementById('countdown-box')
    };

    if (countdownElems.days) {
        const diffTill = targetDate - now;
        if (diffTill > 0) {
            const cDays = Math.floor(diffTill / (1000 * 60 * 60 * 24));
            const cHours = Math.floor((diffTill % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const cMins = Math.floor((diffTill % (1000 * 60 * 60)) / (1000 * 60));
            const cSecs = Math.floor((diffTill % (1000 * 60)) / 1000);

            countdownElems.days.innerText = cDays;
            countdownElems.hours.innerText = String(cHours).padStart(2, '0');
            countdownElems.mins.innerText = String(cMins).padStart(2, '0');
            countdownElems.secs.innerText = String(cSecs).padStart(2, '0');
        } else {
            if (countdownElems.box) {
                countdownElems.box.innerHTML = "<h1 style='font-size: 2.5rem; text-align: center; color: var(--magenta-glow);'>Feliz 2 Anos! ❤️</h1>";
            }
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    setInterval(updateTimers, 1000);
    updateTimers();
});
