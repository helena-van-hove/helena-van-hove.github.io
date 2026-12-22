// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
    fonts: [
        {
            provider: fontProviders.fontsource(),
            name: 'Dela Gothic One',
            cssVariable: '--font-display',
            weights: [400],
            styles: ['normal'],
            subsets: ['latin'],
        },
        {
            provider: fontProviders.fontsource(),
            name: 'Poppins',
            cssVariable: '--font-body',
            weights: [400, 600],
            styles: ['normal'],
            subsets: ['latin'],
        },
        {
            provider: fontProviders.fontsource(),
            name: 'Square Peg',
            cssVariable: '--font-signature',
            weights: [400],
            styles: ['normal'],
            subsets: ['latin'],
            fallbacks: ['cursive'],
        },
    ],
});
