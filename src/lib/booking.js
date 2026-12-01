export const SERVICE_EVENT = 'lavoiture:service';

/** Jump to the contact form with the requested service preselected. */
export function requestService(value) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(SERVICE_EVENT, { detail: value }));
  const target = document.getElementById('contact');
  if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}