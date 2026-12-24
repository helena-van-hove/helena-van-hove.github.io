// Opens the pop-up as soon as the page is visited. The browser itself handles
// Escape, the close button and keeping the focus inside the pop-up.
const popup = document.querySelector("dialog");

popup.showModal();

// A click next to the paper closes it too
popup.addEventListener("click", (event) => {
    if (event.target === popup) popup.close();
});
