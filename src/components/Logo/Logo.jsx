/* eslint-disable react/prop-types */
const Logo = ({ className = '', markClassName = 'h-6 w-7', wordmark = true, inverted = false }) => (
  <span className={`inline-flex items-center gap-2.5 ${className}`}>
    <svg viewBox="0 0 30 26" className={markClassName} aria-hidden="true">
      <rect x="1" y="4" width="17" height="12" rx="3" transform="rotate(-7 1 4)" fill="#F5C24B" />
      <rect x="9" y="9" width="19" height="13" rx="3.5" transform="rotate(7 9 9)" fill="#2A59FF" />
    </svg>
    {wordmark && (
      <span
        className={`text-[1.3rem] font-extrabold leading-none tracking-[-0.045em] ${
          inverted ? 'text-white' : 'text-stone-900'
        }`}
      >
        BazzarBuddy
      </span>
    )}
  </span>
);

export default Logo;
