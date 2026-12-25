const picture = document.querySelector('.split .pinned');
const lens = picture.querySelector('.lens');
const STEP = 0.08;
const REST = { x: 0.34, y: 0.36 };
const keys = {
    ArrowLeft: [-STEP, 0],
    ArrowRight: [STEP, 0],
    ArrowUp: [0, -STEP],
    ArrowDown: [0, STEP],
};
let spot = REST;

const clamp = (value) => Math.min(1, Math.max(0, value));

const move = (x, y) => {
    spot = { x: clamp(x), y: clamp(y) };
    picture.classList.remove('search');
    lens.style.setProperty('--lens-x', spot.x);
    lens.style.setProperty('--lens-y', spot.y);
};

const follow = ({ clientX, clientY }) => {
    const { left, top, width, height } = picture.getBoundingClientRect();
    const angle = -parseFloat(getComputedStyle(picture).rotate) * (Math.PI / 180) || 0;
    const x = clientX - left - width / 2;
    const y = clientY - top - height / 2;
    move(
        0.5 + (x * Math.cos(angle) - y * Math.sin(angle)) / picture.offsetWidth,
        0.5 + (x * Math.sin(angle) + y * Math.cos(angle)) / picture.offsetHeight,
    );
};

picture.addEventListener('pointerdown', (event) => {
    if (event.target === lens) lens.setPointerCapture(event.pointerId);
    follow(event);
});

picture.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'mouse' || lens.hasPointerCapture(event.pointerId)) follow(event);
});

picture.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'mouse') move(REST.x, REST.y);
});

lens.addEventListener('keydown', (event) => {
    const step = keys[event.key];
    if (!step) return;
    event.preventDefault();
    move(spot.x + step[0], spot.y + step[1]);
});

new IntersectionObserver(
    ([entry], observer) => {
        if (!entry.isIntersecting) return;
        picture.classList.add('search');
        observer.disconnect();
    },
    { threshold: 0.8 },
).observe(picture);
