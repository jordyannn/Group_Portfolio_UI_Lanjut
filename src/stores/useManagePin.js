const EXPECTED_PIN = String(import.meta.env.VITE_MANAGE_PIN || '2026').trim();

export function useManagePin() {
  function unlock(inputPin) {
    const cleaned = String(inputPin || '').trim();
    return Boolean(cleaned && cleaned === EXPECTED_PIN);
  }

  return {
    unlock
  };
}
