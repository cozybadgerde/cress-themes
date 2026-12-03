(() => {
  const home = new URL(document.currentScript.dataset.home, location.href);
  const navigation = document.querySelector(".main-nav");
  if (navigation && !navigation.querySelector('[aria-current="page"]')) {
    let current;
    let longest = 0;
    for (const link of navigation.querySelectorAll("a[href]")) {
      const url = new URL(link.href);
      if (url.origin !== location.origin || url.hash || url.search) continue;
      const section = url.pathname.replace(/\/list\/$/, "/");
      if (section === home.pathname || !section.endsWith("/")) continue;
      if (location.pathname.startsWith(section) && section.length > longest) {
        current = link;
        longest = section.length;
      }
    }
    if (current) current.setAttribute("aria-current", "location");
  }

  if (!("ResizeObserver" in window)) return;
  const images = document.querySelectorAll(
    ".title-image > img, .story-image > a > img, " +
    ".prose figure > img, .prose figure > a > img, .captioned-image > img"
  );
  const update = (image) => {
    const frame = image.closest("figure, .captioned-image");
    const caption = frame?.querySelector(":scope > figcaption, :scope > .image-caption");
    if (!caption) return;
    frame.classList.add("caption-notch");
    const photo = image.getBoundingClientRect();
    const box = caption.getBoundingClientRect();
    const style = getComputedStyle(caption);
    const line = parseFloat(style.lineHeight);
    const padding = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
    // Measure the actual notch, then keep it only when the photo has room.
    const fits = image.complete && image.naturalWidth > 0 &&
      photo.width >= line * 12 &&
      Math.abs(frame.getBoundingClientRect().width - photo.width) < 1 &&
      box.height - padding <= line * 2 + 1 &&
      box.height + parseFloat(style.fontSize) <= photo.height * .35;
    frame.classList.toggle("caption-notch", fits);
  };
  const observer = new ResizeObserver((entries) => {
    for (const { target } of entries) update(target);
  });
  for (const image of images) {
    observer.observe(image);
    image.addEventListener("load", () => update(image));
  }
  document.fonts.ready.then(() => {
    for (const image of images) update(image);
  });
  window.addEventListener("resize", () => {
    for (const image of images) update(image);
  });
})();
