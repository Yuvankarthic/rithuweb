/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#006c75",
                "primary-dark": "#005560",
                "primary-light": "#e6f3f4",
                "bg-light": "#f5f8f8",
                "bg-dark": "#0f2223",
            },
            fontFamily: {
                display: ["Inter", "sans-serif"],
            },
            borderRadius: {
                DEFAULT: "0.75rem",
                xl: "1rem",
                "2xl": "1.5rem",
                "3xl": "2rem",
            },
            boxShadow: {
                card: "0 10px 25px -5px rgba(0,108,117,0.08), 0 4px 10px -6px rgba(0,108,117,0.06)",
                "card-hover": "0 20px 40px -10px rgba(0,108,117,0.15)",
                primary: "0 10px 30px -5px rgba(0,108,117,0.4)",
            },
        },
    },
    plugins: [],
}
