(() => {
  const opensAt = Date.parse("2027-01-04T08:30:00+09:00");
  let timer;

  function updateRegistration() {
    window.clearTimeout(timer);
    const remaining = opensAt - Date.now();
    document.documentElement.toggleAttribute("data-registration-closed", remaining > 0);

    if (remaining > 0) {
      timer = window.setTimeout(updateRegistration, Math.min(remaining, 2147483647));
    }
  }

  updateRegistration();
  window.addEventListener("pageshow", updateRegistration);
})();
