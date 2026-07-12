export type StoredUser = {
  name: string;
  email: string;
  password: string;
};

const USERS_KEY = "gogo_users";
const SESSION_KEY = "gogo_session";

function readUsers(): StoredUser[] {
  const raw = localStorage.getItem(USERS_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as StoredUser[];
  } catch {
    return [];
  }
}

function writeUsers(users: StoredUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function findUserByEmail(email: string): StoredUser | undefined {
  const normalized = email.trim().toLowerCase();
  return readUsers().find((user) => user.email.toLowerCase() === normalized);
}

export function registerUser(user: StoredUser): { ok: true } | { ok: false; error: string } {
  if (findUserByEmail(user.email)) {
    return { ok: false, error: "An account with this email already exists." };
  }

  const users = readUsers();
  users.push({ ...user, email: user.email.trim() });
  writeUsers(users);
  setSession(user.email);

  return { ok: true };
}

export function verifyUser(
  email: string,
  password: string
): { ok: true } | { ok: false; error: string } {
  const user = findUserByEmail(email);

  if (!user || user.password !== password) {
    return { ok: false, error: "Incorrect email or password." };
  }

  setSession(user.email);
  return { ok: true };
}

export function setSession(email: string) {
  localStorage.setItem(SESSION_KEY, email);
}

export function getSession(): string | null {
  return localStorage.getItem(SESSION_KEY);
}

export function getCurrentUser(): StoredUser | null {
  const email = getSession();
  if (!email) return null;
  return findUserByEmail(email) ?? null;
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}
