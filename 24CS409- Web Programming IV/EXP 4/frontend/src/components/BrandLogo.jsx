export default function BrandLogo({ className = '', alt = 'QuickBite Official Logo' }) {
  return (
    <div className={`qb-logo-container ${className}`.trim()}>
      <img
        src="/quickbite-logo.webp"
        alt={alt}
        className="qb-logo-img"
      />
    </div>
  );
}
