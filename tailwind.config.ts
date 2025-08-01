import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'aubergine-500': '#5E2750',
        'white': '#FFFFFF',
        'warm-grey-100': '#F7F7F7',
        'mid-grey-400': '#C3C3C3',
        'ink-900': '#0D0D0D',
        'orange-500': '#E95420',
        'blue-500': '#0073B3',
        'ink-800': '#1E1E1E',
        'ink-600': '#4D4D4D',
      },
      fontFamily: {
        sans: ['Ubuntu', 'sans-serif'],
        mono: ['Ubuntu Mono', 'monospace'],
      },
      fontSize: {
        'display-l': ['36px', '44px'],
        'title-m': ['22px', '28px'],
        'heading-s': ['15px', '22px'],
        'body': ['11pt', '16pt'],
        'caption': ['9pt', '12pt'],
      },
      fontWeight: {
        light: '300',
        regular: '400',
        medium: '500',
      },
      letterSpacing: {
        'display-l': '-0.005em',
        'title-m': '0em',
        'heading-s': '0em',
        'body': '0.005em',
        'caption': '0.01em',
      },
      boxShadow: {
        'ubuntu-rest': '0px 2px 4px rgba(0, 0, 0, 0.08)',
        'ubuntu-active': '0px 4px 12px rgba(0, 0, 0, 0.18)',
        'ubuntu-modal': '0px 8px 24px rgba(0, 0, 0, 0.28)',
      }
    },
  },
  plugins: [],
};
export default config;