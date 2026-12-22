import React, { useEffect, useRef, useState } from 'react';
import { IMAGE_MANIFEST } from '../data/imageManifest';
import { getFallbackSvgDataUri } from '../utils/assetFallback';

export default function SmartImage({
  assetKey,
  alt,
  className = '',
  wrapperClassName = '',
  wrapperStyle = {},
  style = {},
  sizes = '(max-width: 767px) 100vw, 640px',
  priority = false,
  modal = false,
}) {
  const meta = IMAGE_MANIFEST[assetKey] || IMAGE_MANIFEST.hero;
  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [assetKey]);

  const handleLoad = () => {
    setLoaded(true);
  };

  const handleError = () => {
    if (!failed) {
      setFailed(true);
      setLoaded(true);
    }
  };

  const fallbackSvg = getFallbackSvgDataUri(meta.filename);
  const resolvedSrc = failed ? fallbackSvg : modal ? meta.webpLarge : meta.jpg;

  return (
    <div
      className={`smart-image-shell ${loaded ? 'is-loaded' : ''} ${wrapperClassName}`.trim()}
      style={{
        aspectRatio: `${meta.width} / ${meta.height}`,
        ...wrapperStyle,
      }}
    >
      {!loaded && (
        <>
          <div
            className="smart-image-blur"
            style={{ backgroundImage: `url("${meta.blurDataUrl}")` }}
            aria-hidden="true"
          />
          <div className="smart-image-shimmer" aria-hidden="true" />
        </>
      )}

      {failed ? (
        <img
          ref={imgRef}
          src={fallbackSvg}
          alt={alt}
          width={meta.width}
          height={meta.height}
          className={`smart-image-media is-loaded ${className}`.trim()}
          style={style}
          onLoad={handleLoad}
        />
      ) : (
        <picture className="d-block w-100 h-100">
          <source
            type="image/webp"
            srcSet={modal ? meta.webpLarge : meta.srcSet}
            sizes={sizes}
          />
          <img
            ref={imgRef}
            src={resolvedSrc}
            alt={alt}
            width={meta.width}
            height={meta.height}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            decoding={priority ? 'sync' : 'async'}
            className={`smart-image-media ${loaded ? 'is-loaded' : ''} ${className}`.trim()}
            style={style}
            onLoad={handleLoad}
            onError={handleError}
          />
        </picture>
      )}
    </div>
  );
}
