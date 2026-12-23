// Hero stamps: the background follows the active project, and the stamps
// can be dragged around with a mouse. Phones use the native swipe strip.
const hero = document.querySelector('.hero');
const stamps = [...hero.querySelectorAll('.stamps > li')];
const isPhone = window.matchMedia('(max-width: 47.99rem)');
const DRAG_THRESHOLD = 6;
let topLayer = 1;

const paint = (stamp) => {
    if (stamp) hero.style.setProperty('--hero-color', stamp.dataset.color);
    else hero.style.removeProperty('--hero-color');
};

const makeDraggable = (stamp) => {
    let start = null;
    let moved = false;
    let position = { x: 0, y: 0 };

    stamp.addEventListener('pointerdown', (event) => {
        if (event.pointerType !== 'mouse' || event.button !== 0 || isPhone.matches) return;
        start = { x: event.clientX - position.x, y: event.clientY - position.y };
        moved = false;
        stamp.style.zIndex = ++topLayer;
    });

    window.addEventListener('pointermove', (event) => {
        if (!start) return;
        const next = { x: event.clientX - start.x, y: event.clientY - start.y };
        if (!moved && Math.hypot(next.x - position.x, next.y - position.y) < DRAG_THRESHOLD) return;

        moved = true;
        stamp.classList.add('dragging');
        const swing = Math.max(-14, Math.min(14, event.movementX * 0.9));
        stamp.style.setProperty('--x', `${next.x}px`);
        stamp.style.setProperty('--y', `${next.y}px`);
        stamp.style.setProperty('--swing', `${swing}deg`);
        position = next;
    });

    const drop = () => {
        start = null;
        stamp.classList.remove('dragging');
        stamp.style.removeProperty('--swing');
    };
    window.addEventListener('pointerup', drop);
    window.addEventListener('pointercancel', drop);

    // A drag should not open the project.
    stamp.addEventListener('click', (event) => {
        if (moved) event.preventDefault();
        moved = false;
    });
};

stamps.forEach((stamp) => {
    makeDraggable(stamp);
    stamp.addEventListener('mouseenter', () => !isPhone.matches && paint(stamp));
    stamp.addEventListener('mouseleave', () => !isPhone.matches && paint(null));
    stamp.addEventListener('focusin', () => paint(stamp));
    stamp.addEventListener('focusout', () => paint(null));
});

// On phones the stamp in the middle of the strip sets the colour.
const strip = hero.querySelector('.stamps');
strip.addEventListener('scroll', () => {
    if (!isPhone.matches) return;
    const middle = window.innerWidth / 2;
    const distance = (stamp) => {
        const box = stamp.getBoundingClientRect();
        return Math.abs(box.left + box.width / 2 - middle);
    };
    const active = stamps.reduce((a, b) => (distance(b) < distance(a) ? b : a));
    paint(strip.scrollLeft < 20 ? null : active);
}, { passive: true });
