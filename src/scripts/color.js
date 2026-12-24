// Touch screens have no hover, so there the photo in the middle of the screen
// gets its colour. Used with `.photo` in global.css.
if (window.matchMedia('(hover: none)').matches) {
    const observer = new IntersectionObserver(
        (entries) => entries.forEach(({ target, isIntersecting }) => {
            target.classList.toggle('in-color', isIntersecting);
        }),
        { rootMargin: '-49% 0px' },
    );
    document.querySelectorAll('.photo').forEach((photo) => observer.observe(photo));
}
