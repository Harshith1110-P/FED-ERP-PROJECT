import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const AdvancedReports = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Mock data for advanced reports
  const [reportData] = useState({
    enrollmentTrends: [
      { year: '2020', students: 1450 },
      { year: '2021', students: 1520 },
      { year: '2022', students: 1580 },
      { year: '2023', students: 1650 },
      { year: '2024', students: 1670 }
    ],
    departmentPerformance: [
      { department: 'Computer Science', avgGPA: 8.7, placementRate: 92, researchOutput: 45 },
      { department: 'Mechanical Engineering', avgGPA: 8.4, placementRate: 88, researchOutput: 38 },
      { department: 'Business Administration', avgGPA: 8.2, placementRate: 95, researchOutput: 28 },
      { department: 'Electrical Engineering', avgGPA: 8.5, placementRate: 90, researchOutput: 42 }
    ],
    financialMetrics: {
      revenue: '₹15.2Cr',
      expenditure: '₹12.8Cr',
      surplus: '₹2.4Cr',
      researchGrants: '₹3.5Cr'
    }
  });

  const [selectedReport, setSelectedReport] = useState('academic');
  const [dateRange, setDateRange] = useState('1year');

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
              Advanced Reports
            </h1>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              style={{
                padding: '0.5rem 1rem',
                border: '1px solid #d1d5db',
                borderRadius: '0.375rem',
                fontSize: '0.875rem',
                backgroundColor: 'white'
              }}
            >
              <option value="1month">Last Month</option>
              <option value="3months">Last 3 Months</option>
              <option value="6months">Last 6 Months</option>
              <option value="1year">Last Year</option>
              <option value="2years">Last 2 Years</option>
            </select>
            <span style={{ color: '#374151' }}>Welcome, {user?.name}</span>
          </div>
        </div>
      </nav>

      <main className="desktop-container" style={{
        padding: 'var(--desktop-content-padding) 0'
      }}>
        {/* Report Type Selection */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '0.5rem',
          boxShadow: 'var(--desktop-shadow)',
          padding: '2rem',
          marginBottom: '2rem'
        }}>
          <h2 style={{
            fontSize: '1.5rem',
            fontWeight: '700',
            color: '#111827',
            marginBottom: '1.5rem'
          }}>
            Select Report Type
          </h2>
          <div className="desktop-grid desktop-grid-4" style={{ gap: '1rem' }}>
            <button
              onClick={() => setSelectedReport('academic')}
              style={{
                padding: '1.5rem',
                border: selectedReport === 'academic' ? '2px solid #4f46e5' : '1px solid #e5e7eb',
                borderRadius: '0.5rem',
                backgroundColor: selectedReport === 'academic' ? '#f8fafc' : 'white',
                textAlign: 'left',
                cursor: 'pointer'
              }}
            >
              <div style={{
                fontSize: '1.125rem',
                fontWeight: '600',
                color: '#111827',
                marginBottom: '0.5rem'
              }}>
                📊 Academic Performance
              </div>
              <div style={{
                fontSize: '0.875rem',
                color: '#6b7280'
              }}>
                GPA trends, course completion rates, and academic metrics
              </div>
            </button>

            <button
              onClick={() => setSelectedReport('financial')}
              style={{
                padding: '1.5rem',
                border: selectedReport === 'financial' ? '2px solid #4f46e5' : '1px solid #e5e7eb',
                borderRadius: '0.5rem',
                backgroundColor: selectedReport === 'financial' ? '#f8fafc' : 'white',
                textAlign: 'left',
                cursor: 'pointer'
              }}
            >
              <div style={{
                fontSize: '1.125rem',
                fontWeight: '600',
                color: '#111827',
                marginBottom: '0.5rem'
              }}>
                💰 Financial Analysis
              </div>
              <div style={{
                fontSize: '0.875rem',
                color: '#6b7280'
              }}>
                Budget utilization, revenue streams, and cost analysis
              </div>
            </button>

            <button
              onClick={() => setSelectedReport('operational')}
              style={{
                padding: '1.5rem',
                border: selectedReport === 'operational' ? '2px solid #4f46e5' : '1px solid #e5e7eb',
                borderRadius: '0.5rem',
                backgroundColor: selectedReport === 'operational' ? '#f8fafc' : 'white',
                textAlign: 'left',
                cursor: 'pointer'
              }}
            >
              <div style={{
                fontSize: '1.125rem',
                fontWeight: '600',
                color: '#111827',
                marginBottom: '0.5rem'
              }}>
                ⚙️ Operational Metrics
              </div>
              <div style={{
                fontSize: '0.875rem',
                color: '#6b7280'
              }}>
                System performance, user engagement, and infrastructure stats
              </div>
            </button>

            <button
              onClick={() => setSelectedReport('strategic')}
              style={{
                padding: '1.5rem',
                border: selectedReport === 'strategic' ? '2px solid #4f46e5' : '1px solid #e5e7eb',
                borderRadius: '0.5rem',
                backgroundColor: selectedReport === 'strategic' ? '#f8fafc' : 'white',
                textAlign: 'left',
                cursor: 'pointer'
              }}
            >
              <div style={{
                fontSize: '1.125rem',
                fontWeight: '600',
                color: '#111827',
                marginBottom: '0.5rem'
              }}>
                🎯 Strategic Insights
              </div>
              <div style={{
                fontSize: '0.875rem',
                color: '#6b7280'
              }}>
                Long-term trends, predictive analytics, and strategic recommendations
              </div>
            </button>
          </div>
        </div>

        {/* Report Content */}
        {selectedReport === 'academic' && (
          <div className="desktop-grid desktop-grid-2" style={{ gap: '2rem' }}>
            {/* Enrollment Trends */}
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
                Enrollment Trends
              </h3>
              <div style={{ height: '200px', display: 'flex', alignItems: 'end', gap: '1rem', padding: '1rem 0' }}>
                {reportData.enrollmentTrends.map((data, index) => (
                  <div key={index} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{
                      height: `${(data.students / 1700) * 150}px`,
                      width: '100%',
                      backgroundColor: '#4f46e5',
                      borderRadius: '4px 4px 0 0',
                      marginBottom: '0.5rem'
                    }}></div>
                    <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>{data.year}</div>
                    <div style={{ fontSize: '0.875rem', fontWeight: '600', color: '#111827' }}>{data.students}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Department Performance */}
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
                Department Performance Metrics
              </h3>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead style={{ backgroundColor: '#f9fafb' }}>
                    <tr>
                      <th style={{
                        padding: '0.75rem 1rem',
                        textAlign: 'left',
                        fontSize: '0.875rem',
                        fontWeight: '600',
                        color: '#374151',
                        borderBottom: '1px solid #e5e7eb'
                      }}>
                        Department
                      </th>
                      <th style={{
                        padding: '0.75rem 1rem',
                        textAlign: 'center',
                        fontSize: '0.875rem',
                        fontWeight: '600',
                        color: '#374151',
                        borderBottom: '1px solid #e5e7eb'
                      }}>
                        Avg GPA
                      </th>
                      <th style={{
                        padding: '0.75rem 1rem',
                        textAlign: 'center',
                        fontSize: '0.875rem',
                        fontWeight: '600',
                        color: '#374151',
                        borderBottom: '1px solid #e5e7eb'
                      }}>
                        Placement %
                      </th>
                      <th style={{
                        padding: '0.75rem 1rem',
                        textAlign: 'center',
                        fontSize: '0.875rem',
                        fontWeight: '600',
                        color: '#374151',
                        borderBottom: '1px solid #e5e7eb'
                      }}>
                        Research Output
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {reportData.departmentPerformance.map((dept, index) => (
                      <tr key={index} style={{
                        borderBottom: index !== reportData.departmentPerformance.length - 1 ? '1px solid #e5e7eb' : 'none'
                      }}>
                        <td style={{
                          padding: '1rem',
                          fontSize: '0.875rem',
                          color: '#111827',
                          fontWeight: '600'
                        }}>
                          {dept.department}
                        </td>
                        <td style={{
                          padding: '1rem',
                          textAlign: 'center',
                          fontSize: '0.875rem',
                          color: '#111827'
                        }}>
                          {dept.avgGPA}
                        </td>
                        <td style={{
                          padding: '1rem',
                          textAlign: 'center',
                          fontSize: '0.875rem',
                          color: '#111827'
                        }}>
                          {dept.placementRate}%
                        </td>
                        <td style={{
                          padding: '1rem',
                          textAlign: 'center',
                          fontSize: '0.875rem',
                          color: '#111827'
                        }}>
                          {dept.researchOutput}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {selectedReport === 'financial' && (
          <div className="desktop-grid desktop-grid-2" style={{ gap: '2rem' }}>
            {/* Financial Overview */}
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
                Financial Overview
              </h3>
              <div className="desktop-grid desktop-grid-2" style={{ gap: '1.5rem' }}>
                <div style={{
                  backgroundColor: '#dbeafe',
                  padding: '1.5rem',
                  borderRadius: '0.5rem',
                  textAlign: 'center'
                }}>
                  <div style={{
                    fontSize: '1.5rem',
                    fontWeight: '800',
                    color: '#1e40af',
                    marginBottom: '0.5rem'
                  }}>
                    {reportData.financialMetrics.revenue}
                  </div>
                  <div style={{
                    fontSize: '0.875rem',
                    color: '#374151'
                  }}>
                    Annual Revenue
                  </div>
                </div>

                <div style={{
                  backgroundColor: '#dcfce7',
                  padding: '1.5rem',
                  borderRadius: '0.5rem',
                  textAlign: 'center'
                }}>
                  <div style={{
                    fontSize: '1.5rem',
                    fontWeight: '800',
                    color: '#166534',
                    marginBottom: '0.5rem'
                  }}>
                    {reportData.financialMetrics.expenditure}
                  </div>
                  <div style={{
                    fontSize: '0.875rem',
                    color: '#374151'
                  }}>
                    Total Expenditure
                  </div>
                </div>

                <div style={{
                  backgroundColor: '#fef3c7',
                  padding: '1.5rem',
                  borderRadius: '0.5rem',
                  textAlign: 'center'
                }}>
                  <div style={{
                    fontSize: '1.5rem',
                    fontWeight: '800',
                    color: '#92400e',
                    marginBottom: '0.5rem'
                  }}>
                    {reportData.financialMetrics.surplus}
                  </div>
                  <div style={{
                    fontSize: '0.875rem',
                    color: '#374151'
                  }}>
                    Net Surplus
                  </div>
                </div>

                <div style={{
                  backgroundColor: '#fce7f3',
                  padding: '1.5rem',
                  borderRadius: '0.5rem',
                  textAlign: 'center'
                }}>
                  <div style={{
                    fontSize: '1.5rem',
                    fontWeight: '800',
                    color: '#be185d',
                    marginBottom: '0.5rem'
                  }}>
                    {reportData.financialMetrics.researchGrants}
                  </div>
                  <div style={{
                    fontSize: '0.875rem',
                    color: '#374151'
                  }}>
                    Research Grants
                  </div>
                </div>
              </div>
            </div>

            {/* Budget Breakdown */}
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
                Budget Allocation Breakdown
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.875rem', color: '#374151' }}>Academic Programs</span>
                  <span style={{ fontSize: '0.875rem', fontWeight: '600', color: '#111827' }}>45%</span>
                </div>
                <div style={{
                  width: '100%',
                  height: '8px',
                  backgroundColor: '#e5e7eb',
                  borderRadius: '4px'
                }}>
                  <div style={{
                    width: '45%',
                    height: '100%',
                    backgroundColor: '#4f46e5',
                    borderRadius: '4px'
                  }}></div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.875rem', color: '#374151' }}>Infrastructure</span>
                  <span style={{ fontSize: '0.875rem', fontWeight: '600', color: '#111827' }}>25%</span>
                </div>
                <div style={{
                  width: '100%',
                  height: '8px',
                  backgroundColor: '#e5e7eb',
                  borderRadius: '4px'
                }}>
                  <div style={{
                    width: '25%',
                    height: '100%',
                    backgroundColor: '#16a34a',
                    borderRadius: '4px'
                  }}></div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.875rem', color: '#374151' }}>Research & Development</span>
                  <span style={{ fontSize: '0.875rem', fontWeight: '600', color: '#111827' }}>20%</span>
                </div>
                <div style={{
                  width: '100%',
                  height: '8px',
                  backgroundColor: '#e5e7eb',
                  borderRadius: '4px'
                }}>
                  <div style={{
                    width: '20%',
                    height: '100%',
                    backgroundColor: '#d97706',
                    borderRadius: '4px'
                  }}></div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.875rem', color: '#374151' }}>Administration</span>
                  <span style={{ fontSize: '0.875rem', fontWeight: '600', color: '#111827' }}>10%</span>
                </div>
                <div style={{
                  width: '100%',
                  height: '8px',
                  backgroundColor: '#e5e7eb',
                  borderRadius: '4px'
                }}>
                  <div style={{
                    width: '10%',
                    height: '100%',
                    backgroundColor: '#dc2626',
                    borderRadius: '4px'
                  }}></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {selectedReport === 'operational' && (
          <div className="desktop-grid desktop-grid-3" style={{ gap: '2rem' }}>
            <div style={{
              backgroundColor: 'white',
              borderRadius: '0.5rem',
              boxShadow: 'var(--desktop-shadow)',
              padding: '2rem',
              textAlign: 'center'
            }}>
              <div style={{
                fontSize: '3rem',
                fontWeight: '800',
                color: '#1e40af',
                marginBottom: '1rem'
              }}>
                99.9%
              </div>
              <div style={{
                fontSize: '1rem',
                fontWeight: '600',
                color: '#111827',
                marginBottom: '0.5rem'
              }}>
                System Uptime
              </div>
              <div style={{
                fontSize: '0.875rem',
                color: '#6b7280'
              }}>
                Last 30 days
              </div>
            </div>

            <div style={{
              backgroundColor: 'white',
              borderRadius: '0.5rem',
              boxShadow: 'var(--desktop-shadow)',
              padding: '2rem',
              textAlign: 'center'
            }}>
              <div style={{
                fontSize: '3rem',
                fontWeight: '800',
                color: '#16a34a',
                marginBottom: '1rem'
              }}>
                245ms
              </div>
              <div style={{
                fontSize: '1rem',
                fontWeight: '600',
                color: '#111827',
                marginBottom: '0.5rem'
              }}>
                Avg Response Time
              </div>
              <div style={{
                fontSize: '0.875rem',
                color: '#6b7280'
              }}>
                System performance
              </div>
            </div>

            <div style={{
              backgroundColor: 'white',
              borderRadius: '0.5rem',
              boxShadow: 'var(--desktop-shadow)',
              padding: '2rem',
              textAlign: 'center'
            }}>
              <div style={{
                fontSize: '3rem',
                fontWeight: '800',
                color: '#d97706',
                marginBottom: '1rem'
              }}>
              94.2%
              </div>
              <div style={{
                fontSize: '1rem',
                fontWeight: '600',
                color: '#111827',
                marginBottom: '0.5rem'
              }}>
                User Satisfaction
              </div>
              <div style={{
                fontSize: '0.875rem',
                color: '#6b7280'
              }}>
                Based on surveys
              </div>
            </div>
          </div>
        )}

        {selectedReport === 'strategic' && (
          <div className="desktop-grid desktop-grid-2" style={{ gap: '2rem' }}>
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
                Strategic Recommendations
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{
                  backgroundColor: '#f0f9ff',
                  border: '1px solid #0ea5e9',
                  borderRadius: '0.5rem',
                  padding: '1rem'
                }}>
                  <div style={{ fontWeight: '600', color: '#0c4a6e', marginBottom: '0.5rem' }}>
                    📈 Expand Computer Science Program
                  </div>
                  <div style={{ fontSize: '0.875rem', color: '#374151' }}>
                    High demand and excellent placement rates suggest expanding enrollment capacity by 25%.
                  </div>
                </div>

                <div style={{
                  backgroundColor: '#f0fdf4',
                  border: '1px solid #22c55e',
                  borderRadius: '0.5rem',
                  padding: '1rem'
                }}>
                  <div style={{ fontWeight: '600', color: '#166534', marginBottom: '0.5rem' }}>
                    🔬 Increase Research Funding
                  </div>
                  <div style={{ fontSize: '0.875rem', color: '#374151' }}>
                    Research output has grown 40% with current funding. Additional ₹2Cr could accelerate innovation.
                  </div>
                </div>

                <div style={{
                  backgroundColor: '#fefce8',
                  border: '1px solid #eab308',
                  borderRadius: '0.5rem',
                  padding: '1rem'
                }}>
                  <div style={{ fontWeight: '600', color: '#92400e', marginBottom: '0.5rem' }}>
                    🏢 Upgrade Infrastructure
                  </div>
                  <div style={{ fontSize: '0.875rem', color: '#374151' }}>
                    Facility utilization at 87% indicates need for expansion. Consider new academic block.
                  </div>
                </div>
              </div>
            </div>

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
                5-Year Growth Projections
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.875rem', color: '#374151' }}>Student Enrollment</span>
                  <span style={{ fontSize: '0.875rem', fontWeight: '600', color: '#16a34a' }}>↑ 15%</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.875rem', color: '#374151' }}>Faculty Strength</span>
                  <span style={{ fontSize: '0.875rem', fontWeight: '600', color: '#16a34a' }}>↑ 12%</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.875rem', color: '#374151' }}>Research Publications</span>
                  <span style={{ fontSize: '0.875rem', fontWeight: '600', color: '#16a34a' }}>↑ 25%</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.875rem', color: '#374151' }}>Placement Rate</span>
                  <span style={{ fontSize: '0.875rem', fontWeight: '600', color: '#16a34a' }}>↑ 8%</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.875rem', color: '#374151' }}>Annual Revenue</span>
                  <span style={{ fontSize: '0.875rem', fontWeight: '600', color: '#16a34a' }}>↑ 20%</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Export Options */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '0.5rem',
          boxShadow: 'var(--desktop-shadow)',
          padding: '2rem',
          marginTop: '2rem'
        }}>
          <h3 style={{
            fontSize: '1.25rem',
            fontWeight: '700',
            color: '#111827',
            marginBottom: '1.5rem'
          }}>
            Export Report
          </h3>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button style={{
              backgroundColor: '#4f46e5',
              color: 'white',
              padding: '0.75rem 1.5rem',
              borderRadius: '0.375rem',
              border: 'none',
              fontSize: '0.875rem',
              fontWeight: '500',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#4338ca'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#4f46e5'}
            >
              📊 Export as PDF
            </button>
            <button style={{
              backgroundColor: '#16a34a',
              color: 'white',
              padding: '0.75rem 1.5rem',
              borderRadius: '0.375rem',
              border: 'none',
              fontSize: '0.875rem',
              fontWeight: '500',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#15803d'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#16a34a'}
            >
              📈 Export as Excel
            </button>
            <button style={{
              backgroundColor: '#d97706',
              color: 'white',
              padding: '0.75rem 1.5rem',
              borderRadius: '0.375rem',
              border: 'none',
              fontSize: '0.875rem',
              fontWeight: '500',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#b45309'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#d97706'}
            >
              📧 Email Report
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdvancedReports;