/**
 * Safe localStorage helpers handling missing storage, invalid JSON, and quota errors.
 */

function resolveStorage(customStorage) {
  if (customStorage) {
    return customStorage;
  }
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage;
  }
  return null;
}

export function getStorageItem(key, fallbackValue, customStorage) {
  const storage = resolveStorage(customStorage);
  if (!storage) {
    return fallbackValue;
  }
  try {
    const raw = storage.getItem(key);
    if (raw === null || raw === undefined || raw === '') {
      return fallbackValue;
    }
    const parsed = JSON.parse(raw);
    return parsed === null || parsed === undefined ? fallbackValue : parsed;
  } catch {
    return fallbackValue;
  }
}

export function setStorageItem(key, value, customStorage) {
  const storage = resolveStorage(customStorage);
  if (!storage) {
    return false;
  }
  try {
    storage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeStorageItem(key, customStorage) {
  const storage = resolveStorage(customStorage);
  if (!storage) {
    return false;
  }
  try {
    storage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

export const STORAGE_KEYS = {
  AUTH_USER: 'mercora_auth_user',
  REGISTERED_USERS: 'mercora_registered_users',
  CART: 'mercora_cart',
  WISHLIST: 'mercora_wishlist',
  ORDERS: 'mercora_orders',
  REVIEWS: 'mercora_reviews',
};
