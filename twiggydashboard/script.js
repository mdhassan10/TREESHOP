document.addEventListener("DOMContentLoaded", () => {
  const iconLinks = document.querySelectorAll(".icon-link");

  iconLinks.forEach(link => {
    const iconId = link.dataset.icon;
    const iconSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    const use = document.createElementNS("http://www.w3.org/2000/svg", "use");

    iconSvg.setAttribute("class", "w-5 h-5");
    iconSvg.setAttribute("fill", "none");
    iconSvg.setAttribute("stroke", "currentColor");
    use.setAttributeNS("http://www.w3.org/1999/xlink", "href", `#${iconId}`);

    iconSvg.appendChild(use);
    link.prepend(iconSvg);
  });
});
