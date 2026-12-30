import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Loader from '../Loader/Loader';

// eslint-disable-next-line react/prop-types
const GuestRoute = ({ children }) => {
  const { authenticated, bootLoading } = useAuth();
  const location = useLocation();

  if (bootLoading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <Loader className="h-8 w-8" />
      </div>
    );
  }

  if (authenticated) {
    const from = location.state?.from;
    const target = from ? `${from.pathname}${from.search || ''}` : '/dashboard';
    return <Navigate to={target} replace />;
  }

  return children;
};

export default GuestRoute;
