
'use client';

import Image from 'next/image';
import React, { useEffect, useState } from 'react';

interface AppImageProps {
  src: string;
  alt: string | null;
  width?: number;
  height?: number;
  className?: string;
  fill?: boolean;
  onClick?: () => void;
  fallbackSrc?: string;
  errorFallback?: React.ReactNode;
  style?: React.CSSProperties;
  sizes?: string;
  priority?: boolean;
  quality?: number;
  [key: string]: any;
}

const AppImage = ({
  src,
  alt,
  width,
  height,
  className = '',
  fill = false,
  onClick,
  fallbackSrc = '/assets/images/no_image.svg',
  errorFallback,
  style,
  sizes,
  priority,
  quality,
  ...props
}: AppImageProps) => {
  const { onError: onErrorProp, ...restProps } = props;
  const [imageSrc, setImageSrc] = useState(src || fallbackSrc);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setImageSrc(src || fallbackSrc);
    setHasError(false);
  }, [src, fallbackSrc]);

  const handleError = (event: React.SyntheticEvent<HTMLImageElement, Event>) => {
    if (!hasError) {
      setHasError(true);
      if (imageSrc !== fallbackSrc) {
        setImageSrc(fallbackSrc);
      }
    }
    if (typeof onErrorProp === 'function') {
      onErrorProp(event);
    }
  };

  if (hasError && errorFallback) {
    return <>{errorFallback}</>;
  }

  return (
    <Image
      src={imageSrc}
      alt={alt || ''}
      className={`${className} ${onClick ? 'cursor-pointer' : ''}`}
      fill={fill}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      sizes={sizes || (fill ? '100vw' : undefined)}
      priority={priority}
      quality={quality}
      style={style}
      {...restProps}
      onError={handleError}
      onClick={onClick}
    />
  );
};

export default AppImage;
