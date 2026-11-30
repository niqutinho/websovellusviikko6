import PropTypes from 'prop-types';
import {Navigate} from 'react-router';
import {useUserContext} from '../hooks/contextHooks';

const ProtectedRoute = ({children}) => {
  const {isInitializing, user} = useUserContext();

  if (isInitializing) {
    return <p>Loading user...</p>;
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return children;
};

ProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired,
};

export default ProtectedRoute;
