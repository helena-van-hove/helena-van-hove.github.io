if (window.matchMedia('(hover: none)').matches) {
    const observer = new IntersectionObserver(
        (entries) => entries.forEach(({ target, isIntersecting }) => {
            target.classList.toggle('in-color', isIntersecting);
        }),
        { rootMargin: '-49% 0px' },
    );
    document.querySelectorAll('.photo').forEach((photo) => observer.observe(photo));
}
