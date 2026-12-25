// Short silent loops play by themselves while they are in view. Visitors who
// prefer less motion start them with the play button.
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!calm) {
    const watcher = new IntersectionObserver(
        (entries) => {
            for (const { target, isIntersecting } of entries) {
                if (isIntersecting) target.play().catch(() => {});
                else target.pause();
            }
        },
        { threshold: 0.4 },
    );
    document.querySelectorAll("video[loop]").forEach((video) => watcher.observe(video));
}
