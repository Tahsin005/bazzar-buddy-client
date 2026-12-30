import { isAuthenticated } from '../../utils/authCheck'
import { Navigate } from 'react-router-dom';

// eslint-disable-next-line react/prop-types
const ProtectedRoute = ({ children }) => {
  let { user } = isAuthenticated();
  return user ? children : <Navigate to={'/login'}></Navigate>;
}

export default ProtectedRoute
