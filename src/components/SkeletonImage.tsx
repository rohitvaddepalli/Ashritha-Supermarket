'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image, { type ImageProps } from 'next/image';

interface SkeletonImageProps extends ImageProps {
  /** Extra classes for the skeleton shimmer overlay */
  skeletonClassName?: string;
}

/**
 * Wraps `next/image` with a GPU-composited warm skeleton shimmer while the image loads.
 * - Priority (LCP) images stay fully opaque so initial paint is never delayed.
 * - Below-the-fold lazy images fade in smoothly once loaded.
 * - Cached / already-complete images hide the skeleton immediately on mount.
 */
export function SkeletonImage({
  className = '',
  skeletonClassName = '',
  priority = false,
  decoding,
  onLoad,
  onError,
  alt,
  ...props
}: SkeletonImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);

  const markReady = useCallback(() => {
    setLoaded(true);
  }, []);

  useEffect(() => {
    const node = imgRef.current;
    if (node && node.complete && node.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [props.src]);

  const handleLoad: ImageProps['onLoad'] = (event) => {
    markReady();
    onLoad?.(event);
  };

  const handleError: ImageProps['onError'] = (event) => {
    markReady();
    onError?.(event);
  };

  const opacityClass = priority
    ? 'opacity-100'
    : `skeleton-fade ${loaded ? 'opacity-100' : 'opacity-0'}`;

  return (
    <>
      {!loaded ? (
        <span
          aria-hidden="true"
          className={`skeleton pointer-events-none absolute inset-0 z-0 ${skeletonClassName}`}
        />
      ) : null}
      <Image
        ref={imgRef}
        alt={alt}
        priority={priority}
        decoding={decoding ?? (priority ? 'sync' : 'async')}
        onLoad={handleLoad}
        onError={handleError}
        className={`${className} ${opacityClass}`.trim()}
        {...props}
      />
    </>
  );
}
