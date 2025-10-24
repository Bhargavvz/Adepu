'use client';

import { useState, useEffect, useRef, ReactNode, useCallback } from 'react';

interface VirtualListProps<T> {
  items: T[];
  itemHeight: number;
  renderItem: (item: T, index: number) => ReactNode;
  className?: string;
}

const VirtualList = <T extends { id?: string | number }>({ 
  items, 
  itemHeight, 
  renderItem, 
  className = '' 
}: VirtualListProps<T>) => {
  const [visibleStart, setVisibleStart] = useState(0);
  const [visibleEnd, setVisibleEnd] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const totalHeight = items.length * itemHeight;
  
  // Calculate visible count with a fallback value
  const calculateVisibleCount = useCallback(() => {
    if (typeof window !== 'undefined' && containerRef.current) {
      return Math.ceil((containerRef.current.clientHeight || 0) / itemHeight) + 5;
    }
    return 10; // Default fallback
  }, [itemHeight]);
  
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      
      const scrollTop = containerRef.current.scrollTop;
      const start = Math.floor(scrollTop / itemHeight);
      const visibleCount = calculateVisibleCount();
      const end = Math.min(start + visibleCount, items.length);
      
      setVisibleStart(start);
      setVisibleEnd(end);
    };
    
    const container = containerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
      handleScroll(); // Initial calculation
    }
    
    return () => {
      if (container) {
        container.removeEventListener('scroll', handleScroll);
      }
    };
  }, [itemHeight, items.length, calculateVisibleCount]);
  
  const visibleItems = items.slice(visibleStart, visibleEnd);
  const offsetY = visibleStart * itemHeight;
  
  return (
    <div 
      ref={containerRef} 
      className={`overflow-auto ${className}`}
    >
      <div style={{ height: totalHeight, position: 'relative' }}>
        <div style={{ transform: `translateY(${offsetY}px)` }}>
          {visibleItems.map((item, index) => (
            <div 
              key={item.id || visibleStart + index} 
              style={{ height: itemHeight }}
            >
              {renderItem(item, visibleStart + index)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VirtualList;