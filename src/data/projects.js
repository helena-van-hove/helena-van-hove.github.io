const colors = ['var(--cream)', 'var(--pink)'];

export const projects = Object.values(import.meta.glob('../pages/projects/*.md', { eager: true }))
    .filter(({ frontmatter }) => frontmatter.label)
    .sort((a, b) => a.url.localeCompare(b.url, 'en', { numeric: true }))
    .map(({ url, frontmatter }, i) => ({
        slug: frontmatter.image.url.split('/').pop().replace(/\.\w+$/, ''),
        url,
        href: `${encodeURI(url)}/`,
        title: frontmatter.title,
        labels: [frontmatter.label].flat(),
        label: [frontmatter.label].flat().join(', '),
        image: frontmatter.image.url,
        alt: frontmatter.image.alt,
        text: frontmatter.description,
        color: colors[i % colors.length],
    }));
