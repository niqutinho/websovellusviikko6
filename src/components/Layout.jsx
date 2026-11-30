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
      <header className="mb-8 flex flex-wrap items-center justify-between gap-6">
        <h1 className="m-0 text-3xl font-bold">My App</h1>
        <nav aria-label="Main navigation">
          <ul className="m-0 flex list-none gap-4 p-0 *:text-blue-700 *:hover:text-blue-900">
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
