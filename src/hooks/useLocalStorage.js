import { useState, useCallback } from 'react';
import { storageUtil } from '../utils/storage';

export const useLocalStorage = (key, initialValue) => {
  const [value, setValue] = useState(() => storageUtil.get(key, initialValue));

  const updateValue = useCallback((newValue) => {
    setValue(newValue);
    storageUtil.set(key, newValue);
  }, [key]);

  return [value, updateValue];
};