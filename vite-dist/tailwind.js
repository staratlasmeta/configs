import autoprefixer from 'autoprefixer';
import tailwindcss from 'tailwindcss';
/**
 * Config for enabling Tailwind CSS.
 */
export const tailwindConfig = () => ({
    css: {
        postcss: {
            plugins: [tailwindcss, autoprefixer],
        },
    },
});
//# sourceMappingURL=tailwind.js.map