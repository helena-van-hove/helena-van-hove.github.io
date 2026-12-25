document.querySelectorAll(".shield").forEach((shield) => {
    shield.addEventListener("click", () => shield.previousElementSibling.focus());
});
