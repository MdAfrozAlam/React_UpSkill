import { useEffect, useState } from 'react';

/**
 * Returns the latest value after it has stayed unchanged for `delay` ms.
 * @template T
 * @param {T} value
 * @param {number} [delay=500]
 * @returns {T}
 */
export function useDebouncedValue(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}
