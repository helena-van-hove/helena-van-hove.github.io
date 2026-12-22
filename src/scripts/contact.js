// Contact postcard: copy the address, and leave ink marks on the table.
const contact = document.querySelector('.contact');
const copyButton = contact.querySelector('.copy');
const status = contact.querySelector('.status');
const template = contact.querySelector('template');
const MAX_MARKS = 12;

copyButton.addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText(copyButton.dataset.email);
        status.textContent = 'Copied. Your move!';
    } catch {
        status.textContent = 'Copying failed, please select it by hand.';
    }
    setTimeout(() => (status.textContent = 'Click to copy'), 2500);
});

contact.addEventListener('click', (event) => {
    if (event.target !== contact) return;
    const box = contact.getBoundingClientRect();
    const mark = document.createElement('div');
    mark.className = 'ink';
    mark.style.left = `${event.clientX - box.left}px`;
    mark.style.top = `${event.clientY - box.top}px`;
    mark.style.rotate = `${Math.random() * 60 - 30}deg`;
    mark.append(template.content.cloneNode(true));
    contact.append(mark);

    const marks = contact.querySelectorAll('.ink');
    if (marks.length > MAX_MARKS) marks[0].remove();
});
