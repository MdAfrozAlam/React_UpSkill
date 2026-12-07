import { useState } from 'react';
import { useLocation, useNavigate,Navigate } from 'react-router';


import { useAuth } from '../context/useAuth';

function Login() {
  const [email, setEmail] = useState('');

  const { login, isAuthenticated } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!email.trim()) {
      return;
    }

    login(email.trim());

    const from = location.state?.from;

    const destination = from
      ? `${from.pathname}${from.search}${from.hash}`
      : '/dashboard';

    navigate(destination, { replace: true });
  };

  if (isAuthenticated) {
    return (
      <Navigate to="/dashboard" replace />
    );
  }

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit} className="login-form">
        <h2>Login</h2>

        <label>Email Address</label>

        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter your email"
          required
        />

        <button type="submit">
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;