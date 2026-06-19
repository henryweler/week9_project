"use client";

export default function ThemeToggle() {
  const toggleTheme = () => {
    const body = document.body;

    body.classList.toggle("dark-mode");

    const currentTheme =
      body.classList.contains("dark-mode")
        ? "dark"
        : "light";

    localStorage.setItem("theme", currentTheme);
  };

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle Theme"
    >
      Toggle Theme
    </button>
  );
}
