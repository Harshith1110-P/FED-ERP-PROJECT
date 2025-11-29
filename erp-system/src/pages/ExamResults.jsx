import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useAcademicData } from '../contexts/AcademicDataContext';
import { useNavigate } from 'react-router-dom';

const ExamResults = () => {
  const { user } = useAuth();
  const { academicData, addRevaluationRequest } = useAcademicData();
  const navigate = useNavigate();

  const examResults = academicData.examResults;

  const [activeTab, setActiveTab] = useState('internals');
  const [showRevaluationModal, setShowRevaluationModal] = useState(false);
  const revaluationRequests = academicData.revaluationRequests;
  const [selectedSubjects, setSelectedSubjects] = useState([]);
  const [revaluationReason, setRevaluationReason] = useState('');

  const calculateSGPA = () => {
    const gradePoints = { 'A': 10, 'A-': 9, 'B+': 8, 'B': 7, 'B-': 6, 'C+': 5, 'C': 4, 'F': 0 };
    let totalPoints = 0;
    let totalCredits = 0;

    examResults.externals.forEach(subject => {
      const credits = 3; // Assuming 3 credits per subject
      const points = gradePoints[subject.grade] || 0;
      totalPoints += points * credits;
      totalCredits += credits;
    });

    return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : '0.00';
  };

  const handleRevaluationRequest = () => {
    if (selectedSubjects.length === 0 || !revaluationReason.trim()) {
      alert('Please select at least one subject and provide a reason for revaluation.');
      return;
    }

    // Create revaluation requests using the context
    selectedSubjects.forEach(subjectCode => {
      const requestData = {
        id: Date.now() + Math.random(), // Simple ID generation
        studentId: '2021001', // In real app, get from user context
        studentName: user?.name || 'Student',
        subjectCode: subjectCode,
        subjectName: examResults.externals.find(s => s.code === subjectCode)?.subject,
        currentMarks: examResults.externals.find(s => s.code === subjectCode)?.externalMarks,
        requestedDate: new Date().toISOString().split('T')[0],
        reason: revaluationReason,
        status: 'pending'
      };

      addRevaluationRequest(requestData);
    });

    setShowRevaluationModal(false);
    setSelectedSubjects([]);
    setRevaluationReason('');

    alert('Revaluation request submitted successfully! You will be notified of the results.');
  };

  const handleSubjectSelection = (subjectCode) => {
    setSelectedSubjects(prev =>
      prev.includes(subjectCode)
        ? prev.filter(code => code !== subjectCode)
        : [...prev, subjectCode]
    );
  };

  const getGradeColor = (grade) => {
    switch (grade) {
      case 'A': return '#16a34a';
      case 'A-': return '#15803d';
      case 'B+': return '#d97706';
      case 'B': return '#92400e';
      case 'B-': return '#78350f';
      case 'C+': return '#dc2626';
      case 'C': return '#b91c1c';
      case 'F': return '#991b1b';
      default: return '#6b7280';
    }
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
            <button
              onClick={() => navigate('/student-dashboard')}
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
              Exam Results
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
        {/* Semester Overview */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '0.5rem',
          boxShadow: 'var(--desktop-shadow)',
          padding: '2rem',
          marginBottom: '2rem'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h2 style={{
              fontSize: '2rem',
              fontWeight: '800',
              color: '#111827',
              marginBottom: '0.5rem'
            }}>
              {examResults.semester} Results
            </h2>
            <p style={{
              fontSize: '1.125rem',
              color: '#6b7280'
            }}>
              Academic Performance Overview
            </p>
          </div>

          <div className="desktop-grid desktop-grid-4" style={{
            gap: '2rem'
          }}>
            <div style={{
              backgroundColor: '#dbeafe',
              padding: '1.5rem',
              borderRadius: '0.5rem',
              textAlign: 'center'
            }}>
              <div style={{
                fontSize: '2rem',
                fontWeight: '800',
                color: '#1e40af'
              }}>
                {calculateSGPA()}
              </div>
              <div style={{
                fontSize: '0.875rem',
                color: '#374151',
                marginTop: '0.25rem'
              }}>
                SGPA
              </div>
            </div>
            <div style={{
              backgroundColor: '#dcfce7',
              padding: '1.5rem',
              borderRadius: '0.5rem',
              textAlign: 'center'
            }}>
              <div style={{
                fontSize: '2rem',
                fontWeight: '800',
                color: '#166534'
              }}>
                {examResults.externals.filter(e => e.status === 'Pass').length}
              </div>
              <div style={{
                fontSize: '0.875rem',
                color: '#374151',
                marginTop: '0.25rem'
              }}>
                Passed Subjects
              </div>
            </div>
            <div style={{
              backgroundColor: '#fef3c7',
              padding: '1.5rem',
              borderRadius: '0.5rem',
              textAlign: 'center'
            }}>
              <div style={{
                fontSize: '2rem',
                fontWeight: '800',
                color: '#92400e'
              }}>
                {examResults.externals.filter(e => e.grade.startsWith('A')).length}
              </div>
              <div style={{
                fontSize: '0.875rem',
                color: '#374151',
                marginTop: '0.25rem'
              }}>
                A Grades
              </div>
            </div>
            <div style={{
              backgroundColor: '#fce7f3',
              padding: '1.5rem',
              borderRadius: '0.5rem',
              textAlign: 'center'
            }}>
              <div style={{
                fontSize: '2rem',
                fontWeight: '800',
                color: '#be185d'
              }}>
                {examResults.externals.length}
              </div>
              <div style={{
                fontSize: '0.875rem',
                color: '#374151',
                marginTop: '0.25rem'
              }}>
                Total Subjects
              </div>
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
              onClick={() => setActiveTab('internals')}
              style={{
                flex: 1,
                padding: '1rem 2rem',
                border: 'none',
                backgroundColor: activeTab === 'internals' ? '#4f46e5' : 'transparent',
                color: activeTab === 'internals' ? 'white' : '#6b7280',
                fontSize: '0.875rem',
                fontWeight: '600',
                cursor: 'pointer',
                borderRadius: activeTab === 'internals' ? '0.5rem 0.5rem 0 0' : '0'
              }}
            >
              Internal Assessment
            </button>
            <button
              onClick={() => setActiveTab('externals')}
              style={{
                flex: 1,
                padding: '1rem 2rem',
                border: 'none',
                backgroundColor: activeTab === 'externals' ? '#4f46e5' : 'transparent',
                color: activeTab === 'externals' ? 'white' : '#6b7280',
                fontSize: '0.875rem',
                fontWeight: '600',
                cursor: 'pointer',
                borderRadius: activeTab === 'externals' ? '0.5rem 0.5rem 0 0' : '0'
              }}
            >
              External Examination
            </button>
          </div>

          {/* Internal Assessment Tab */}
          {activeTab === 'internals' && (
            <div style={{ padding: '2rem' }}>
              <h3 style={{
                fontSize: '1.25rem',
                fontWeight: '700',
                color: '#111827',
                marginBottom: '1.5rem'
              }}>
                Internal Assessment Results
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
                        Subject
                      </th>
                      <th style={{
                        padding: '0.75rem 1rem',
                        textAlign: 'center',
                        fontSize: '0.875rem',
                        fontWeight: '600',
                        color: '#374151',
                        borderBottom: '1px solid #e5e7eb'
                      }}>
                        Internal 1
                      </th>
                      <th style={{
                        padding: '0.75rem 1rem',
                        textAlign: 'center',
                        fontSize: '0.875rem',
                        fontWeight: '600',
                        color: '#374151',
                        borderBottom: '1px solid #e5e7eb'
                      }}>
                        Internal 2
                      </th>
                      <th style={{
                        padding: '0.75rem 1rem',
                        textAlign: 'center',
                        fontSize: '0.875rem',
                        fontWeight: '600',
                        color: '#374151',
                        borderBottom: '1px solid #e5e7eb'
                      }}>
                        Assignment
                      </th>
                      <th style={{
                        padding: '0.75rem 1rem',
                        textAlign: 'center',
                        fontSize: '0.875rem',
                        fontWeight: '600',
                        color: '#374151',
                        borderBottom: '1px solid #e5e7eb'
                      }}>
                        Total
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {examResults.internals.map((subject, index) => (
                      <tr key={index} style={{
                        borderBottom: index !== examResults.internals.length - 1 ? '1px solid #e5e7eb' : 'none'
                      }}>
                        <td style={{
                          padding: '1rem',
                          fontSize: '0.875rem',
                          color: '#111827'
                        }}>
                          <div>
                            <div style={{ fontWeight: '600' }}>{subject.code}</div>
                            <div style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.25rem' }}>
                              {subject.subject}
                            </div>
                          </div>
                        </td>
                        <td style={{
                          padding: '1rem',
                          textAlign: 'center',
                          fontSize: '0.875rem',
                          color: '#111827'
                        }}>
                          <div>{subject.internal1.marks}/{subject.internal1.maxMarks}</div>
                          <div style={{ fontSize: '0.75rem', color: '#16a34a', marginTop: '0.25rem' }}>
                            {subject.internal1.percentage}%
                          </div>
                        </td>
                        <td style={{
                          padding: '1rem',
                          textAlign: 'center',
                          fontSize: '0.875rem',
                          color: '#111827'
                        }}>
                          <div>{subject.internal2.marks}/{subject.internal2.maxMarks}</div>
                          <div style={{ fontSize: '0.75rem', color: '#16a34a', marginTop: '0.25rem' }}>
                            {subject.internal2.percentage}%
                          </div>
                        </td>
                        <td style={{
                          padding: '1rem',
                          textAlign: 'center',
                          fontSize: '0.875rem',
                          color: '#111827'
                        }}>
                          <div>{subject.assignment.marks}/{subject.assignment.maxMarks}</div>
                          <div style={{ fontSize: '0.75rem', color: '#16a34a', marginTop: '0.25rem' }}>
                            {subject.assignment.percentage}%
                          </div>
                        </td>
                        <td style={{
                          padding: '1rem',
                          textAlign: 'center',
                          fontSize: '0.875rem',
                          color: '#111827'
                        }}>
                          <div style={{ fontWeight: '600' }}>{subject.total.marks}/{subject.total.maxMarks}</div>
                          <div style={{ fontSize: '0.75rem', color: '#4f46e5', marginTop: '0.25rem' }}>
                            {subject.total.percentage}%
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* External Examination Tab */}
          {activeTab === 'externals' && (
            <div style={{ padding: '2rem' }}>
              <h3 style={{
                fontSize: '1.25rem',
                fontWeight: '700',
                color: '#111827',
                marginBottom: '1.5rem'
              }}>
                External Examination Results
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
                        Subject
                      </th>
                      <th style={{
                        padding: '0.75rem 1rem',
                        textAlign: 'center',
                        fontSize: '0.875rem',
                        fontWeight: '600',
                        color: '#374151',
                        borderBottom: '1px solid #e5e7eb'
                      }}>
                        External (80)
                      </th>
                      <th style={{
                        padding: '0.75rem 1rem',
                        textAlign: 'center',
                        fontSize: '0.875rem',
                        fontWeight: '600',
                        color: '#374151',
                        borderBottom: '1px solid #e5e7eb'
                      }}>
                        Total (130)
                      </th>
                      <th style={{
                        padding: '0.75rem 1rem',
                        textAlign: 'center',
                        fontSize: '0.875rem',
                        fontWeight: '600',
                        color: '#374151',
                        borderBottom: '1px solid #e5e7eb'
                      }}>
                        Grade
                      </th>
                      <th style={{
                        padding: '0.75rem 1rem',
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
                    {examResults.externals.map((subject, index) => (
                      <tr key={index} style={{
                        borderBottom: index !== examResults.externals.length - 1 ? '1px solid #e5e7eb' : 'none'
                      }}>
                        <td style={{
                          padding: '1rem',
                          fontSize: '0.875rem',
                          color: '#111827'
                        }}>
                          <div>
                            <div style={{ fontWeight: '600' }}>{subject.code}</div>
                            <div style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.25rem' }}>
                              {subject.subject}
                            </div>
                          </div>
                        </td>
                        <td style={{
                          padding: '1rem',
                          textAlign: 'center',
                          fontSize: '0.875rem',
                          color: '#111827'
                        }}>
                          <div>{subject.externalMarks.marks}/{subject.externalMarks.maxMarks}</div>
                          <div style={{ fontSize: '0.75rem', color: '#16a34a', marginTop: '0.25rem' }}>
                            {subject.externalMarks.percentage}%
                          </div>
                        </td>
                        <td style={{
                          padding: '1rem',
                          textAlign: 'center',
                          fontSize: '0.875rem',
                          color: '#111827'
                        }}>
                          <div style={{ fontWeight: '600' }}>{subject.totalMarks.marks}/{subject.totalMarks.maxMarks}</div>
                          <div style={{ fontSize: '0.75rem', color: '#4f46e5', marginTop: '0.25rem' }}>
                            {subject.totalMarks.percentage}%
                          </div>
                        </td>
                        <td style={{
                          padding: '1rem',
                          textAlign: 'center',
                          fontSize: '0.875rem',
                          color: '#111827'
                        }}>
                          <span style={{
                            padding: '0.25rem 0.5rem',
                            borderRadius: '0.25rem',
                            fontSize: '0.75rem',
                            fontWeight: '700',
                            backgroundColor: subject.grade.startsWith('A') ? '#dcfce7' : subject.grade.startsWith('B') ? '#fef3c7' : '#fee2e2',
                            color: getGradeColor(subject.grade)
                          }}>
                            {subject.grade}
                          </span>
                        </td>
                        <td style={{
                          padding: '1rem',
                          textAlign: 'center',
                          fontSize: '0.875rem',
                          color: '#111827'
                        }}>
                          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem' }}>
                            <span style={{
                              padding: '0.25rem 0.5rem',
                              borderRadius: '0.25rem',
                              fontSize: '0.75rem',
                              fontWeight: '700',
                              backgroundColor: subject.status === 'Pass' ? '#dcfce7' : '#fee2e2',
                              color: subject.status === 'Pass' ? '#166534' : '#991b1b'
                            }}>
                              {subject.status}
                            </span>
                            {revaluationRequests[subject.code] && (
                              <span style={{
                                padding: '0.125rem 0.375rem',
                                borderRadius: '0.25rem',
                                fontSize: '0.625rem',
                                fontWeight: '600',
                                backgroundColor: revaluationRequests[subject.code].status === 'pending' ? '#fef3c7' : '#dcfce7',
                                color: revaluationRequests[subject.code].status === 'pending' ? '#92400e' : '#166534'
                              }}>
                                Revaluation {revaluationRequests[subject.code].status}
                              </span>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Download Results */}
        <div style={{
          textAlign: 'center'
        }}>
          <button className="btn btn-primary" style={{ marginRight: '1rem' }}>
            Download Results (PDF)
          </button>
          <button
            className="btn btn-success"
            onClick={() => setShowRevaluationModal(true)}
          >
            Request Revaluation
          </button>
        </div>
      </main>

      {/* Revaluation Request Modal */}
      {showRevaluationModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '1rem'
        }}>
          <div className="card" style={{
            maxWidth: '500px',
            width: '100%',
            maxHeight: '90vh',
            overflow: 'auto'
          }}>
            <div className="card-header">
              <h3 style={{
                fontSize: '1.25rem',
                fontWeight: '700',
                color: 'var(--gray-900)',
                margin: 0
              }}>
                Request Revaluation
              </h3>
              <button
                onClick={() => setShowRevaluationModal(false)}
                style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  background: 'none',
                  border: 'none',
                  fontSize: '1.5rem',
                  cursor: 'pointer',
                  color: 'var(--gray-400)'
                }}
              >
                ×
              </button>
            </div>

            <div className="card-body">
              <div style={{ marginBottom: '1.5rem' }}>
                <h4 style={{
                  fontSize: '1rem',
                  fontWeight: '600',
                  color: 'var(--gray-900)',
                  marginBottom: '1rem'
                }}>
                  Select Subjects for Revaluation
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {examResults.externals.map((subject) => (
                    <label key={subject.code} style={{
                      display: 'flex',
                      alignItems: 'center',
                      padding: '0.75rem',
                      border: '1px solid var(--gray-200)',
                      borderRadius: 'var(--border-radius)',
                      cursor: 'pointer',
                      backgroundColor: selectedSubjects.includes(subject.code) ? 'var(--primary-light)' : 'white'
                    }}>
                      <input
                        type="checkbox"
                        checked={selectedSubjects.includes(subject.code)}
                        onChange={() => handleSubjectSelection(subject.code)}
                        style={{ marginRight: '0.75rem' }}
                      />
                      <div>
                        <div style={{ fontWeight: '600', color: 'var(--gray-900)' }}>
                          {subject.code} - {subject.subject}
                        </div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--gray-600)' }}>
                          Current Grade: {subject.grade} | Marks: {subject.totalMarks.marks}/{subject.totalMarks.maxMarks}
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">
                  Reason for Revaluation Request *
                </label>
                <textarea
                  className="form-textarea"
                  value={revaluationReason}
                  onChange={(e) => setRevaluationReason(e.target.value)}
                  placeholder="Please provide a detailed reason for requesting revaluation..."
                  rows="4"
                />
              </div>

              <div style={{
                backgroundColor: 'var(--gray-50)',
                padding: '1rem',
                borderRadius: 'var(--border-radius)',
                marginTop: '1rem'
              }}>
                <h4 style={{
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  color: 'var(--gray-900)',
                  marginBottom: '0.5rem'
                }}>
                  Important Notes:
                </h4>
                <ul style={{
                  fontSize: '0.875rem',
                  color: 'var(--gray-600)',
                  margin: 0,
                  paddingLeft: '1.25rem'
                }}>
                  <li>Revaluation requests must be submitted within 7 days of result publication</li>
                  <li>A fee of ₹500 per subject will be applicable</li>
                  <li>Results will be communicated within 15 working days</li>
                  <li>Only one revaluation request per subject is allowed</li>
                </ul>
              </div>
            </div>

            <div className="card-footer" style={{
              display: 'flex',
              gap: '1rem',
              justifyContent: 'flex-end'
            }}>
              <button
                className="btn btn-secondary"
                onClick={() => setShowRevaluationModal(false)}
              >
                Cancel
              </button>
              <button
                className="btn btn-primary"
                onClick={handleRevaluationRequest}
                disabled={selectedSubjects.length === 0 || !revaluationReason.trim()}
              >
                Submit Request
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExamResults;