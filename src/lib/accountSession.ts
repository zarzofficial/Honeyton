export interface AccountSession {
  isLoggedIn: boolean;
  isGuest: boolean;
}

const ACCOUNT_SESSION_STORAGE_KEY = 'honeyton-account-session';

export const initialAccountSession: AccountSession = {
  isLoggedIn: false,
  isGuest: false,
};

export function readAccountSession() {
  if (typeof window === 'undefined') {
    return initialAccountSession;
  }

  try {
    const rawValue = window.localStorage.getItem(ACCOUNT_SESSION_STORAGE_KEY);

    if (!rawValue) {
      return initialAccountSession;
    }

    return JSON.parse(rawValue) as AccountSession;
  } catch {
    return initialAccountSession;
  }
}

export function writeAccountSession(session: AccountSession) {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.setItem(
    ACCOUNT_SESSION_STORAGE_KEY,
    JSON.stringify(session),
  );
}
