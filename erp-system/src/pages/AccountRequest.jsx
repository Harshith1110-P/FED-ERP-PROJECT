import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addAccount, emailExists } from '../utils/registeredAccounts';
import { useAuth } from '../contexts/AuthContext';

const AccountRequest = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    role: '',
    department: '',
    studentId: '',
    employeeId: '',
    password: '',
    confirmPassword: '',
    reason: '',
    contactNumber: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleRoleChange = (e) => {
    const role = e.target.value;
    setFormData(prev => ({
      ...prev,
      role,
      // Reset IDs when role changes
      studentId: role === 'student' ? prev.studentId : '',
      employeeId: role !== 'student' ? prev.employeeId : ''
    }));
  };

  const validatePassword = (password) => {
    // Password must be at least 8 characters long
    if (password.length < 8) {
      return 'Password must be at least 8 characters long';
    }

    // Must contain at least one uppercase letter
    if (!/[A-Z]/.test(password)) {
      return 'Password must contain at least one uppercase letter';
    }

    // Must contain at least one lowercase letter
    if (!/[a-z]/.test(password)) {
      return 'Password must contain at least one lowercase letter';
    }

    // Must contain at least one number
    if (!/\d/.test(password)) {
      return 'Password must contain at least one number';
    }

    // Must contain at least one special character
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
      return 'Password must contain at least one special character';
    }

    return null; // Password is valid
  };

  const validateForm = () => {
    if (!formData.fullName || !formData.email || !formData.role || !formData.password || !formData.confirmPassword || !formData.reason) {
      setError('Please fill in all required fields');
      return false;
    }

    if (formData.role === 'student' && !formData.studentId) {
      setError('Student ID is required for student accounts');
      return false;
    }

    if (formData.role !== 'student' && !formData.employeeId) {
      setError('Employee ID is required for faculty/admin accounts');
      return false;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address');
      return false;
    }

    // University email validation
    if (!formData.email.includes('@klu.edu')) {
      setError('Please use a valid KL University email address (@klu.edu)');
      return false;
    }

    // Check if email already exists
    if (emailExists(formData.email)) {
      setError('This email address is already registered. Please use a different email or contact administrator.');
      return false;
    }

    // Password validation
    const passwordError = validatePassword(formData.password);
    if (passwordError) {
      setError(passwordError);
      return false;
    }

    // Password confirmation validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match. Please confirm your password.');
      return false;
    }

    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!validateForm()) {
      return;
    }

    try {
      // Create the account data
      const accountData = {
        email: formData.email,
        password: formData.password,
        role: formData.role,
        name: formData.fullName,
        department: formData.department,
        ...(formData.role === 'student' && { studentId: formData.studentId, year: '1st Year' }),
        ...(formData.role !== 'student' && {
          employeeId: formData.employeeId,
          designation: formData.role === 'teacher' ? 'Lecturer' : 'Administrator'
        })
      };

      // Add the account to the system
      const newAccount = addAccount(accountData);
      console.log('Account Created:', newAccount);

      // Log the user in automatically
      const userData = {
        id: newAccount.id,
        email: newAccount.email,
        role: newAccount.role,
        name: newAccount.name,
        ...newAccount // Include additional account details
      };

      login(userData);

      // Show success message and redirect
      setSubmitted(true);

      // Redirect to dashboard after showing success message
      setTimeout(() => {
        navigate(`/${formData.role}-dashboard`);
      }, 2000);

    } catch (error) {
      console.error('Error creating account:', error);
      setError('An error occurred while creating your account. Please try again.');
    }
  };

  if (submitted) {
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
          padding: '3rem',
          textAlign: 'center'
        }}>
          <div style={{
            width: '4rem',
            height: '4rem',
            backgroundColor: '#10b981',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.5rem',
            color: 'white',
            fontSize: '2rem'
          }}>
            ✓
          </div>
          <h2 style={{
            fontSize: '1.875rem',
            fontWeight: '700',
            color: '#111827',
            marginBottom: '1rem'
          }}>
            Account Created Successfully!
          </h2>
          <p style={{
            color: '#6b7280',
            marginBottom: '2rem',
            lineHeight: '1.6'
          }}>
            Welcome to KL University ERP System! Your account has been created and you are being
            automatically logged in. You will be redirected to your dashboard in a moment.
          </p>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem',
            color: '#059669',
            fontSize: '0.875rem',
            fontWeight: '500'
          }}>
            <div style={{
              width: '1rem',
              height: '1rem',
              border: '2px solid #059669',
              borderTop: '2px solid transparent',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite'
            }}></div>
            Redirecting to dashboard...
          </div>
          <style>{`
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `}</style>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, var(--gray-50) 0%, var(--gray-100) 100%)',
      padding: 'var(--desktop-content-padding)'
    }}>
      <div style={{
        maxWidth: '42rem',
        margin: '0 auto'
      }}>
        {/* Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '3rem'
        }}>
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
          <h1 style={{
            fontSize: '2.5rem',
            fontWeight: '800',
            color: '#111827',
            marginBottom: '0.5rem'
          }}>
            Account Access Request
          </h1>
          <p style={{
            fontSize: '1.1rem',
            color: '#6b7280',
            fontWeight: '500'
          }}>
            KL University ERP System
          </p>
          <p style={{
            fontSize: '0.95rem',
            color: '#059669',
            fontWeight: '600',
            marginTop: '0.5rem'
          }}>
            🔐 Request Access to University Systems
          </p>
          <p style={{
            fontSize: '0.875rem',
            color: '#9ca3af',
            marginTop: '1rem',
            maxWidth: '500px',
            marginLeft: 'auto',
            marginRight: 'auto',
            lineHeight: '1.5'
          }}>
            Fill out this form to request access to the KL University ERP system.
            Your request will be reviewed by system administrators within 2-3 business days.
          </p>
        </div>

        {/* Form */}
        <div className="card" style={{
          padding: '2.5rem'
        }}>
          <form onSubmit={handleSubmit}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '1.5rem'
            }}>
              {/* Full Name */}
              <div className="form-group">
                <label className="form-label" style={{ display: 'block', marginBottom: '0.5rem' }}>
                  Full Name *
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="Enter your full name"
                  required
                />
              </div>

              {/* Email */}
              <div className="form-group">
                <label className="form-label" style={{ display: 'block', marginBottom: '0.5rem' }}>
                  University Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="your.name@klu.edu"
                  required
                />
                <small style={{ color: '#6b7280', fontSize: '0.75rem', marginTop: '0.25rem', display: 'block' }}>
                  Must be a valid KL University email address
                </small>
              </div>

              {/* Role */}
              <div className="form-group">
                <label className="form-label" style={{ display: 'block', marginBottom: '0.5rem' }}>
                  Requested Role *
                </label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleRoleChange}
                  className="form-select"
                  required
                >
                  <option value="">Select your role</option>
                  <option value="student">Student</option>
                  <option value="teacher">Teacher/Faculty</option>
                  <option value="admin">Administrator</option>
                </select>
              </div>

              {/* Department */}
              <div className="form-group">
                <label className="form-label" style={{ display: 'block', marginBottom: '0.5rem' }}>
                  Department *
                </label>
                <select
                  name="department"
                  value={formData.department}
                  onChange={handleInputChange}
                  className="form-select"
                  required
                >
                  <option value="">Select department</option>
                  <option value="Computer Science">Computer Science</option>
                  <option value="Electrical Engineering">Electrical Engineering</option>
                  <option value="Mechanical Engineering">Mechanical Engineering</option>
                  <option value="Civil Engineering">Civil Engineering</option>
                  <option value="Information Technology">Information Technology</option>
                  <option value="Business Administration">Business Administration</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Student ID (conditional) */}
              {formData.role === 'student' && (
                <div className="form-group">
                  <label className="form-label" style={{ display: 'block', marginBottom: '0.5rem' }}>
                    Student ID *
                  </label>
                  <input
                    type="text"
                    name="studentId"
                    value={formData.studentId}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="e.g., STU2024001"
                    required
                  />
                </div>
              )}

              {/* Employee ID (conditional) */}
              {formData.role !== 'student' && formData.role !== '' && (
                <div className="form-group">
                  <label className="form-label" style={{ display: 'block', marginBottom: '0.5rem' }}>
                    Employee ID *
                  </label>
                  <input
                    type="text"
                    name="employeeId"
                    value={formData.employeeId}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="e.g., TCH2024001 or ADM2024001"
                    required
                  />
                </div>
              )}

              {/* Password */}
              <div className="form-group">
                <label className="form-label" style={{ display: 'block', marginBottom: '0.5rem' }}>
                  Password *
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="Create a strong password"
                  required
                />
                <small style={{ color: '#6b7280', fontSize: '0.75rem', marginTop: '0.25rem', display: 'block' }}>
                  Must be 8+ characters with uppercase, lowercase, number, and special character
                </small>
              </div>

              {/* Confirm Password */}
              <div className="form-group">
                <label className="form-label" style={{ display: 'block', marginBottom: '0.5rem' }}>
                  Confirm Password *
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="Confirm your password"
                  required
                />
              </div>

              {/* Contact Number */}
              <div className="form-group">
                <label className="form-label" style={{ display: 'block', marginBottom: '0.5rem' }}>
                  Contact Number
                </label>
                <input
                  type="tel"
                  name="contactNumber"
                  value={formData.contactNumber}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>
            </div>

            {/* Reason */}
            <div className="form-group" style={{ marginTop: '1.5rem' }}>
              <label className="form-label" style={{ display: 'block', marginBottom: '0.5rem' }}>
                Reason for Access *
              </label>
              <textarea
                name="reason"
                value={formData.reason}
                onChange={handleInputChange}
                className="form-input"
                placeholder="Please explain why you need access to the ERP system..."
                style={{
                  minHeight: '100px',
                  resize: 'vertical',
                  padding: '0.75rem'
                }}
                required
              />
            </div>

            {/* Error Message */}
            {error && (
              <div style={{
                color: '#dc2626',
                fontSize: '0.875rem',
                textAlign: 'center',
                marginTop: '1rem',
                padding: '0.75rem',
                backgroundColor: '#fef2f2',
                borderRadius: '0.375rem',
                border: '1px solid #fecaca'
              }}>
                {error}
              </div>
            )}

            {/* Submit Button */}
            <div style={{ marginTop: '2rem' }}>
              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%' }}
              >
                Submit Account Request
              </button>
            </div>
          </form>

          {/* Back to Login */}
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <button
              onClick={() => navigate('/login')}
              style={{
                color: '#4f46e5',
                textDecoration: 'none',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: '0.875rem',
                fontWeight: '500'
              }}
            >
              ← Back to Login
            </button>
          </div>
        </div>

        {/* Footer Info */}
        <div style={{
          textAlign: 'center',
          marginTop: '2rem',
          padding: '1.5rem',
          backgroundColor: '#f8fafc',
          borderRadius: '0.5rem',
          border: '1px solid #e5e7eb'
        }}>
          <h3 style={{
            fontSize: '1rem',
            fontWeight: '600',
            color: '#374151',
            marginBottom: '0.5rem'
          }}>
            Instant Account Creation
          </h3>
          <div style={{
            fontSize: '0.875rem',
            color: '#6b7280',
            lineHeight: '1.5'
          }}>
            <p style={{ margin: '0.5rem 0' }}>
              ✅ Your account is created instantly upon form submission
            </p>
            <p style={{ margin: '0.5rem 0' }}>
              ✅ Automatic login with your chosen credentials
            </p>
            <p style={{ margin: '0.5rem 0' }}>
              ✅ Immediate access to your role-specific dashboard
            </p>
            <p style={{ margin: '0.5rem 0', color: '#059669', fontWeight: '500' }}>
              🚀 No waiting period - start using the ERP system right away!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountRequest;