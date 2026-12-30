import { Link } from 'react-router-dom';

const ErrorPage = () => {
  return (
    <div className="animate-page-in flex min-h-screen flex-col items-center justify-center bg-[#FAF9F6] px-6 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-stone-500">Error</p>
      <h1 className="mt-3 text-5xl font-semibold tracking-tight text-stone-900">Something went wrong</h1>
      <p className="mt-4 max-w-md text-base text-stone-600">
        The page you&apos;re looking for doesn&apos;t exist or ran into an unexpected problem.
      </p>
      <Link to="/" className="btn-primary mt-8 px-6">
        Go back home
      </Link>
    </div>
  );
};

export default ErrorPage;
