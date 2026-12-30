import { Navigate, useLocation } from 'react-router-dom';
import { isAuthenticated } from '../../utils/authCheck';

// eslint-disable-next-line react/prop-types
const GuestRoute = ({ children }) => {
  const location = useLocation();
  const { user } = isAuthenticated();

  return user ? <Navigate to="/" replace state={{ from: location }} /> : children;
};

export default GuestRoute;
