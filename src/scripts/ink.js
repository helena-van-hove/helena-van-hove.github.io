import { arrived } from './loader.js';

const selector = '.button, .ink, header .links a';

const percent = (value) => `${Math.min(100, Math.max(0, value * 100))}%`;

const setOrigin = (event) => {
    const target = event.target.closest?.(selector);
    if (!target || target.contains(event.relatedTarget)) return;
    const { left, top, width, height } = target.getBoundingClientRect();
    target.style.setProperty('--ink-x', percent((event.clientX - left) / width));
    target.style.setProperty('--ink-y', percent((event.clientY - top) / height));
};

document.addEventListener('pointerover', setOrigin);
document.addEventListener('pointerout', setOrigin);

const press = (event) => {
    if (event.pointerType === 'mouse') return;
    const target = event.target.closest?.(selector);
    if (!target) return;
    target.classList.add('pressed');
    const release = (time) => setTimeout(() => target.classList.remove('pressed'), time);
    const stop = new AbortController();
    const end = (time) => () => {
        stop.abort();
        release(time);
    };
    document.addEventListener('pointerup', end(500), { signal: stop.signal });
    document.addEventListener('pointercancel', end(0), { signal: stop.signal });
};

document.addEventListener('pointerdown', press);

arrived.then(() => {
    const observer = new IntersectionObserver(
        (entries) => {
            entries
                .filter(({ isIntersecting }) => isIntersecting)
                .forEach(({ target }, i) => {
                    observer.unobserve(target);
                    target.style.setProperty('--wait', `${0.5 + i * 0.12}s`);
                    target.classList.add('show-off');
                });
        },
        { threshold: 1 },
    );
    document.querySelectorAll('.button, .ink:not([aria-pressed="true"])').forEach((button) => observer.observe(button));
    document.addEventListener('animationend', ({ animationName, target }) => {
        if (animationName === 'show-off') target.classList.remove('show-off');
    });
});
