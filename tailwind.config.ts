import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        // Original shadcn colors
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
        // Space theme colors
        space: {
          dark: "#0e0839",
          medium: "#1a075a",
          purple: "#17082f",
          "card-active": "#e9e1ff",
          "card-inactive": "#d1d5db",
          "brand-purple": "#8066c8",
          "brand-light": "#c7b7fb",
          "brand-blue": "#94b0d6",
          subtitle: "#7c6db3",
        },
      },
      fontFamily: {
        cairo: ["Cairo", "sans-serif"],
        creepster: ["Creepster", "cursive"],
        cyber: ["Orbitron", "monospace"],
        robocode: ["Roboto", "sans-serif"],
        poppins: ["Poppins", "sans-serif"],
        tajawal: ["Tajawal", "sans-serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
        "brand-en-glow-move": {
          "0%": {
            backgroundPosition: "0% 50%",
            filter:
              "brightness(120%) drop-shadow(0 3px 14px rgba(199, 183, 223, 0.067))",
            textShadow: "0 0 16px rgba(199, 183, 251, 0.2)",
          },
          "50%": {
            backgroundPosition: "100% 50%",
            filter:
              "brightness(124%) drop-shadow(0 3px 14px rgba(199, 183, 223, 0.067))",
            textShadow: "0 0 26px rgba(199, 183, 251, 0.533)",
          },
          "100%": {
            backgroundPosition: "0% 50%",
            filter:
              "brightness(118%) drop-shadow(0 3px 14px rgba(199, 183, 223, 0.067))",
            textShadow: "0 0 16px rgba(199, 183, 251, 0.2)",
          },
        },
        twinkle: {
          "0%, 100%": { opacity: "0.3", transform: "scale(0.8)" },
          "50%": { opacity: "1", transform: "scale(1.2)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px) translateX(0px)" },
          "33%": { transform: "translateY(-10px) translateX(5px)" },
          "66%": { transform: "translateY(5px) translateX(-5px)" },
        },
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "brand-en-glow-move": "brand-en-glow-move 2.4s linear infinite",
        twinkle: "twinkle 2s ease-in-out infinite",
        "twinkle-slow": "twinkle 3s ease-in-out infinite",
        "twinkle-fast": "twinkle 1s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 8s ease-in-out infinite",
        shimmer: "shimmer 2s infinite",
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
