'use client';

import { useAccessibility } from '@/contexts/AccessibilityContext';
import { Button } from '@/components/ui/button';
import { 
  AArrowDown, 
  AArrowUp, 
  RotateCcw, 
  Contrast,
  Accessibility
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const AccessibilityToolbar = () => {
  const {
    fontSize,
    colorContrast,
    increaseFontSize,
    decreaseFontSize,
    resetFontSize,
    toggleHighContrast,
  } = useAccessibility();

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button 
            variant="outline" 
            size="icon"
            className="h-12 w-12 rounded-full shadow-lg"
            aria-label="Accessibility options"
          >
            <Accessibility className="h-5 w-5" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent 
          align="end" 
          className="w-64 p-4"
          sideOffset={10}
        >
          <div className="space-y-4">
            <div>
              <h3 className="font-medium mb-2">Text Size</h3>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={decreaseFontSize}
                  disabled={fontSize === 'small'}
                  aria-label="Decrease text size"
                >
                  <AArrowDown className="h-4 w-4" />
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={resetFontSize}
                  aria-label="Reset text size"
                >
                  <RotateCcw className="h-4 w-4" />
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={increaseFontSize}
                  disabled={fontSize === 'large'}
                  aria-label="Increase text size"
                >
                  <AArrowUp className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            <div>
              <h3 className="font-medium mb-2">Contrast</h3>
              <Button 
                variant="outline" 
                className="w-full"
                onClick={toggleHighContrast}
                aria-pressed={colorContrast === 'high'}
              >
                <Contrast className="mr-2 h-4 w-4" />
                {colorContrast === 'high' ? 'High Contrast On' : 'High Contrast Off'}
              </Button>
            </div>
            
            <div className="text-xs text-muted-foreground">
              Current settings: {fontSize} text, {colorContrast} contrast
            </div>
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default AccessibilityToolbar;