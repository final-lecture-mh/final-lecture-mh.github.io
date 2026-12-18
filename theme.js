(() => {
  const storageKey = "lecture-theme";
  const systemDark = "(prefers-color-scheme: dark)";
  let theme = "system";

  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === "light" || saved === "dark") theme = saved;
  } catch {
    // Keep the device preference when site storage is unavailable.
  }

  function applyTheme() {
    const root = document.documentElement;
    if (theme === "system") {
      delete root.dataset.theme;
    } else {
      root.dataset.theme = theme;
    }

    const darkImage = document.querySelector(".hero-art source");
    if (darkImage) {
      darkImage.media = { system: systemDark, light: "not all", dark: "all" }[theme];
    }

    for (const meta of document.querySelectorAll('meta[name="theme-color"][data-scheme]')) {
      const scheme = meta.dataset.scheme;
      const override = theme === scheme ? "all" : "not all";
      meta.setAttribute("media", theme === "system" ? `(prefers-color-scheme: ${scheme})` : override);
    }

    for (const button of document.querySelectorAll("[data-theme-choice]")) {
      button.setAttribute("aria-pressed", String(button.dataset.themeChoice === theme));
    }
  }

  applyTheme();

  document.addEventListener("DOMContentLoaded", () => {
    const control = document.querySelector(".theme-control");
    applyTheme();
    if (!control) return;
    control.hidden = false;

    control.addEventListener("click", (event) => {
      const button = event.target.closest("[data-theme-choice]");
      if (!button) return;
      theme = button.dataset.themeChoice;
      applyTheme();
      try {
        localStorage.setItem(storageKey, theme);
      } catch {
        // The selected appearance still applies to the current page.
      }
    });
  });
})();
