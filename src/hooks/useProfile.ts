'use client';

import { useLocalStorage } from './useLocalStorage';

export function useProfile() {
  const [name, setName] = useLocalStorage<string>('veggie-chef-profile-name', '');
  const [pantry, setPantry] = useLocalStorage<string[]>('veggie-chef-pantry', []);
  const [preferences, setPreferences] = useLocalStorage<string>('veggie-chef-preferences', '');

  return { name, setName, pantry, setPantry, preferences, setPreferences };
}
