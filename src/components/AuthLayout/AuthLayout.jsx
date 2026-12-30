/* eslint-disable react/prop-types */
import { FiCheck } from 'react-icons/fi';
import Logo from '../Logo/Logo';

const perks = [
  'Check out instantly from your balance',
  'Track purchases, sales, and deposits',
  'Every account verified by email',
];

const AuthLayout = ({ eyebrow, title, description, children, footer }) => (
  <section className="container-page animate-page-in py-8 sm:py-12">
    <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-stone-200/80 bg-white shadow-card lg:grid-cols-[0.85fr_1.15fr]">
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-stone-900 p-10 text-white lg:flex">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-brand/45 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-sun/20 blur-3xl"
        />

        <div className="relative">
          <Logo inverted />
        </div>

        <div className="relative py-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-sun">
            The friendly marketplace
          </p>
          <p className="mt-4 font-display text-[2.4rem] font-medium leading-[1.08] tracking-[-0.02em]">
            Good things deserve a second home.
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-stone-300">
            Buy and sell pre-loved goods with a balance that is easy to top up and easy to track.
          </p>
        </div>

        <ul className="relative space-y-2.5 text-sm text-stone-200">
          {perks.map((perk) => (
            <li key={perk} className="flex items-start gap-2.5">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/10">
                <FiCheck className="h-3 w-3 text-sun" aria-hidden="true" />
              </span>
              {perk}
            </li>
          ))}
        </ul>
      </aside>

      <div className="p-6 sm:p-10">
        <div className="mx-auto w-full max-w-md">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 className={`page-title ${eyebrow ? 'mt-2' : ''}`}>{title}</h1>
          {description && (
            <p className="mt-2.5 text-[15px] leading-relaxed text-stone-600">{description}</p>
          )}
          <div className="mt-7">{children}</div>
          {footer && (
            <div className="mt-7 border-t border-stone-100 pt-5 text-center text-sm text-stone-600">
              {footer}
            </div>
          )}
        </div>
      </div>
    </div>
  </section>
);

export default AuthLayout;
