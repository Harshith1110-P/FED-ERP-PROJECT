import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useAcademicData } from '../contexts/AcademicDataContext';
import { useNavigate } from 'react-router-dom';

const TeacherDashboard = () => {
  const { user, logout } = useAuth();
  const { academicData } = useAcademicData();
  const navigate = useNavigate();

  // Calculate revaluation statistics
  const revaluationRequests = academicData.revaluationRequests || [];
  const pendingRequests = revaluationRequests.filter(r => r.status === 'pending');
  const reviewedRequests = revaluationRequests.filter(r => r.status === 'reviewed');

  // Calculate average marks changes
  const marksChanges = reviewedRequests.filter(r => r.newMarks).map(r => ({
    old: r.currentMarks.external,
    new: r.newMarks.external
  }));

  const averageMarksChange = marksChanges.length > 0
    ? marksChanges.reduce((sum, change) => sum + (change.new - change.old), 0) / marksChanges.length
    : 0;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f3f4f6' }}>
      <nav style={{
        backgroundColor: 'white',
        boxShadow: 'var(--desktop-shadow)',
        borderBottom: '1px solid #e5e7eb',
        position: 'sticky',
        top: 0,
        zIndex: 50
      }}>
        <div className="desktop-container" style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          height: '5rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{
              width: '60px',
              height: '30px',
              backgroundColor: '#1e40af',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.75rem',
              fontWeight: 'bold',
              color: 'white'
            }}>
              KL
            </div>
            <h1 style={{
              fontSize: '1.25rem',
              fontWeight: '600',
              color: '#111827'
            }}>
              Teacher Dashboard
            </h1>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ color: '#374151' }}>Welcome, {user?.name}</span>
            <button
              onClick={handleLogout}
              style={{
                backgroundColor: '#dc2626',
                color: 'white',
                padding: '0.5rem 1rem',
                borderRadius: '0.375rem',
                fontSize: '0.875rem',
                fontWeight: '500',
                border: 'none',
                cursor: 'pointer'
              }}
              onMouseOver={(e) => e.target.style.backgroundColor = '#b91c1c'}
              onMouseOut={(e) => e.target.style.backgroundColor = '#dc2626'}
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="desktop-container" style={{
        padding: 'var(--desktop-content-padding) 0'
      }}>
        <div style={{ padding: '2rem 0' }}>
          <h2 style={{
            fontSize: '2rem',
            fontWeight: '700',
            color: '#111827',
            marginBottom: '2rem'
          }}>
            Teacher Portal
          </h2>
          <div className="desktop-grid desktop-grid-4" style={{
            gap: '2rem'
          }}>
            {/* Student Records */}
            <div style={{
              backgroundColor: 'white',
              borderRadius: '0.5rem',
              boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
              overflow: 'hidden'
            }}>
              <div style={{ padding: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{
                    flexShrink: 0,
                    width: '2.5rem',
                    height: '2.5rem',
                    backgroundColor: '#dbeafe',
                    borderRadius: '0.375rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <svg style={{ width: '1.5rem', height: '1.5rem', color: '#3b82f6' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div style={{ marginLeft: '1.25rem', flex: 1 }}>
                    <h3 style={{
                      fontSize: '1.125rem',
                      fontWeight: '600',
                      color: '#111827'
                    }}>
                      Student Records
                    </h3>
                    <p style={{
                      fontSize: '0.875rem',
                      color: '#6b7280',
                      marginTop: '0.25rem'
                    }}>
                      Manage Student Data
                    </p>
                  </div>
                </div>
              </div>
              <div style={{
                backgroundColor: '#f9fafb',
                padding: '1rem 1.25rem',
                borderTop: '1px solid #e5e7eb'
              }}>
                <button
                  onClick={() => navigate('/student-records')}
                  style={{
                    color: '#4f46e5',
                    fontWeight: '500',
                    fontSize: '0.875rem',
                    border: 'none',
                    background: 'none',
                    cursor: 'pointer'
                  }}
                >
                  View details →
                </button>
              </div>
            </div>

            {/* Grade Assignments */}
            <div style={{
              backgroundColor: 'white',
              borderRadius: '0.5rem',
              boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
              overflow: 'hidden'
            }}>
              <div style={{ padding: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{
                    flexShrink: 0,
                    width: '2.5rem',
                    height: '2.5rem',
                    backgroundColor: '#dcfce7',
                    borderRadius: '0.375rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <svg style={{ width: '1.5rem', height: '1.5rem', color: '#16a34a' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </div>
                  <div style={{ marginLeft: '1.25rem', flex: 1 }}>
                    <h3 style={{
                      fontSize: '1.125rem',
                      fontWeight: '600',
                      color: '#111827'
                    }}>
                      Grading
                    </h3>
                    <p style={{
                      fontSize: '0.875rem',
                      color: '#6b7280',
                      marginTop: '0.25rem'
                    }}>
                      Grade Assignments
                    </p>
                  </div>
                </div>
              </div>
              <div style={{
                backgroundColor: '#f9fafb',
                padding: '1rem 1.25rem',
                borderTop: '1px solid #e5e7eb'
              }}>
                <button
                  onClick={() => navigate('/grading')}
                  style={{
                    color: '#4f46e5',
                    fontWeight: '500',
                    fontSize: '0.875rem',
                    border: 'none',
                    background: 'none',
                    cursor: 'pointer'
                  }}
                >
                  View details →
                </button>
              </div>
            </div>

            {/* Class Scheduling */}
            <div style={{
              backgroundColor: 'white',
              borderRadius: '0.5rem',
              boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
              overflow: 'hidden'
            }}>
              <div style={{ padding: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{
                    flexShrink: 0,
                    width: '2.5rem',
                    height: '2.5rem',
                    backgroundColor: '#fef3c7',
                    borderRadius: '0.375rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <svg style={{ width: '1.5rem', height: '1.5rem', color: '#d97706' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div style={{ marginLeft: '1.25rem', flex: 1 }}>
                    <h3 style={{
                      fontSize: '1.125rem',
                      fontWeight: '600',
                      color: '#111827'
                    }}>
                      Scheduling
                    </h3>
                    <p style={{
                      fontSize: '0.875rem',
                      color: '#6b7280',
                      marginTop: '0.25rem'
                    }}>
                      Manage Class Schedule
                    </p>
                  </div>
                </div>
              </div>
              <div style={{
                backgroundColor: '#f9fafb',
                padding: '1rem 1.25rem',
                borderTop: '1px solid #e5e7eb'
              }}>
                <button
                  onClick={() => navigate('/class-schedule')}
                  style={{
                    color: '#4f46e5',
                    fontWeight: '500',
                    fontSize: '0.875rem',
                    border: 'none',
                    background: 'none',
                    cursor: 'pointer'
                  }}
                >
                  View details →
                </button>
              </div>
            </div>

            {/* Internal Marks */}
            <div style={{
              backgroundColor: 'white',
              borderRadius: '0.5rem',
              boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
              overflow: 'hidden'
            }}>
              <div style={{ padding: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{
                    flexShrink: 0,
                    width: '2.5rem',
                    height: '2.5rem',
                    backgroundColor: '#dbeafe',
                    borderRadius: '0.375rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <svg style={{ width: '1.5rem', height: '1.5rem', color: '#3b82f6' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </div>
                  <div style={{ marginLeft: '1.25rem', flex: 1 }}>
                    <h3 style={{
                      fontSize: '1.125rem',
                      fontWeight: '600',
                      color: '#111827'
                    }}>
                      Internal Marks
                    </h3>
                    <p style={{
                      fontSize: '0.875rem',
                      color: '#6b7280',
                      marginTop: '0.25rem'
                    }}>
                      Enter Student Internal Assessment
                    </p>
                  </div>
                </div>
              </div>
              <div style={{
                backgroundColor: '#f9fafb',
                padding: '1rem 1.25rem',
                borderTop: '1px solid #e5e7eb'
              }}>
                <button
                  onClick={() => navigate('/internal-marks')}
                  style={{
                    color: '#4f46e5',
                    fontWeight: '500',
                    fontSize: '0.875rem',
                    border: 'none',
                    background: 'none',
                    cursor: 'pointer'
                  }}
                >
                  View details →
                </button>
              </div>
            </div>

            {/* Revaluation Requests */}
            <div style={{
              backgroundColor: 'white',
              borderRadius: '0.5rem',
              boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
              overflow: 'hidden'
            }}>
              <div style={{ padding: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                  <div style={{
                    flexShrink: 0,
                    width: '2.5rem',
                    height: '2.5rem',
                    backgroundColor: '#fef3c7',
                    borderRadius: '0.375rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <svg style={{ width: '1.5rem', height: '1.5rem', color: '#d97706' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div style={{ marginLeft: '1.25rem', flex: 1 }}>
                    <h3 style={{
                      fontSize: '1.125rem',
                      fontWeight: '600',
                      color: '#111827'
                    }}>
                      Revaluation Requests
                    </h3>
                    <p style={{
                      fontSize: '0.875rem',
                      color: '#6b7280',
                      marginTop: '0.25rem'
                    }}>
                      Review & Process Student Revaluation Requests
                    </p>
                  </div>
                </div>

                {/* Marks Statistics */}
                <div style={{
                  backgroundColor: '#f9fafb',
                  borderRadius: '0.375rem',
                  padding: '1rem',
                  marginBottom: '1rem'
                }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{
                        fontSize: '1.25rem',
                        fontWeight: '700',
                        color: '#d97706'
                      }}>
                        {pendingRequests.length}
                      </div>
                      <div style={{
                        fontSize: '0.75rem',
                        color: '#6b7280'
                      }}>
                        Pending Reviews
                      </div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{
                        fontSize: '1.25rem',
                        fontWeight: '700',
                        color: averageMarksChange > 0 ? '#16a34a' : averageMarksChange < 0 ? '#dc2626' : '#6b7280'
                      }}>
                        {averageMarksChange > 0 ? '+' : ''}{averageMarksChange.toFixed(1)}
                      </div>
                      <div style={{
                        fontSize: '0.75rem',
                        color: '#6b7280'
                      }}>
                        Avg Marks Change
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recent Activity */}
                {reviewedRequests.length > 0 && (
                  <div style={{ marginBottom: '1rem' }}>
                    <div style={{
                      fontSize: '0.75rem',
                      fontWeight: '600',
                      color: '#374151',
                      marginBottom: '0.5rem'
                    }}>
                      Recent Reviews:
                    </div>
                    {reviewedRequests.slice(0, 2).map((request, index) => (
                      <div key={index} style={{
                        fontSize: '0.75rem',
                        color: '#6b7280',
                        marginBottom: '0.25rem'
                      }}>
                        {request.studentName.split(' ')[0]}: {request.currentMarks.external} → {request.newMarks?.external || request.currentMarks.external}
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div style={{
                backgroundColor: '#f9fafb',
                padding: '1rem 1.25rem',
                borderTop: '1px solid #e5e7eb'
              }}>
                <button
                  onClick={() => navigate('/revaluation-review')}
                  style={{
                    color: '#4f46e5',
                    fontWeight: '500',
                    fontSize: '0.875rem',
                    border: 'none',
                    background: 'none',
                    cursor: 'pointer'
                  }}
                >
                  View details →
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TeacherDashboard;