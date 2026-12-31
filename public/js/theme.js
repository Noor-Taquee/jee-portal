(() => {
  try {
    const saved = localStorage.getItem("theme");
    if (["system", "light", "dark"].includes(saved)) {
      document.documentElement.dataset.theme = saved;
    }
  } catch {}
})();
