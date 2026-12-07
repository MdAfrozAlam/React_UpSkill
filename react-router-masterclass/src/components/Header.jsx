import { Link } from 'react-router';
import Navigation from './Navigation';
import { useAuth } from '../context/useAuth.js';

function Header() {
   const {logout,  isAuthenticated } = useAuth();
   const handleLogout = () => {
    // Implement your logout logic here
    console.log('Logout clicked');
    logout();
  }
  return (
    <header className="header">
      <Link to="/" className="logo">
        React Router Masterclass
      </Link>

      <Navigation></Navigation>

      <div className="header-actions">
        {isAuthenticated ? (
          <Link to="/login" className="logout-link" onClick={handleLogout}>
            Logout
          </Link>
        ) : (
          <Link to="/login" className="login-link">
            Login
          </Link>
        )}
      </div>
    </header>
  );
}

export default Header;