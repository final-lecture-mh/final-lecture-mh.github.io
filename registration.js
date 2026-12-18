document.addEventListener("DOMContentLoaded", () => {
  const opensAt = Date.parse("2027-01-04T08:30:00+09:00");
  const pending = document.querySelectorAll("[data-registration-pending]");
  const live = document.querySelectorAll("[data-registration-live]");
  let timer;

  function updateRegistration() {
    window.clearTimeout(timer);
    const remaining = opensAt - Date.now();
    const isOpen = remaining <= 0;

    for (const element of pending) element.hidden = isOpen;
    for (const element of live) element.hidden = !isOpen;

    if (!isOpen) {
      timer = window.setTimeout(updateRegistration, Math.min(remaining, 2147483647));
    }
  }

  updateRegistration();
  window.addEventListener("pageshow", updateRegistration);
});
