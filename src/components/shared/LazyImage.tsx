'use client';

import { useState, useEffect, useRef } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import Image, { ImageProps } from 'next/image';

interface LazyImageProps extends Omit<ImageProps, 'src' | 'alt'> {
  src: string;
  alt: string;
  skeletonClassName?: string;
}

const LazyImage = ({ 
  src, 
  alt, 
  className = '', 
  skeletonClassName = '', 
  ...props 
}: LazyImageProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: '50px', // Start loading 50px before entering viewport
      }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  const handleLoad = () => {
    setIsLoaded(true);
  };

  if (!isInView) {
    return (
      <div ref={imgRef} className="w-full h-full">
        <Skeleton 
          className={`w-full h-full ${skeletonClassName}`} 
        />
      </div>
    );
  }

  return (
    <div ref={imgRef} className="w-full h-full">
      <Image
        src={src}
        alt={alt}
        className={`${className} ${!isLoaded ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}
        onLoadingComplete={handleLoad}
        {...props}
      />
    </div>
  );
};

export default LazyImage;