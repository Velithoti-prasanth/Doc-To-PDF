/**
 * Returns a callback that smoothly scrolls to an element by id.
 */
export function useScrollTo() {
  return (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
}
