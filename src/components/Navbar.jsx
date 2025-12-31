import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav>
        <div>
            <Link to="/" className="nav-brand">UserMn</Link>
        </div>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        {user ? (
          <>
            {user.role === 'admin' && (
              <Link to="/admin" className="nav-link">Admin</Link>
            )}
            <Link to="/profile" className="nav-link">Profile</Link>
            <button onClick={handleLogout} className="danger" style={{ marginLeft: '1.5rem', padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-link">Login</Link>
            <Link to="/signup" className="nav-link">Signup</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
