// The shield over a presentation catches every click. Passing the focus on to
// the slides keeps the arrow keys working after someone clicks on them.
document.querySelectorAll(".shield").forEach((shield) => {
    shield.addEventListener("click", () => shield.previousElementSibling.focus());
});
