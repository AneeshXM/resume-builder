import { Link, useNavigate } from 'react-router-dom';
import { Sun, Moon, LogOut, User, FileText } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Button } from './Button';
import styles from './Header.module.css';

export function Header() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <Link to="/" className={styles.logo}>
          <FileText size={24} />
          <span>ResumeBuilder</span>
        </Link>
      </div>

      <nav className={styles.nav}>
        {user ? (
          <>
            <button 
              className={styles.iconButton}
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>

            <div className={styles.userMenu}>
              <div className={styles.userInfo}>
                <User size={18} />
                <span>{user.name}</span>
              </div>
              <Button 
                variant="ghost" 
                size="small"
                onClick={handleLogout}
              >
                <LogOut size={16} />
                Logout
              </Button>
            </div>
          </>
        ) : (
          <>
            <Link to="/login" className={styles.navLink}>Login</Link>
            <Link to="/register">
              <Button size="small">Sign Up</Button>
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}
