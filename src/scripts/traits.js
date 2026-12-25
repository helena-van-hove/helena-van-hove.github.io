const picture = document.querySelector('.about .picture');
const photo = picture.querySelector('.content img');
const hint = document.getElementById('traits-hint');
const buttons = [...document.querySelectorAll('.trait')];
const startText = hint.textContent;
const lessMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const stickers = new Map();

const center = (element) => {
    const { left, top, width, height } = element.getBoundingClientRect();
    return { x: left + width / 2, y: top + height / 2 };
};

const flight = (button, sticker) => {
    const from = center(button);
    const to = center(sticker);
    const angle = -parseFloat(getComputedStyle(picture).rotate) * (Math.PI / 180) || 0;
    const x = from.x - to.x;
    const y = from.y - to.y;
    return {
        translate: `calc(-50% + ${x * Math.cos(angle) - y * Math.sin(angle)}px) calc(-50% + ${x * Math.sin(angle) + y * Math.cos(angle)}px)`,
        rotate: '0deg',
    };
};

const update = () => {
    const share = stickers.size / buttons.length;
    photo.style.setProperty('--gray', 1 - share);
    const text = share === 1 ? hint.dataset.done : startText;
    if (hint.textContent !== text) hint.textContent = text;
};

const stick = (button) => {
    const sticker = document.createElement('span');
    sticker.className = 'sticker';
    sticker.setAttribute('aria-hidden', 'true');
    sticker.style.cssText = button.style.cssText;
    sticker.textContent = button.textContent.trim();
    sticker.addEventListener('click', () => toggle(button));
    picture.append(sticker);
    stickers.set(button, sticker);
    if (lessMotion.matches) return;
    sticker.animate([flight(button, sticker), { scale: 1.25, offset: 0.7 }, {}], {
        duration: 600,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    });
};

const peel = (button) => {
    const sticker = stickers.get(button);
    stickers.delete(button);
    if (lessMotion.matches) {
        sticker.remove();
        return;
    }
    sticker.style.pointerEvents = 'none';
    sticker.animate([{}, flight(button, sticker)], {
        duration: 350,
        easing: 'ease-in',
        fill: 'forwards',
    }).finished.then(() => sticker.remove());
};

const toggle = (button) => {
    const stuck = stickers.has(button);
    if (stuck) peel(button);
    else stick(button);
    button.setAttribute('aria-pressed', String(!stuck));
    update();
};

buttons.forEach((button) => button.addEventListener('click', () => toggle(button)));
