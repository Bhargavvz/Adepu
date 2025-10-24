// Debounce function to limit how often a function can be called
export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;
  
  return (...args: Parameters<T>) => {
    if (timeout) {
      clearTimeout(timeout);
    }
    
    timeout = setTimeout(() => {
      func(...args);
    }, wait);
  };
}

// Throttle function to limit how often a function can be called
export function throttle<T extends (...args: unknown[]) => unknown>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

// Cache implementation for API responses
class SimpleCache<T> {
  private cache: Map<string, { data: T; timestamp: number }>;
  private ttl: number; // Time to live in milliseconds
  
  constructor(ttl: number = 5 * 60 * 1000) { // Default 5 minutes
    this.cache = new Map();
    this.ttl = ttl;
  }
  
  get(key: string): T | null {
    const item = this.cache.get(key);
    
    if (!item) {
      return null;
    }
    
    // Check if item has expired
    if (Date.now() - item.timestamp > this.ttl) {
      this.cache.delete(key);
      return null;
    }
    
    return item.data;
  }
  
  set(key: string, data: T): void {
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
    });
  }
  
  clear(): void {
    this.cache.clear();
  }
  
  delete(key: string): boolean {
    return this.cache.delete(key);
  }
}

export const apiCache = new SimpleCache<unknown>();

// Function to measure execution time of async functions
export async function measureAsyncExecution<T>(
  fn: () => Promise<T>,
  label: string
): Promise<T> {
  const start = performance.now();
  try {
    const result = await fn();
    const end = performance.now();
    console.log(`⏱️ ${label} took ${Math.round(end - start)}ms`);
    return result;
  } catch (error) {
    const end = performance.now();
    console.log(`⏱️ ${label} failed after ${Math.round(end - start)}ms`, error);
    throw error;
  }
}

// Function to measure execution time of sync functions
export function measureExecution<T>(
  fn: () => T,
  label: string
): T {
  const start = performance.now();
  try {
    const result = fn();
    const end = performance.now();
    console.log(`⏱️ ${label} took ${Math.round(end - start)}ms`);
    return result;
  } catch (error) {
    const end = performance.now();
    console.log(`⏱️ ${label} failed after ${Math.round(end - start)}ms`, error);
    throw error;
  }
}