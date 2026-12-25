const popup = document.querySelector("dialog");

popup.showModal();

popup.addEventListener("click", (event) => {
    if (event.target === popup) popup.close();
});
