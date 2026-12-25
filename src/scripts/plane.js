const trail = document.querySelector('.hero .trail');
const route = trail.querySelector('.route');
const plane = trail.querySelector('.plane');
const [flown, line] = route.querySelectorAll('path');
const shape = line.getAttribute('d');
const lessMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const FLIGHT_HEIGHT = 0.55;
const DELAY = 380;
let length = 0;
let height = 0;
let share = null;
let lastTime = 0;
let frame = 0;

const measure = () => {
    const { offsetWidth, offsetHeight } = trail;
    if (!plane.getClientRects().length) {
        length = 0;
        return;
    }
    const scale = [offsetWidth / 100, offsetHeight / 100];
    let i = 0;
    const d = shape.replace(/[\d.]+/g, (number) => number * scale[i++ % 2]);
    route.setAttribute('viewBox', `0 0 ${offsetWidth} ${offsetHeight}`);
    flown.setAttribute('d', d);
    line.setAttribute('d', d);
    length = line.getTotalLength();
    height = offsetHeight;
    flown.style.strokeDasharray = `${length} ${length}`;
};

const goal = () => {
    if (lessMotion.matches) return 1;
    const y = window.innerHeight * FLIGHT_HEIGHT - trail.getBoundingClientRect().top;
    if (y <= 0) return 0;
    if (y >= height) return 1;
    let low = 0;
    let high = length;
    while (high - low > 0.5) {
        const middle = (low + high) / 2;
        if (line.getPointAtLength(middle).y < y) low = middle;
        else high = middle;
    }
    return low / length;
};

const draw = () => {
    const at = share * length;
    const { x, y } = line.getPointAtLength(at);
    const before = line.getPointAtLength(Math.max(0, at - 6));
    const after = line.getPointAtLength(Math.min(length, at + 6));
    const angle = Math.atan2(after.y - before.y, after.x - before.x) * (180 / Math.PI) - 90;
    plane.style.left = `${x}px`;
    plane.style.top = `${y}px`;
    plane.style.rotate = `${angle}deg`;
    flown.style.strokeDashoffset = length - at;
};

const fly = (time) => {
    const target = goal();
    const elapsed = Math.min(64, time - lastTime);
    lastTime = time;
    share += (target - share) * (1 - Math.exp(-elapsed / DELAY));
    if (Math.abs(target - share) * length < 0.5) share = target;
    draw();
    frame = share === target ? 0 : requestAnimationFrame(fly);
};

const start = () => {
    if (!length || frame) return;
    lastTime = performance.now();
    frame = requestAnimationFrame(fly);
};

new ResizeObserver(() => {
    measure();
    if (!length) return;
    share ??= goal();
    draw();
    start();
}).observe(trail);

window.addEventListener('scroll', start, { passive: true });
