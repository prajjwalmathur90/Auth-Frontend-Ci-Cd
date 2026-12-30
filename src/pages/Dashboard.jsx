import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { getAuthErrorMessage, logOut } from '../lib/auth.js';

export default function Dashboard() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleLogout() {
    setError('');
    setIsSubmitting(true);
    try {
      await logOut();
      setUser(null);
      navigate('/login', { replace: true });
    } catch (requestError) {
      setError(getAuthErrorMessage(requestError));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="page-shell dashboard-shell">
      <section className="dashboard-card">
        <a className="brand" href="/" aria-label="Account Portal home">
          <span className="brand-mark">A</span>
          <span>Account Portal</span>
        </a>
        <div className="dashboard-content">
          <span className="eyebrow">YOUR DASHBOARD</span>
          <h1>Welcome{user?.get('email') ? `, ${user.get('email')}` : ''}!</h1>
          <p>You’re signed in and ready to go.</p>
          <div className="account-detail">
            <span className="detail-icon" aria-hidden="true">@</span>
            <div>
              <span className="detail-label">Signed in as</span>
              <strong>{user?.get('email') || user?.get('username')}</strong>
            </div>
          </div>
          {error && <p className="form-message error-message" role="alert">{error}</p>}
          <button
            className="secondary-button"
            disabled={isSubmitting}
            onClick={handleLogout}
            type="button"
          >
            {isSubmitting ? 'Signing out…' : 'Sign out'}
          </button>
        </div>
      </section>
    </main>
  );
}
