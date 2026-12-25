// Projects page: show only the projects with the chosen label.
const buttons = [...document.querySelectorAll('.filters button')];
const cards = [...document.querySelectorAll('.cards > li')];

buttons.forEach((button) => {
    button.addEventListener('click', () => {
        const { filter } = button.dataset;
        buttons.forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
        cards.forEach((card) => {
            card.hidden = filter !== 'All' && !JSON.parse(card.dataset.labels).includes(filter);
        });
    });
});
