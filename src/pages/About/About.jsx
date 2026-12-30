import { Link } from 'react-router-dom';
import aboutUs from '../../assets/aboutUs.jpeg';

const About = () => {
  return (
    <section className="container-page animate-page-in pt-8 sm:pt-12">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500">About us</p>
          <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-stone-900 sm:text-4xl lg:text-5xl">
            Who we are &amp; what we do
          </h1>
          <p className="mt-5 text-base leading-relaxed text-stone-600 sm:text-lg">
            Welcome to <strong className="font-semibold text-stone-900">BazzarBuddy</strong> — your
            destination to buy, sell, and discover great products. We connect buyers and sellers on a
            simple, friendly platform that makes online shopping efficient and enjoyable.
          </p>
          <p className="mt-4 text-base leading-relaxed text-stone-600">
            Our mission is to help you shop smarter, not harder, by curating the best-rated products
            for your needs.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/products" className="btn-primary px-6">
              Browse products
            </Link>
            <Link to="/contact" className="btn-secondary px-6">
              Contact us
            </Link>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
          <img
            className="aspect-[4/3] w-full object-cover"
            src={aboutUs}
            alt="People connecting through BazzarBuddy"
          />
        </div>
      </div>
    </section>
  );
};

export default About;
