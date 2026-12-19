export function OptimizedImage({ src, alt = '', className, loading = 'lazy', fetchPriority, decoding = 'async', ...props }) {
  const webp = src?.replace(/\.(png|jpe?g)$/i, '.webp')
  const avif = import.meta.env.PROD ? src?.replace(/\.(png|jpe?g|webp)$/i, '.avif') : src
  const showFallback = webp !== src || avif !== src

  if (!showFallback) {
    return <img src={src} alt={alt} className={className} loading={loading} fetchPriority={fetchPriority} decoding={decoding} {...props} />
  }

  return (
    <picture>
      {avif !== src && <source srcSet={avif} type="image/avif" />}
      {webp !== src && <source srcSet={webp} type="image/webp" />}
      <img src={webp || src} alt={alt} className={className} loading={loading} fetchPriority={fetchPriority} decoding={decoding} {...props} />
    </picture>
  )
}
