import { Link } from 'react-router-dom';
import { FiArrowRight, FiHeart, FiRepeat, FiShield } from 'react-icons/fi';
import aboutUs from '../../assets/aboutUs.jpeg';

const values = [
  {
    icon: FiHeart,
    title: 'Kept human',
    text: 'Real people listing real things. No bots, no drop-shippers, no mystery warehouses.',
  },
  {
    icon: FiRepeat,
    title: 'Made for reuse',
    text: 'Everything here already exists. We just help it find its next owner.',
  },
  {
    icon: FiShield,
    title: 'Simple and safe',
    text: 'Verified accounts, balance checkout, and a clear record of every transaction.',
  },
];

const About = () => {
  return (
    <section className="container-page animate-page-in pt-8 sm:pt-12">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="max-w-xl">
          <p className="eyebrow">About us</p>
          <h1 className="display-title mt-3 !text-[2.5rem] sm:!text-[3.5rem] lg:!text-[4rem]">
            Who we are & what we do
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-stone-700">
            <strong className="font-bold text-stone-900">BazzarBuddy</strong> is your friendly
            corner of the internet for buying and selling pre-loved goods — a simple, calm platform
            that makes online shopping efficient and enjoyable.
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-stone-600">
            Our mission is to help you shop smarter, not harder. We keep listings curated, accounts
            verified, and money movements transparent so you can focus on the finds.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/products" className="btn-primary px-6">
              Browse products
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/contact" className="btn-secondary px-6">
              Contact us
            </Link>
          </div>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -right-4 -top-4 h-full w-full rounded-[2rem] border border-stone-200"
          />
          <div className="relative overflow-hidden rounded-[2rem] border border-stone-200/80 bg-white shadow-card">
            <img
              className="aspect-[4/3] w-full object-cover"
              src={aboutUs}
              alt="People connecting through BazzarBuddy"
            />
          </div>
        </div>
      </div>

      <div className="mt-20 grid gap-5 sm:grid-cols-3">
        {values.map(({ icon: Icon, title, text }) => (
          <div key={title} className="card-surface p-6">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sun-soft text-stone-900">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-5 text-base font-bold tracking-[-0.01em] text-stone-900">{title}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default About;
