import logoWhite from '../assets/dus-logo-white.webp';
import logoDark from '../assets/dus-logo-dark.webp';

export default function BrandLogo({ variant = 'white', className = 'h-10 w-auto', alt = 'DUS Global Music' }) {
  const src = variant === 'dark' ? logoDark : logoWhite;
  return (
    <img
      src={src}
      alt={alt}
      className={`object-contain select-none ${className}`}
      decoding="async"
    />
  );
}
