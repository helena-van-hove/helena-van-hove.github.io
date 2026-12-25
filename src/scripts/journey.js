const journey = document.querySelector('.journey');
const plane = journey.querySelector('.plane');
const items = [...journey.querySelectorAll('li')];
const stops = items.map((item) => item.querySelector('.stop'));
let current = 0;

const land = () => {
    const top = stops[current].getBoundingClientRect().top - journey.getBoundingClientRect().top;
    plane.style.setProperty('--y', `${top}px`);
};

const visit = (index) => {
    plane.classList.toggle('back', index < current);
    current = index;
    items.forEach((item, i) => {
        item.classList.toggle('open', i === index);
        stops[i].setAttribute('aria-expanded', String(i === index));
    });
    land();
    stops[index].scrollIntoView({ block: 'nearest' });
};

stops.forEach((stop, i) => {
    stop.addEventListener('click', () => visit(i));
    items[i].querySelector('.onward').addEventListener('click', () => {
        const next = (i + 1) % items.length;
        visit(next);
        stops[next].focus({ preventScroll: true });
    });
});

new ResizeObserver(land).observe(journey);
