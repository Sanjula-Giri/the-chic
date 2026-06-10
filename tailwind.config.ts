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
        chic: {
          cream:    "#FDFBF7",
          blush:    "#E5C1B9",
          rose:     "#BA8D84",
          sepia:    "#3D312A",
          "sepia-light": "#6B5248",
          "blush-soft":  "#F5EAE7",
          gold:     "#C9A96E",
          "rose-dark":   "#8A5F58",
        },
      },
      fontFamily: {
        serif:  ["var(--font-cormorant)", "Georgia", "serif"],
        sans:   ["var(--font-montserrat)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.25em",
        widest3: "0.35em",
      },
      boxShadow: {
        "blush-sm": "0 4px 20px rgba(229, 193, 185, 0.25)",
        "blush-md": "0 8px 40px rgba(186, 141, 132, 0.35)",
        "blush-lg": "0 16px 60px rgba(186, 141, 132, 0.45)",
      },
      aspectRatio: {
        "3/4":  "3 / 4",
        "4/5":  "4 / 5",
        "5/7":  "5 / 7",
      },
      typography: {
        chic: {
          css: {
            "--tw-prose-body":        "#6B5248",
            "--tw-prose-headings":    "#3D312A",
            "--tw-prose-links":       "#BA8D84",
            "--tw-prose-bold":        "#3D312A",
            "--tw-prose-hr":          "#E5C1B9",
            "--tw-prose-quotes":      "#3D312A",
            "--tw-prose-quote-borders": "#E5C1B9",
            fontSize: "1rem",
            lineHeight: "1.9",
          },
        },
      },
    },
  },
  plugins: [],
};

export default config;
