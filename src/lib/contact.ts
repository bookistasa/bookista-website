export const OPEN_CONTACT_EVENT = "bookista:open-contact";
export function openContact() {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(OPEN_CONTACT_EVENT));
}
