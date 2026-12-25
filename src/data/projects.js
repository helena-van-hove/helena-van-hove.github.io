// All projects, for the home page, the projects page and the project posts.
// Every post in src/pages/projects with a `label` is a project. To change one,
// edit its post. Pictures live in public/images.
const colors = ['var(--cream)', 'var(--pink)'];

export const projects = Object.values(import.meta.glob('../pages/projects/*.md', { eager: true }))
    .filter(({ frontmatter }) => frontmatter.label)
    .sort((a, b) => a.url.localeCompare(b.url, 'en', { numeric: true }))
    .map(({ url, frontmatter }, i) => ({
        // The picture's file name is the project's id on the page.
        slug: frontmatter.image.url.split('/').pop().replace(/\.\w+$/, ''),
        url,
        href: `${encodeURI(url)}/`,
        title: frontmatter.title,
        // One label, or several: label: ["Code", "UX/UI"]
        labels: [frontmatter.label].flat(),
        label: [frontmatter.label].flat().join(', '),
        image: frontmatter.image.url,
        alt: frontmatter.image.alt,
        text: frontmatter.description,
        color: colors[i % colors.length],
    }));
