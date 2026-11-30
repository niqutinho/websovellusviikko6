import {useState} from 'react';
import {useUser} from '../hooks/apiHooks';
import useForm from '../hooks/formHooks';

const initValues = {
  username: '',
  email: '',
  password: '',
};

const RegisterForm = () => {
  const {postUser} = useUser();
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const doRegister = async (inputs) => {
    setErrorMessage('');
    setSuccessMessage('');
    try {
      await postUser(inputs);
      setSuccessMessage('Registration successful. You can now log in.');
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Registration failed.',
      );
    }
  };

  const {inputs, handleInputChange, handleSubmit} = useForm(
    doRegister,
    initValues,
  );

  return (
    <>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="registeruser">Username</label>
          <input
            name="username"
            type="text"
            id="registeruser"
            value={inputs.username}
            onChange={handleInputChange}
            autoComplete="username"
            required
          />
        </div>
        <div>
          <label htmlFor="registeremail">Email</label>
          <input
            name="email"
            type="email"
            id="registeremail"
            value={inputs.email}
            onChange={handleInputChange}
            autoComplete="email"
            required
          />
        </div>
        <div>
          <label htmlFor="registerpassword">Password</label>
          <input
            name="password"
            type="password"
            id="registerpassword"
            value={inputs.password}
            onChange={handleInputChange}
            autoComplete="new-password"
            required
          />
        </div>
        {errorMessage && <p role="alert">{errorMessage}</p>}
        {successMessage && <p role="status">{successMessage}</p>}
        <button type="submit">Register</button>
      </form>
    </>
  );
};

export default RegisterForm;
