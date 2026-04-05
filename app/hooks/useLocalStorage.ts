import { useState, useEffect } from "react";

// T — koi bhi type ho sakta hai, generic hook hai
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    // useState ka initializer — sirf pehli baar chalega
    if (typeof window === "undefined") return initialValue; // SSR safe

    try {
      const item = window.localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch (error) {
      console.warn(`useLocalStorage: error reading key "${key}"`, error);
      return initialValue;
    }
  });

  // Value badlte hi localStorage update karo
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.warn(`useLocalStorage: error writing key "${key}"`, error);
    }
  }, [key, storedValue]);

  // Normal useState jaisi setValue — partial update bhi support karta hai
  const setValue = (value: T | ((prev: T) => T)) => {
    setStoredValue((prev) =>
      value instanceof Function ? value(prev) : value
    );
  };

  const removeValue = () => {
    setStoredValue(initialValue);
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(key);
    }
  };

  return [storedValue, setValue, removeValue] as const;
  //                                            ↑ tuple type maintain hoga
}