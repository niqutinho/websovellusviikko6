import {useState} from 'react';
import LoginForm from '../components/LoginForm';
import RegisterForm from '../components/RegisterForm';

const Login = () => {
  const [showLogin, setShowLogin] = useState(true);

  return (
    <section>
      {showLogin ? <LoginForm /> : <RegisterForm />}
      <button
        type="button"
        onClick={() => setShowLogin((currentShowLogin) => !currentShowLogin)}
      >
        {showLogin ? 'Create an account' : 'Back to login'}
      </button>
    </section>
  );
};

export default Login;
