const MIN_TIME = 1200;
const MAX_TIME = 5000;
const root = document.documentElement;

const wait = (time) => new Promise((resolve) => setTimeout(resolve, time));

const loaded = (image) =>
    image.complete
        ? Promise.resolve()
        : new Promise((resolve) => {
              image.addEventListener('load', resolve, { once: true });
              image.addEventListener('error', resolve, { once: true });
          });

const load = async () => {
    const percent = document.querySelector('.loader .percent');
    const images = [...document.images];
    let done = 0;
    images.forEach((image) => (image.loading = 'eager'));
    const all = images.map((image) =>
        loaded(image).then(() => {
            done += 1;
            percent.textContent = `${Math.round((done / images.length) * 100)}%`;
        }),
    );
    await Promise.all([
        wait(MIN_TIME),
        Promise.race([Promise.all([...all, document.fonts.ready]), wait(MAX_TIME)]),
    ]);
    percent.textContent = '100%';
    root.classList.remove('loading');
    await wait(600);
};

export const arrived = root.classList.contains('loading') ? load() : Promise.resolve();
