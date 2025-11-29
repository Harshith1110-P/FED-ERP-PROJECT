import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const InstitutionalOperations = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Mock data for institutional operations
  const [departments] = useState([
    { id: 1, name: 'Computer Science', head: 'Dr. Sarah Johnson', students: 450, faculty: 25, budget: '₹45L' },
    { id: 2, name: 'Mechanical Engineering', head: 'Dr. Michael Chen', students: 380, faculty: 22, budget: '₹38L' },
    { id: 3, name: 'Business Administration', head: 'Dr. Emily Davis', students: 520, faculty: 30, budget: '₹52L' },
    { id: 4, name: 'Electrical Engineering', head: 'Dr. Robert Wilson', students: 320, faculty: 18, budget: '₹35L' }
  ]);

  const [facilities] = useState([
    { id: 1, name: 'Main Library', capacity: 500, utilization: '87%', status: 'Operational' },
    { id: 2, name: 'Computer Labs', capacity: 200, utilization: '92%', status: 'Operational' },
    { id: 3, name: 'Auditorium', capacity: 1000, utilization: '65%', status: 'Maintenance' },
    { id: 4, name: 'Sports Complex', capacity: 800, utilization: '78%', status: 'Operational' }
  ]);

  const [activeTab, setActiveTab] = useState('departments');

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
            <button
              onClick={() => navigate('/administrator-dashboard')}
              style={{
                color: '#4f46e5',
                fontSize: '0.875rem',
                fontWeight: '500',
                border: 'none',
                background: 'none',
                cursor: 'pointer'
              }}
            >
              ← Back to Dashboard
            </button>
            <h1 style={{
              fontSize: '1.25rem',
              fontWeight: '600',
              color: '#111827'
            }}>
              Institutional Operations
            </h1>
          </div>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span style={{ color: '#374151' }}>Welcome, {user?.name}</span>
          </div>
        </div>
      </nav>

      <main className="desktop-container" style={{
        padding: 'var(--desktop-content-padding) 0'
      }}>
        {/* Overview Cards */}
        <div className="desktop-grid desktop-grid-4" style={{
          gap: '2rem',
          marginBottom: '2rem'
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '0.5rem',
            boxShadow: 'var(--desktop-shadow)',
            padding: '1.5rem',
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: '2rem',
              fontWeight: '800',
              color: '#1e40af'
            }}>
              1,670
            </div>
            <div style={{
              fontSize: '0.875rem',
              color: '#374151',
              marginTop: '0.25rem'
            }}>
              Total Students
            </div>
          </div>

          <div style={{
            backgroundColor: 'white',
            borderRadius: '0.5rem',
            boxShadow: 'var(--desktop-shadow)',
            padding: '1.5rem',
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: '2rem',
              fontWeight: '800',
              color: '#16a34a'
            }}>
              95
            </div>
            <div style={{
              fontSize: '0.875rem',
              color: '#374151',
              marginTop: '0.25rem'
            }}>
              Faculty Members
            </div>
          </div>

          <div style={{
            backgroundColor: 'white',
            borderRadius: '0.5rem',
            boxShadow: 'var(--desktop-shadow)',
            padding: '1.5rem',
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: '2rem',
              fontWeight: '800',
              color: '#d97706'
            }}>
              ₹1.7Cr
            </div>
            <div style={{
              fontSize: '0.875rem',
              color: '#374151',
              marginTop: '0.25rem'
            }}>
              Annual Budget
            </div>
          </div>

          <div style={{
            backgroundColor: 'white',
            borderRadius: '0.5rem',
            boxShadow: 'var(--desktop-shadow)',
            padding: '1.5rem',
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: '2rem',
              fontWeight: '800',
              color: '#dc2626'
            }}>
              94.2%
            </div>
            <div style={{
              fontSize: '0.875rem',
              color: '#374151',
              marginTop: '0.25rem'
            }}>
              Operational Efficiency
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '0.5rem',
          boxShadow: 'var(--desktop-shadow)',
          marginBottom: '2rem'
        }}>
          <div style={{
            display: 'flex',
            borderBottom: '1px solid #e5e7eb'
          }}>
            <button
              onClick={() => setActiveTab('departments')}
              style={{
                padding: '1rem 2rem',
                border: 'none',
                backgroundColor: activeTab === 'departments' ? '#f9fafb' : 'white',
                borderBottom: activeTab === 'departments' ? '2px solid #4f46e5' : 'none',
                fontSize: '0.875rem',
                fontWeight: '500',
                color: activeTab === 'departments' ? '#4f46e5' : '#6b7280',
                cursor: 'pointer'
              }}
            >
              Department Overview
            </button>
            <button
              onClick={() => setActiveTab('facilities')}
              style={{
                padding: '1rem 2rem',
                border: 'none',
                backgroundColor: activeTab === 'facilities' ? '#f9fafb' : 'white',
                borderBottom: activeTab === 'facilities' ? '2px solid #4f46e5' : 'none',
                fontSize: '0.875rem',
                fontWeight: '500',
                color: activeTab === 'facilities' ? '#4f46e5' : '#6b7280',
                cursor: 'pointer'
              }}
            >
              Facilities Management
            </button>
            <button
              onClick={() => setActiveTab('policies')}
              style={{
                padding: '1rem 2rem',
                border: 'none',
                backgroundColor: activeTab === 'policies' ? '#f9fafb' : 'white',
                borderBottom: activeTab === 'policies' ? '2px solid #4f46e5' : 'none',
                fontSize: '0.875rem',
                fontWeight: '500',
                color: activeTab === 'policies' ? '#4f46e5' : '#6b7280',
                cursor: 'pointer'
              }}
            >
              Institutional Policies
            </button>
          </div>

          <div style={{ padding: '2rem' }}>
            {activeTab === 'departments' && (
              <div>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '700',
                  color: '#111827',
                  marginBottom: '1.5rem'
                }}>
                  Department Performance Overview
                </h3>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead style={{ backgroundColor: '#f9fafb' }}>
                      <tr>
                        <th style={{
                          padding: '0.75rem 1.5rem',
                          textAlign: 'left',
                          fontSize: '0.875rem',
                          fontWeight: '600',
                          color: '#374151',
                          borderBottom: '1px solid #e5e7eb'
                        }}>
                          Department
                        </th>
                        <th style={{
                          padding: '0.75rem 1.5rem',
                          textAlign: 'left',
                          fontSize: '0.875rem',
                          fontWeight: '600',
                          color: '#374151',
                          borderBottom: '1px solid #e5e7eb'
                        }}>
                          Head
                        </th>
                        <th style={{
                          padding: '0.75rem 1.5rem',
                          textAlign: 'center',
                          fontSize: '0.875rem',
                          fontWeight: '600',
                          color: '#374151',
                          borderBottom: '1px solid #e5e7eb'
                        }}>
                          Students
                        </th>
                        <th style={{
                          padding: '0.75rem 1.5rem',
                          textAlign: 'center',
                          fontSize: '0.875rem',
                          fontWeight: '600',
                          color: '#374151',
                          borderBottom: '1px solid #e5e7eb'
                        }}>
                          Faculty
                        </th>
                        <th style={{
                          padding: '0.75rem 1.5rem',
                          textAlign: 'center',
                          fontSize: '0.875rem',
                          fontWeight: '600',
                          color: '#374151',
                          borderBottom: '1px solid #e5e7eb'
                        }}>
                          Budget
                        </th>
                        <th style={{
                          padding: '0.75rem 1.5rem',
                          textAlign: 'center',
                          fontSize: '0.875rem',
                          fontWeight: '600',
                          color: '#374151',
                          borderBottom: '1px solid #e5e7eb'
                        }}>
                          Performance
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {departments.map((dept, index) => (
                        <tr key={dept.id} style={{
                          borderBottom: index !== departments.length - 1 ? '1px solid #e5e7eb' : 'none'
                        }}>
                          <td style={{
                            padding: '1rem 1.5rem',
                            fontSize: '0.875rem',
                            color: '#111827',
                            fontWeight: '600'
                          }}>
                            {dept.name}
                          </td>
                          <td style={{
                            padding: '1rem 1.5rem',
                            fontSize: '0.875rem',
                            color: '#6b7280'
                          }}>
                            {dept.head}
                          </td>
                          <td style={{
                            padding: '1rem 1.5rem',
                            textAlign: 'center',
                            fontSize: '0.875rem',
                            color: '#111827'
                          }}>
                            {dept.students}
                          </td>
                          <td style={{
                            padding: '1rem 1.5rem',
                            textAlign: 'center',
                            fontSize: '0.875rem',
                            color: '#111827'
                          }}>
                            {dept.faculty}
                          </td>
                          <td style={{
                            padding: '1rem 1.5rem',
                            textAlign: 'center',
                            fontSize: '0.875rem',
                            color: '#111827'
                          }}>
                            {dept.budget}
                          </td>
                          <td style={{
                            padding: '1rem 1.5rem',
                            textAlign: 'center'
                          }}>
                            <span style={{
                              padding: '0.25rem 0.5rem',
                              borderRadius: '0.25rem',
                              fontSize: '0.75rem',
                              fontWeight: '700',
                              backgroundColor: '#dcfce7',
                              color: '#166534'
                            }}>
                              Excellent
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'facilities' && (
              <div>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '700',
                  color: '#111827',
                  marginBottom: '1.5rem'
                }}>
                  Facilities Management & Utilization
                </h3>
                <div className="desktop-grid desktop-grid-2" style={{ gap: '2rem' }}>
                  {facilities.map((facility) => (
                    <div key={facility.id} style={{
                      backgroundColor: '#f9fafb',
                      borderRadius: '0.5rem',
                      padding: '1.5rem',
                      border: '1px solid #e5e7eb'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                        <h4 style={{
                          fontSize: '1rem',
                          fontWeight: '600',
                          color: '#111827',
                          margin: 0
                        }}>
                          {facility.name}
                        </h4>
                        <span style={{
                          padding: '0.25rem 0.5rem',
                          borderRadius: '0.25rem',
                          fontSize: '0.75rem',
                          fontWeight: '700',
                          backgroundColor: facility.status === 'Operational' ? '#dcfce7' : '#fef3c7',
                          color: facility.status === 'Operational' ? '#166534' : '#92400e'
                        }}>
                          {facility.status}
                        </span>
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                        <div>
                          <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>Capacity</div>
                          <div style={{ fontSize: '1rem', fontWeight: '600', color: '#111827' }}>{facility.capacity}</div>
                        </div>
                        <div>
                          <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>Utilization</div>
                          <div style={{ fontSize: '1rem', fontWeight: '600', color: '#111827' }}>{facility.utilization}</div>
                        </div>
                      </div>
                      <div style={{
                        width: '100%',
                        height: '0.5rem',
                        backgroundColor: '#e5e7eb',
                        borderRadius: '0.25rem'
                      }}>
                        <div style={{
                          width: facility.utilization,
                          height: '100%',
                          backgroundColor: facility.status === 'Operational' ? '#16a34a' : '#d97706',
                          borderRadius: '0.25rem'
                        }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'policies' && (
              <div>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '700',
                  color: '#111827',
                  marginBottom: '1.5rem'
                }}>
                  Institutional Policies & Guidelines
                </h3>
                <div className="desktop-grid desktop-grid-2" style={{ gap: '2rem' }}>
                  <div style={{
                    backgroundColor: '#f9fafb',
                    borderRadius: '0.5rem',
                    padding: '1.5rem',
                    border: '1px solid #e5e7eb'
                  }}>
                    <h4 style={{
                      fontSize: '1rem',
                      fontWeight: '600',
                      color: '#111827',
                      marginBottom: '1rem'
                    }}>
                      Academic Policies
                    </h4>
                    <ul style={{
                      listStyle: 'none',
                      padding: 0,
                      margin: 0
                    }}>
                      <li style={{
                        padding: '0.5rem 0',
                        borderBottom: '1px solid #e5e7eb',
                        display: 'flex',
                        alignItems: 'center'
                      }}>
                        <div style={{
                          width: '6px',
                          height: '6px',
                          backgroundColor: '#4f46e5',
                          borderRadius: '50%',
                          marginRight: '0.75rem',
                          flexShrink: 0
                        }}></div>
                        <span style={{ fontSize: '0.875rem', color: '#374151' }}>
                          Attendance requirements: Minimum 75%
                        </span>
                      </li>
                      <li style={{
                        padding: '0.5rem 0',
                        borderBottom: '1px solid #e5e7eb',
                        display: 'flex',
                        alignItems: 'center'
                      }}>
                        <div style={{
                          width: '6px',
                          height: '6px',
                          backgroundColor: '#4f46e5',
                          borderRadius: '50%',
                          marginRight: '0.75rem',
                          flexShrink: 0
                        }}></div>
                        <span style={{ fontSize: '0.875rem', color: '#374151' }}>
                          Grading scale: 10-point CGPA system
                        </span>
                      </li>
                      <li style={{
                        padding: '0.5rem 0',
                        display: 'flex',
                        alignItems: 'center'
                      }}>
                        <div style={{
                          width: '6px',
                          height: '6px',
                          backgroundColor: '#4f46e5',
                          borderRadius: '50%',
                          marginRight: '0.75rem',
                          flexShrink: 0
                        }}></div>
                        <span style={{ fontSize: '0.875rem', color: '#374151' }}>
                          Revaluation window: 7 days post-results
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div style={{
                    backgroundColor: '#f9fafb',
                    borderRadius: '0.5rem',
                    padding: '1.5rem',
                    border: '1px solid #e5e7eb'
                  }}>
                    <h4 style={{
                      fontSize: '1rem',
                      fontWeight: '600',
                      color: '#111827',
                      marginBottom: '1rem'
                    }}>
                      Administrative Policies
                    </h4>
                    <ul style={{
                      listStyle: 'none',
                      padding: 0,
                      margin: 0
                    }}>
                      <li style={{
                        padding: '0.5rem 0',
                        borderBottom: '1px solid #e5e7eb',
                        display: 'flex',
                        alignItems: 'center'
                      }}>
                        <div style={{
                          width: '6px',
                          height: '6px',
                          backgroundColor: '#16a34a',
                          borderRadius: '50%',
                          marginRight: '0.75rem',
                          flexShrink: 0
                        }}></div>
                        <span style={{ fontSize: '0.875rem', color: '#374151' }}>
                          Budget approval threshold: ₹1L
                        </span>
                      </li>
                      <li style={{
                        padding: '0.5rem 0',
                        borderBottom: '1px solid #e5e7eb',
                        display: 'flex',
                        alignItems: 'center'
                      }}>
                        <div style={{
                          width: '6px',
                          height: '6px',
                          backgroundColor: '#16a34a',
                          borderRadius: '50%',
                          marginRight: '0.75rem',
                          flexShrink: 0
                        }}></div>
                        <span style={{ fontSize: '0.875rem', color: '#374151' }}>
                          Facility maintenance schedule: Monthly
                        </span>
                      </li>
                      <li style={{
                        padding: '0.5rem 0',
                        display: 'flex',
                        alignItems: 'center'
                      }}>
                        <div style={{
                          width: '6px',
                          height: '6px',
                          backgroundColor: '#16a34a',
                          borderRadius: '50%',
                          marginRight: '0.75rem',
                          flexShrink: 0
                        }}></div>
                        <span style={{ fontSize: '0.875rem', color: '#374151' }}>
                          Annual performance reviews: Mandatory
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '0.5rem',
          boxShadow: 'var(--desktop-shadow)',
          padding: '2rem'
        }}>
          <h3 style={{
            fontSize: '1.25rem',
            fontWeight: '700',
            color: '#111827',
            marginBottom: '1.5rem'
          }}>
            Administrative Actions
          </h3>
          <div className="desktop-grid desktop-grid-3" style={{ gap: '1rem' }}>
            <button style={{
              backgroundColor: '#4f46e5',
              color: 'white',
              padding: '1rem',
              borderRadius: '0.5rem',
              border: 'none',
              fontSize: '0.875rem',
              fontWeight: '500',
              cursor: 'pointer',
              textAlign: 'left'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#4338ca'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#4f46e5'}
            >
              <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Generate Annual Report</div>
              <div style={{ fontSize: '0.75rem', opacity: 0.9 }}>Comprehensive institutional performance analysis</div>
            </button>

            <button style={{
              backgroundColor: '#16a34a',
              color: 'white',
              padding: '1rem',
              borderRadius: '0.5rem',
              border: 'none',
              fontSize: '0.875rem',
              fontWeight: '500',
              cursor: 'pointer',
              textAlign: 'left'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#15803d'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#16a34a'}
            >
              <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Budget Planning</div>
              <div style={{ fontSize: '0.75rem', opacity: 0.9 }}>Allocate resources for next academic year</div>
            </button>

            <button style={{
              backgroundColor: '#d97706',
              color: 'white',
              padding: '1rem',
              borderRadius: '0.5rem',
              border: 'none',
              fontSize: '0.875rem',
              fontWeight: '500',
              cursor: 'pointer',
              textAlign: 'left'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#b45309'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#d97706'}
            >
              <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Policy Updates</div>
              <div style={{ fontSize: '0.75rem', opacity: 0.9 }}>Review and update institutional guidelines</div>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default InstitutionalOperations;