// Save data to browser local storage
export function saveToStorage<T>(key: string, value: T): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(key, JSON.stringify(value));
  }
}

// Retrieve data from browser local storage
export function getFromStorage<T>(
  key: string,
  fallback: T
): T {
  if (typeof window === "undefined") {
    return fallback;
  }

  try {
    const savedData = localStorage.getItem(key);

    return savedData
      ? (JSON.parse(savedData) as T)
      : fallback;
  } catch {
    return fallback;
  }
}

// Remove saved data
export function removeFromStorage(key: string): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(key);
  }
}