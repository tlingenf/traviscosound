(() => {
  const buttons = document.querySelectorAll(".application-toggle");
  const panel = document.getElementById("musician-application-panel");
  const heading = document.getElementById("application-heading");

  if (!buttons.length || !panel || !heading) return;

  let opened = false;

  function openApplication() {
    panel.hidden = false;
    buttons.forEach((button) => button.setAttribute("aria-expanded", "true"));

    if (!opened) {
      opened = true;
      const template = document.getElementById("musician-application-template");

      if (template) {
        const embed = template.content.cloneNode(true);
        const iframe = embed.querySelector("iframe");
        const loading = panel.querySelector(".application-loading");

        if (iframe && loading) {
          iframe.addEventListener("load", () => {
            loading.hidden = true;
          }, { once: true });
        }

        panel.append(embed);
      }
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    heading.focus({ preventScroll: true });
    heading.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start"
    });
  }

  buttons.forEach((button) => button.addEventListener("click", openApplication));
})();
