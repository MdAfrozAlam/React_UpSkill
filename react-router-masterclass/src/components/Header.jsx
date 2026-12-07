import { Link } from 'react-router';
import Navigation from './Navigation';

function Header() {
  return (
    <header className="header">
      <Link to="/" className="logo">
        React Router Masterclass
      </Link>

      <Navigation></Navigation>

      <div className="header-actions">
        <Link to="/login" className="login-link">
          Login
        </Link>
      </div>
    </header>
  );
}

export default Header;