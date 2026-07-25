export function scrollToSection(sectionId: string, headerOffset = 88) {
  const element = document.getElementById(sectionId);
  if (!element) return;

  const offsetPosition =
    element.getBoundingClientRect().top + window.pageYOffset - headerOffset;

  window.scrollTo({
    top: offsetPosition,
    behavior: "smooth",
  });
}
