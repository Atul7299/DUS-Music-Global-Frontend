import logo from '../assets/dus-studios-logo.png';

export default function BrandLogo({ variant = 'white', className = 'h-10 w-auto', alt = 'DUS STUDIOS LTD' }) {
  void variant;
  return (
    <img
      src={logo}
      alt={alt}
      className={`object-contain select-none ${className}`}
      decoding="async"
    />
  );
}
