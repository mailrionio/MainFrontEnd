import { useState, memo, useEffect } from "react";

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackSrc?: string;
}

const ImageWithFallback = memo(
  ({
    src,
    alt,
    className = "",
    fallbackSrc = "/placeholder.png",
  }: ImageWithFallbackProps) => {
    const [imgSrc, setImgSrc] = useState(src);
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);

    // Sync with src when it changes (e.g. when screenshot loads or switching items)
    useEffect(() => {
      setImgSrc(src);
      setIsLoading(true);
      setHasError(false);
    }, [src]);

    const handleLoad = () => {
      setIsLoading(false);
      setHasError(false);
    };

    const handleError = () => {
      if (imgSrc !== fallbackSrc) {
        setImgSrc(fallbackSrc);
        setHasError(false);
      } else {
        setIsLoading(false);
        setHasError(true);
      }
    };

    return (
      <div className={`relative w-full h-full ${className}`}>
        {/* Skeleton Loader */}
        {isLoading && (
          <div
            className="absolute inset-0 bg-linear-to-r from-skeleton-base via-skeleton-highlight to-skeleton-base bg-size-[200%_100%] animate-skeleton-loading"
            aria-hidden="true"
          />
        )}

        {/* Image */}
        {!hasError && (
          <img
            src={imgSrc}
            alt={alt}
            loading="lazy"
            onLoad={handleLoad}
            onError={handleError}
            className={`
              w-full h-full object-contain block
              transition-opacity duration-300
              ${isLoading ? "opacity-0" : "opacity-100"}
            `}
          />
        )}

        {/* Error State */}
        {hasError && (
          <div className="flex items-center justify-center h-full bg-error-bg text-error-text text-sm text-center p-4">
            <span>Image not available</span>
          </div>
        )}
      </div>
    );
  }
);

ImageWithFallback.displayName = "ImageWithFallback";

export default ImageWithFallback;