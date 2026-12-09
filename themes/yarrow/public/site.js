(() => {
  const home = new URL(document.currentScript.dataset.home, location.href);

  function markCurrentSection() {
    const navigation = document.querySelector(".main-nav");
    if (!navigation || navigation.querySelector('[aria-current="page"]')) return;

    let currentLink;
    let longestMatch = 0;
    for (const link of navigation.querySelectorAll("a[href]")) {
      const url = new URL(link.href);
      if (url.origin !== location.origin || url.hash || url.search) continue;

      const sectionPath = url.pathname.replace(/\/list\/$/, "/");
      if (sectionPath === home.pathname || !sectionPath.endsWith("/")) continue;
      if (location.pathname.startsWith(sectionPath) && sectionPath.length > longestMatch) {
        currentLink = link;
        longestMatch = sectionPath.length;
      }
    }
    if (currentLink) currentLink.setAttribute("aria-current", "location");
  }

  function updateCaptionNotch(image) {
    const frame = image.closest("figure, .captioned-image");
    const caption = frame?.querySelector(":scope > figcaption, :scope > .image-caption");
    if (!caption) return;

    // Measure the actual notch, then keep it only when the photo has room.
    frame.classList.add("caption-notch");
    const photo = image.getBoundingClientRect();
    const captionBox = caption.getBoundingClientRect();
    const captionStyle = getComputedStyle(caption);
    const lineHeight = parseFloat(captionStyle.lineHeight);
    const verticalPadding = parseFloat(captionStyle.paddingTop) + parseFloat(captionStyle.paddingBottom);

    const imageLoaded = image.complete && image.naturalWidth > 0;
    const imageWideEnough = photo.width >= lineHeight * 12;
    const frameMatchesImage = Math.abs(frame.getBoundingClientRect().width - photo.width) < 1;
    const captionWithinTwoLines = captionBox.height - verticalPadding <= lineHeight * 2 + 1;
    const captionLeavesPhotoVisible =
      captionBox.height + parseFloat(captionStyle.fontSize) <= photo.height * .35;
    const fits = imageLoaded && imageWideEnough && frameMatchesImage &&
      captionWithinTwoLines && captionLeavesPhotoVisible;

    frame.classList.toggle("caption-notch", fits);
  }

  function observeCaptionFit() {
    if (!("ResizeObserver" in window)) return;

    const images = document.querySelectorAll(
      ".title-image > img, .story-image > a > img, " +
      ".prose figure > img, .prose figure > a > img, .captioned-image > img"
    );
    const updateAllCaptions = () => {
      for (const image of images) updateCaptionNotch(image);
    };
    const observer = new ResizeObserver((entries) => {
      for (const { target } of entries) updateCaptionNotch(target);
    });
    for (const image of images) {
      observer.observe(image);
      image.addEventListener("load", () => updateCaptionNotch(image));
    }
    document.fonts.ready.then(updateAllCaptions);
    window.addEventListener("resize", updateAllCaptions);
  }

  markCurrentSection();
  observeCaptionFit();
})();
