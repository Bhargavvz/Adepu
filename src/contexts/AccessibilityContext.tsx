'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type FontSize = 'small' | 'medium' | 'large';
type ColorContrast = 'normal' | 'high';

interface AccessibilityContextType {
  fontSize: FontSize;
  colorContrast: ColorContrast;
  increaseFontSize: () => void;
  decreaseFontSize: () => void;
  resetFontSize: () => void;
  toggleHighContrast: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

const FONT_SIZES: Record<FontSize, string> = {
  small: 'text-sm',
  medium: 'text-base',
  large: 'text-lg',
};

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [fontSize, setFontSize] = useState<FontSize>('medium');
  const [colorContrast, setColorContrast] = useState<ColorContrast>('normal');

  useEffect(() => {
    // Apply font size class to body
    document.body.classList.remove('text-sm', 'text-base', 'text-lg');
    document.body.classList.add(FONT_SIZES[fontSize]);
    
    // Apply high contrast class
    if (colorContrast === 'high') {
      document.documentElement.classList.add('high-contrast');
    } else {
      document.documentElement.classList.remove('high-contrast');
    }
    
    // Save preferences to localStorage
    localStorage.setItem('accessibilityFontSize', fontSize);
    localStorage.setItem('accessibilityContrast', colorContrast);
  }, [fontSize, colorContrast]);

  useEffect(() => {
    // Load saved preferences
    const savedFontSize = localStorage.getItem('accessibilityFontSize') as FontSize | null;
    const savedContrast = localStorage.getItem('accessibilityContrast') as ColorContrast | null;
    
    let initialFontSize: FontSize = 'medium';
    let initialContrast: ColorContrast = 'normal';
    
    if (savedFontSize) {
      initialFontSize = savedFontSize;
    }
    
    if (savedContrast) {
      initialContrast = savedContrast;
    }
    
    // Apply initial classes
    document.body.classList.remove('text-sm', 'text-base', 'text-lg');
    document.body.classList.add(FONT_SIZES[initialFontSize]);
    
    if (initialContrast === 'high') {
      document.documentElement.classList.add('high-contrast');
    } else {
      document.documentElement.classList.remove('high-contrast');
    }
  }, []);

  const increaseFontSize = () => {
    setFontSize(prev => {
      if (prev === 'small') return 'medium';
      if (prev === 'medium') return 'large';
      return prev;
    });
  };

  const decreaseFontSize = () => {
    setFontSize(prev => {
      if (prev === 'large') return 'medium';
      if (prev === 'medium') return 'small';
      return prev;
    });
  };

  const resetFontSize = () => {
    setFontSize('medium');
  };

  const toggleHighContrast = () => {
    setColorContrast(prev => prev === 'normal' ? 'high' : 'normal');
  };

  const value = {
    fontSize,
    colorContrast,
    increaseFontSize,
    decreaseFontSize,
    resetFontSize,
    toggleHighContrast,
  };

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (context === undefined) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
}