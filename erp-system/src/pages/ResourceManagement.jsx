import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const ResourceManagement = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Mock data for resource management
  const [resources] = useState([
    { id: 1, category: 'IT Infrastructure', item: 'Computer Lab Equipment', allocated: '₹25L', utilized: '₹22L', status: 'Active' },
    { id: 2, category: 'Library', item: 'Books & Journals', allocated: '₹15L', utilized: '₹13L', status: 'Active' },
    { id: 3, category: 'Facilities', item: 'Maintenance Budget', allocated: '₹20L', utilized: '₹18L', status: 'Active' },
    { id: 4, category: 'Research', item: 'Lab Equipment', allocated: '₹35L', utilized: '₹28L', status: 'Active' },
    { id: 5, category: 'Sports', item: 'Equipment & Facilities', allocated: '₹8L', utilized: '₹6L', status: 'Underutilized' }
  ]);

  const [budget] = useState({
    total: '₹2.4Cr',
    allocated: '₹2.1Cr',
    remaining: '₹30L',
    departments: [
      { name: 'Computer Science', allocated: '₹45L', spent: '₹38L' },
      { name: 'Mechanical Engineering', allocated: '₹38L', spent: '₹35L' },
      { name: 'Business Administration', allocated: '₹52L', spent: '₹48L' },
      { name: 'Electrical Engineering', allocated: '₹35L', spent: '₹32L' }
    ]
  });

  const [activeTab, setActiveTab] = useState('overview');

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
              Resource Management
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
        {/* Budget Overview Cards */}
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
              {budget.total}
            </div>
            <div style={{
              fontSize: '0.875rem',
              color: '#374151',
              marginTop: '0.25rem'
            }}>
              Total Budget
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
              {budget.allocated}
            </div>
            <div style={{
              fontSize: '0.875rem',
              color: '#374151',
              marginTop: '0.25rem'
            }}>
              Allocated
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
              {budget.remaining}
            </div>
            <div style={{
              fontSize: '0.875rem',
              color: '#374151',
              marginTop: '0.25rem'
            }}>
              Remaining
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
              87.5%
            </div>
            <div style={{
              fontSize: '0.875rem',
              color: '#374151',
              marginTop: '0.25rem'
            }}>
              Utilization Rate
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
              onClick={() => setActiveTab('overview')}
              style={{
                padding: '1rem 2rem',
                border: 'none',
                backgroundColor: activeTab === 'overview' ? '#f9fafb' : 'white',
                borderBottom: activeTab === 'overview' ? '2px solid #4f46e5' : 'none',
                fontSize: '0.875rem',
                fontWeight: '500',
                color: activeTab === 'overview' ? '#4f46e5' : '#6b7280',
                cursor: 'pointer'
              }}
            >
              Resource Overview
            </button>
            <button
              onClick={() => setActiveTab('allocation')}
              style={{
                padding: '1rem 2rem',
                border: 'none',
                backgroundColor: activeTab === 'allocation' ? '#f9fafb' : 'white',
                borderBottom: activeTab === 'allocation' ? '2px solid #4f46e5' : 'none',
                fontSize: '0.875rem',
                fontWeight: '500',
                color: activeTab === 'allocation' ? '#4f46e5' : '#6b7280',
                cursor: 'pointer'
              }}
            >
              Budget Allocation
            </button>
            <button
              onClick={() => setActiveTab('procurement')}
              style={{
                padding: '1rem 2rem',
                border: 'none',
                backgroundColor: activeTab === 'procurement' ? '#f9fafb' : 'white',
                borderBottom: activeTab === 'procurement' ? '2px solid #4f46e5' : 'none',
                fontSize: '0.875rem',
                fontWeight: '500',
                color: activeTab === 'procurement' ? '#4f46e5' : '#6b7280',
                cursor: 'pointer'
              }}
            >
              Procurement
            </button>
          </div>

          <div style={{ padding: '2rem' }}>
            {activeTab === 'overview' && (
              <div>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '700',
                  color: '#111827',
                  marginBottom: '1.5rem'
                }}>
                  Resource Allocation & Utilization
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
                          Category
                        </th>
                        <th style={{
                          padding: '0.75rem 1.5rem',
                          textAlign: 'left',
                          fontSize: '0.875rem',
                          fontWeight: '600',
                          color: '#374151',
                          borderBottom: '1px solid #e5e7eb'
                        }}>
                          Resource Item
                        </th>
                        <th style={{
                          padding: '0.75rem 1.5rem',
                          textAlign: 'center',
                          fontSize: '0.875rem',
                          fontWeight: '600',
                          color: '#374151',
                          borderBottom: '1px solid #e5e7eb'
                        }}>
                          Allocated
                        </th>
                        <th style={{
                          padding: '0.75rem 1.5rem',
                          textAlign: 'center',
                          fontSize: '0.875rem',
                          fontWeight: '600',
                          color: '#374151',
                          borderBottom: '1px solid #e5e7eb'
                        }}>
                          Utilized
                        </th>
                        <th style={{
                          padding: '0.75rem 1.5rem',
                          textAlign: 'center',
                          fontSize: '0.875rem',
                          fontWeight: '600',
                          color: '#374151',
                          borderBottom: '1px solid #e5e7eb'
                        }}>
                          Utilization %
                        </th>
                        <th style={{
                          padding: '0.75rem 1.5rem',
                          textAlign: 'center',
                          fontSize: '0.875rem',
                          fontWeight: '600',
                          color: '#374151',
                          borderBottom: '1px solid #e5e7eb'
                        }}>
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {resources.map((resource, index) => {
                        const allocated = parseFloat(resource.allocated.replace('₹', '').replace('L', ''));
                        const utilized = parseFloat(resource.utilized.replace('₹', '').replace('L', ''));
                        const utilizationPercent = ((utilized / allocated) * 100).toFixed(1);

                        return (
                          <tr key={resource.id} style={{
                            borderBottom: index !== resources.length - 1 ? '1px solid #e5e7eb' : 'none'
                          }}>
                            <td style={{
                              padding: '1rem 1.5rem',
                              fontSize: '0.875rem',
                              color: '#111827',
                              fontWeight: '600'
                            }}>
                              {resource.category}
                            </td>
                            <td style={{
                              padding: '1rem 1.5rem',
                              fontSize: '0.875rem',
                              color: '#6b7280'
                            }}>
                              {resource.item}
                            </td>
                            <td style={{
                              padding: '1rem 1.5rem',
                              textAlign: 'center',
                              fontSize: '0.875rem',
                              color: '#111827'
                            }}>
                              {resource.allocated}
                            </td>
                            <td style={{
                              padding: '1rem 1.5rem',
                              textAlign: 'center',
                              fontSize: '0.875rem',
                              color: '#111827'
                            }}>
                              {resource.utilized}
                            </td>
                            <td style={{
                              padding: '1rem 1.5rem',
                              textAlign: 'center'
                            }}>
                              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                                <div style={{
                                  width: '60px',
                                  height: '6px',
                                  backgroundColor: '#e5e7eb',
                                  borderRadius: '3px'
                                }}>
                                  <div style={{
                                    width: `${utilizationPercent}%`,
                                    height: '100%',
                                    backgroundColor: utilizationPercent > 80 ? '#16a34a' : utilizationPercent > 60 ? '#d97706' : '#dc2626',
                                    borderRadius: '3px'
                                  }}></div>
                                </div>
                                <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>
                                  {utilizationPercent}%
                                </span>
                              </div>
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
                                backgroundColor: resource.status === 'Active' ? '#dcfce7' : '#fef3c7',
                                color: resource.status === 'Active' ? '#166534' : '#92400e'
                              }}>
                                {resource.status}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'allocation' && (
              <div>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '700',
                  color: '#111827',
                  marginBottom: '1.5rem'
                }}>
                  Department-wise Budget Allocation
                </h3>
                <div className="desktop-grid desktop-grid-2" style={{ gap: '2rem' }}>
                  {budget.departments.map((dept, index) => {
                    const allocated = parseFloat(dept.allocated.replace('₹', '').replace('L', ''));
                    const spent = parseFloat(dept.spent.replace('₹', '').replace('L', ''));
                    const remaining = allocated - spent;
                    const utilizationPercent = ((spent / allocated) * 100).toFixed(1);

                    return (
                      <div key={index} style={{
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
                          {dept.name}
                        </h4>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                          <div>
                            <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>Allocated</div>
                            <div style={{ fontSize: '1rem', fontWeight: '600', color: '#111827' }}>{dept.allocated}</div>
                          </div>
                          <div>
                            <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>Spent</div>
                            <div style={{ fontSize: '1rem', fontWeight: '600', color: '#111827' }}>{dept.spent}</div>
                          </div>
                          <div>
                            <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>Remaining</div>
                            <div style={{ fontSize: '1rem', fontWeight: '600', color: '#16a34a' }}>₹{remaining}L</div>
                          </div>
                          <div>
                            <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>Utilization</div>
                            <div style={{ fontSize: '1rem', fontWeight: '600', color: '#111827' }}>{utilizationPercent}%</div>
                          </div>
                        </div>
                        <div style={{
                          width: '100%',
                          height: '8px',
                          backgroundColor: '#e5e7eb',
                          borderRadius: '4px'
                        }}>
                          <div style={{
                            width: `${utilizationPercent}%`,
                            height: '100%',
                            backgroundColor: utilizationPercent > 80 ? '#dc2626' : utilizationPercent > 60 ? '#d97706' : '#16a34a',
                            borderRadius: '4px'
                          }}></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'procurement' && (
              <div>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '700',
                  color: '#111827',
                  marginBottom: '1.5rem'
                }}>
                  Procurement Management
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
                      Pending Approvals
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      <div style={{
                        backgroundColor: 'white',
                        padding: '1rem',
                        borderRadius: '0.5rem',
                        border: '1px solid #e5e7eb'
                      }}>
                        <div style={{ fontWeight: '600', color: '#111827', marginBottom: '0.5rem' }}>
                          New Computer Lab Equipment
                        </div>
                        <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }}>
                          Department: Computer Science | Amount: ₹8L
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <button style={{
                            backgroundColor: '#16a34a',
                            color: 'white',
                            padding: '0.25rem 0.75rem',
                            borderRadius: '0.25rem',
                            border: 'none',
                            fontSize: '0.75rem',
                            cursor: 'pointer'
                          }}>
                            Approve
                          </button>
                          <button style={{
                            backgroundColor: '#dc2626',
                            color: 'white',
                            padding: '0.25rem 0.75rem',
                            borderRadius: '0.25rem',
                            border: 'none',
                            fontSize: '0.75rem',
                            cursor: 'pointer'
                          }}>
                            Reject
                          </button>
                        </div>
                      </div>

                      <div style={{
                        backgroundColor: 'white',
                        padding: '1rem',
                        borderRadius: '0.5rem',
                        border: '1px solid #e5e7eb'
                      }}>
                        <div style={{ fontWeight: '600', color: '#111827', marginBottom: '0.5rem' }}>
                          Library Book Acquisition
                        </div>
                        <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }}>
                          Department: Library | Amount: ₹3L
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <button style={{
                            backgroundColor: '#16a34a',
                            color: 'white',
                            padding: '0.25rem 0.75rem',
                            borderRadius: '0.25rem',
                            border: 'none',
                            fontSize: '0.75rem',
                            cursor: 'pointer'
                          }}>
                            Approve
                          </button>
                          <button style={{
                            backgroundColor: '#dc2626',
                            color: 'white',
                            padding: '0.25rem 0.75rem',
                            borderRadius: '0.25rem',
                            border: 'none',
                            fontSize: '0.75rem',
                            cursor: 'pointer'
                          }}>
                            Reject
                          </button>
                        </div>
                      </div>
                    </div>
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
                      Procurement Guidelines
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
                          All procurements above ₹50K require approval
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
                          Competitive bidding for amounts above ₹2L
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
                          Vendor evaluation based on quality & cost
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
                          Annual procurement audit mandatory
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
            Resource Management Actions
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
              <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Budget Reallocation</div>
              <div style={{ fontSize: '0.75rem', opacity: 0.9 }}>Reallocate funds between departments</div>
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
              <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Resource Audit</div>
              <div style={{ fontSize: '0.75rem', opacity: 0.9 }}>Conduct comprehensive resource utilization audit</div>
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
              <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Procurement Planning</div>
              <div style={{ fontSize: '0.75rem', opacity: 0.9 }}>Plan upcoming procurement requirements</div>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ResourceManagement;