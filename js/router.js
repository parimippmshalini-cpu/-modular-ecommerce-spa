export function initRouter(renderRoute) {
  window.addEventListener("hashchange", () => {
    renderRoute(window.location.hash || "#home");
  });

  // Initial load
  renderRoute(window.location.hash || "#home");
}
