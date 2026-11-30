import {useEffect} from 'react';
import {Link, Outlet} from 'react-router';
import {useUserContext} from '../hooks/contextHooks';

const Layout = () => {
  const {authError, handleAutoLogin, isInitializing, user} = useUserContext();

  useEffect(() => {
    handleAutoLogin();
  }, [handleAutoLogin]);

  return (
    <>
      <header className="app-header">
        <h1>My App</h1>
        <nav aria-label="Main navigation">
          <ul className="navigation-list">
            <li>
              <Link to="/">Home</Link>
            </li>
            {!isInitializing &&
              (user ? (
                <>
                  <li>
                    <Link to="/profile">Profile</Link>
                  </li>
                  <li>
                    <Link to="/upload">Upload</Link>
                  </li>
                  <li>
                    <Link to="/logout">Logout</Link>
                  </li>
                </>
              ) : (
                <li>
                  <Link to="/login">Login</Link>
                </li>
              ))}
          </ul>
        </nav>
      </header>
      <main>
        {authError && <p role="alert">{authError}</p>}
        <Outlet />
      </main>
    </>
  );
};

export default Layout;
