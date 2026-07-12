import { getSession } from "./auth";

const SAVED_TRIPS_KEY_PREFIX = "gogo_saved_trips_";

function storageKeyFor(email: string): string {
  return `${SAVED_TRIPS_KEY_PREFIX}${email.toLowerCase()}`;
}

function readSavedIds(email: string): string[] {
  const raw = localStorage.getItem(storageKeyFor(email));
  if (!raw) return [];
  try {
    return JSON.parse(raw) as string[];
  } catch {
    return [];
  }
}

function writeSavedIds(email: string, ids: string[]) {
  localStorage.setItem(storageKeyFor(email), JSON.stringify(ids));
}

export function getSavedTripIds(): string[] {
  const email = getSession();
  if (!email) return [];
  return readSavedIds(email);
}

export function isTripSaved(destinationId: string): boolean {
  return getSavedTripIds().includes(destinationId);
}

export function toggleSavedTrip(destinationId: string): boolean {
  const email = getSession();
  if (!email) return false;

  const ids = readSavedIds(email);
  const index = ids.indexOf(destinationId);
  const nowSaved = index === -1;

  if (nowSaved) {
    ids.push(destinationId);
  } else {
    ids.splice(index, 1);
  }

  writeSavedIds(email, ids);
  return nowSaved;
}
