import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { findAccount } from '../utils/registeredAccounts';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState(import.meta.env.VITE_DEFAULT_ROLE || '');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Check if all fields are filled
    if (!email || !password || !role) {
      setError('Please fill in all fields and select a role');
      return;
    }

    // Find account in registered accounts
    const account = findAccount(email, password);

    if (!account) {
      setError('Invalid email or password. Please contact administrator for account access.');
      return;
    }

    // Check if the selected role matches the account role
    if (account.role !== role) {
      setError(`This account is registered as a ${account.role}, not ${role}. Please select the correct role.`);
      return;
    }

    // Successful login
    const userData = {
      id: account.id,
      email: account.email,
      role: account.role,
      name: account.name,
      ...account // Include additional account details
    };

    login(userData);
    navigate(`/${role}-dashboard`);
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, var(--gray-50) 0%, var(--gray-100) 100%)',
      padding: 'var(--desktop-content-padding)'
    }}>
      <div className="card" style={{
        maxWidth: '32rem',
        width: '100%',
        padding: '3rem'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            marginBottom: '2rem'
          }}>
            <div style={{
              width: '200px',
              height: '100px',
              backgroundColor: '#1e40af',
              borderRadius: '12px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1.5rem',
              fontSize: '2rem',
              fontWeight: 'bold',
              color: 'white',
              boxShadow: '0 10px 25px rgba(30, 64, 175, 0.3)'
            }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>KL</div>
              <div style={{ fontSize: '1.2rem', fontWeight: 'normal' }}>University</div>
            </div>
            <div style={{
              width: '300px',
              height: '3px',
              backgroundColor: '#4f46e5',
              marginBottom: '1.5rem',
              borderRadius: '2px'
            }}></div>
          </div>
          <h2 style={{
            fontSize: '2.5rem',
            fontWeight: '800',
            color: '#111827',
            marginBottom: '0.5rem'
          }}>
            Sign in to your account
          </h2>
          <p style={{
            fontSize: '1.1rem',
            marginTop: '0.5rem',
            color: '#6b7280',
            fontWeight: '500'
          }}>
            KL University ERP System
          </p>
          <p style={{
            fontSize: '0.95rem',
            marginTop: '0.5rem',
            color: '#059669',
            fontWeight: '600'
          }}>
            🔐 Authorized Access Only
          </p>
          <p style={{
            fontSize: '0.875rem',
            marginTop: '0.5rem',
            color: '#9ca3af',
            textAlign: 'center',
            maxWidth: '300px'
          }}>
            Only registered accounts can access this system. Contact administrator for account registration.
          </p>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="role" className="form-label">
              Role
            </label>
            <select
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="form-select"
            >
              <option value="" disabled>Select a role</option>
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
              <option value="admin">Admin</option>
              <option value="administrator">Administrator</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="email-address" className="form-label">
              Email address
            </label>
            <input
              id="email-address"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="form-input"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="form-input"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && (
            <div style={{
              color: '#dc2626',
              fontSize: '0.875rem',
              textAlign: 'center',
              marginBottom: '1rem'
            }}>
              {error}
            </div>
          )}

          <div>
            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%' }}
            >
              Sign in
            </button>
          </div>
        </form>
        <div style={{
          textAlign: 'center',
          marginTop: '2rem',
          padding: '1.5rem',
          backgroundColor: '#f8fafc',
          borderRadius: '0.5rem',
          border: '1px solid #e5e7eb'
        }}>
          <p style={{
            fontSize: '0.875rem',
            color: '#6b7280',
            margin: '0 0 1rem 0'
          }}>
            <strong>Need Account Access?</strong>
          </p>
          <button
            onClick={() => navigate('/account-request')}
            style={{
              backgroundColor: '#059669',
              color: 'white',
              padding: '0.5rem 1.5rem',
              borderRadius: '0.375rem',
              fontSize: '0.875rem',
              fontWeight: '500',
              border: 'none',
              cursor: 'pointer',
              marginRight: '0.5rem'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#047857'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#059669'}
          >
            Request Account Access
          </button>
          <p style={{
            fontSize: '0.75rem',
            color: '#9ca3af',
            margin: '0.5rem 0 0 0'
          }}>
            Or contact your system administrator directly
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;