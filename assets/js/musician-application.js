(() => {
  const buttons = document.querySelectorAll(".application-toggle");
  const panel = document.getElementById("musician-application-panel");
  const heading = document.getElementById("application-heading");

  if (!buttons.length || !panel || !heading) return;

  let opened = false;

  function openApplication() {
    const template = document.getElementById("musician-application-template");
    const form = template && template.content.querySelector("iframe");

    if (form && window.matchMedia("(max-width: 720px)").matches) {
      const url = new URL(form.src);
      url.searchParams.delete("embed");
      window.location.assign(url.href);
      return;
    }

    panel.hidden = false;
    buttons.forEach((button) => button.setAttribute("aria-expanded", "true"));

    if (!opened) {
      opened = true;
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
