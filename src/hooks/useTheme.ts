import { useTheme as useThemeContext } from '@/contexts/ThemeContext';

export function useTheme() {
  const context = useThemeContext();
  return context;
}