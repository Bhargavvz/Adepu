import { useState, useEffect, useCallback } from 'react';

interface PerformanceMetrics {
  fps: number;
  memoryUsage: number;
  loadTime: number;
}

interface MemoryInfo {
  usedJSHeapSize: number;
  totalJSHeapSize: number;
  jsHeapSizeLimit: number;
}

export function usePerformance() {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    fps: 0,
    memoryUsage: 0,
    loadTime: 0,
  });
  
  const [isActive, setIsActive] = useState(false);
  
  // Measure FPS
  useEffect(() => {
    if (!isActive) return;
    
    let frameCount = 0;
    let lastTime = performance.now();
    let fps = 0;
    
    const measureFps = () => {
      frameCount++;
      const currentTime = performance.now();
      
      if (currentTime - lastTime >= 1000) {
        fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
        frameCount = 0;
        lastTime = currentTime;
        
        setMetrics(prev => ({
          ...prev,
          fps,
        }));
      }
      
      if (isActive) {
        requestAnimationFrame(measureFps);
      }
    };
    
    requestAnimationFrame(measureFps);
    
    return () => {
      setIsActive(false);
    };
  }, [isActive]);
  
  // Measure memory usage (if available)
  useEffect(() => {
    if (!isActive) return;
    
    const interval = setInterval(() => {
      // Check if memory info is available
      if ('memory' in performance) {
        const memory = (performance as unknown as { memory: MemoryInfo }).memory;
        if (memory) {
          setMetrics(prev => ({
            ...prev,
            memoryUsage: Math.round(memory.usedJSHeapSize / 1048576), // Convert to MB
          }));
        }
      }
    }, 2000);
    
    return () => clearInterval(interval);
  }, [isActive]);
  
  // Measure load time
  useEffect(() => {
    // Use a timeout to ensure timing is available
    const timer = setTimeout(() => {
      // Type assertion for performance.timing
      const timing = performance.timing as PerformanceTiming | undefined;
      if (timing) {
        const loadTime = timing.loadEventEnd - timing.navigationStart;
        setMetrics(prev => ({
          ...prev,
          loadTime,
        }));
      }
    }, 0);
    
    return () => clearTimeout(timer);
  }, []);
  
  const startMonitoring = useCallback(() => {
    setIsActive(true);
  }, []);
  
  const stopMonitoring = useCallback(() => {
    setIsActive(false);
  }, []);
  
  return {
    metrics,
    startMonitoring,
    stopMonitoring,
  };
}