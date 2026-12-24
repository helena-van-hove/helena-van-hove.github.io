// About page: show the panel of the chosen tab. Arrow keys move between the tabs.
const folder = document.querySelector('.folder');
const tabs = [...folder.querySelectorAll('[role="tab"]')];

function select(tab) {
    tabs.forEach((other) => {
        const active = other === tab;
        other.setAttribute('aria-selected', String(active));
        other.tabIndex = active ? 0 : -1;
        document.getElementById(other.getAttribute('aria-controls')).hidden = !active;
    });
    // The folder takes the colour of its tab
    folder.style.setProperty('--folder', tab.style.getPropertyValue('--color'));
}

tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', (event) => {
        const next = {
            ArrowDown: i + 1,
            ArrowRight: i + 1,
            ArrowUp: i - 1,
            ArrowLeft: i - 1,
            Home: 0,
            End: tabs.length - 1,
        }[event.key];
        if (next === undefined) return;
        event.preventDefault();
        const target = tabs[(next + tabs.length) % tabs.length];
        select(target);
        target.focus();
    });
});
