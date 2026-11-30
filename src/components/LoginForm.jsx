import {useState} from 'react';
import {useUserContext} from '../hooks/contextHooks';
import useForm from '../hooks/formHooks';

const initValues = {
  username: '',
  password: '',
};

const LoginForm = () => {
  const {handleLogin} = useUserContext();
  const [errorMessage, setErrorMessage] = useState('');

  const doLogin = async (inputs) => {
    setErrorMessage('');
    try {
      await handleLogin(inputs);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Login failed.',
      );
    }
  };

  const {inputs, handleInputChange, handleSubmit} = useForm(
    doLogin,
    initValues,
  );

  return (
    <>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="loginuser">Username</label>
          <input
            name="username"
            type="text"
            id="loginuser"
            value={inputs.username}
            onChange={handleInputChange}
            autoComplete="username"
            required
          />
        </div>
        <div>
          <label htmlFor="loginpassword">Password</label>
          <input
            name="password"
            type="password"
            id="loginpassword"
            value={inputs.password}
            onChange={handleInputChange}
            autoComplete="current-password"
            required
          />
        </div>
        {errorMessage && <p role="alert">{errorMessage}</p>}
        <button type="submit">Login</button>
      </form>
    </>
  );
};

export default LoginForm;
