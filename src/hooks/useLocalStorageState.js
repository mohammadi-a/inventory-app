import { useEffect, useState } from "react";

export function useLocalStorageState( key, initialState ) {
  const [value, setIsValue] = useState(() => {
    const savedValue = localStorage.getItem(key);
    return savedValue ? JSON.parse(savedValue) : initialState;
  });
  
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value]);
  
  return [value, setIsValue];
}
