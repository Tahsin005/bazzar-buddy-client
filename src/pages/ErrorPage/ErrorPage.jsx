import { Link } from 'react-router-dom';
import Logo from '../../components/Logo/Logo';

const ErrorPage = () => {
  return (
    <div className="animate-page-in flex flex-col items-center px-6 py-16 text-center sm:py-24">
      <Logo />
      <p className="eyebrow mt-8">404 — Page not found</p>
      <h1 className="display-title mt-3 !text-[2.5rem] sm:!text-[3.5rem]">
        This page wandered off.
      </h1>
      <p className="mt-4 max-w-md text-[15px] leading-relaxed text-stone-600">
        The page you&apos;re looking for doesn&apos;t exist or ran into an unexpected problem.
        The rest of the marketplace is still open, though.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link to="/" className="btn-primary px-6">
          Go back home
        </Link>
        <Link to="/products" className="btn-secondary px-6">
          Browse products
        </Link>
      </div>
    </div>
  );
};

export default ErrorPage;
