import {useCallback, useRef, useState} from 'react';
import {useLocation, useNavigate} from 'react-router';
import {useAuthentication, useUser} from '../hooks/apiHooks';
import {UserContext} from './UserContextValue';

const UserProvider = ({children}) => {
  const [user, setUser] = useState(null);
  const [isInitializing, setIsInitializing] = useState(true);
  const [authError, setAuthError] = useState('');
  const autoLoginStarted = useRef(false);
  const {postLogin} = useAuthentication();
  const {getUserByToken} = useUser();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogin = useCallback(
    async (credentials) => {
      const loginResult = await postLogin(credentials);
      if (!loginResult.token) {
        throw new Error('The login response did not include a token.');
      }

      const userResult = await getUserByToken(loginResult.token);
      localStorage.setItem('token', loginResult.token);
      setUser(userResult.user ?? userResult);
      setAuthError('');
      navigate('/', {replace: true});
    },
    [getUserByToken, navigate, postLogin],
  );

  const handleLogout = useCallback(() => {
    localStorage.removeItem('token');
    setUser(null);
    setAuthError('');
    navigate('/', {replace: true});
  }, [navigate]);

  const handleAutoLogin = useCallback(async () => {
    if (autoLoginStarted.current) {
      return;
    }
    autoLoginStarted.current = true;

    try {
      const token = localStorage.getItem('token');
      if (token) {
        const userResult = await getUserByToken(token);
        setUser(userResult.user ?? userResult);
        setAuthError('');
        navigate(location.pathname, {replace: true});
      }
    } catch (error) {
      setAuthError(
        error instanceof Error ? error.message : 'Could not restore session.',
      );
    } finally {
      setIsInitializing(false);
    }
  }, [getUserByToken, location.pathname, navigate]);

  const contextValue = {
    user,
    isInitializing,
    authError,
    handleLogin,
    handleLogout,
    handleAutoLogin,
  };

  return (
    <UserContext.Provider value={contextValue}>
      {children}
    </UserContext.Provider>
  );
};

export {UserProvider};
