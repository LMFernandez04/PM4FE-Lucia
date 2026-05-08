/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'brand-dark-bg': '#0F1117',
        'brand-card': '#1A1D29',
        'brand-primary': '#8B5CF6',
        'brand-secondary': '#38BDF8',
        'brand-cta': '#A78BFA',
        'brand-text-light': '#F3F4F6',
        'brand-text-muted': '#9CA3AF',
      },
    },
  },
};
