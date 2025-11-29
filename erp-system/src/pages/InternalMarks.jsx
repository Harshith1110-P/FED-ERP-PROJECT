import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useAcademicData } from '../contexts/AcademicDataContext';
import { useNavigate } from 'react-router-dom';

const InternalMarks = () => {
  const { user } = useAuth();
  const { academicData, updateInternalMarks } = useAcademicData();
  const navigate = useNavigate();

  // Use shared data from context
  const courses = [
    { id: 1, code: 'CS101', name: 'Introduction to Computer Science', semester: 'Fall 2024' },
    { id: 2, code: 'MATH201', name: 'Calculus II', semester: 'Fall 2024' },
    { id: 3, code: 'PHYS101', name: 'Physics I', semester: 'Fall 2024' },
    { id: 4, code: 'ENG101', name: 'English Composition', semester: 'Fall 2024' }
  ];

  const students = [
    { id: 1, name: 'John Doe', rollNumber: '2021001', email: 'john.doe@student.klu.edu' },
    { id: 2, name: 'Jane Smith', rollNumber: '2021002', email: 'jane.smith@student.klu.edu' },
    { id: 3, name: 'Bob Johnson', rollNumber: '2021003', email: 'bob.johnson@student.klu.edu' },
    { id: 4, name: 'Alice Brown', rollNumber: '2021004', email: 'alice.brown@student.klu.edu' },
    { id: 5, name: 'Charlie Wilson', rollNumber: '2021005', email: 'charlie.wilson@student.klu.edu' }
  ];

  const [selectedCourse, setSelectedCourse] = useState('');
  const [selectedAssessment, setSelectedAssessment] = useState('internal1');
  const [marks, setMarks] = useState({});
  const [showMarksTable, setShowMarksTable] = useState(false);

  const assessments = [
    { id: 'internal1', name: 'Internal Assessment 1', maxMarks: 20 },
    { id: 'internal2', name: 'Internal Assessment 2', maxMarks: 20 },
    { id: 'assignment', name: 'Assignment', maxMarks: 10 },
    { id: 'quiz', name: 'Quiz', maxMarks: 10 }
  ];

  const handleMarksChange = (studentId, value) => {
    const numValue = parseInt(value) || 0;
    const maxMarks = assessments.find(a => a.id === selectedAssessment)?.maxMarks || 20;

    // Ensure marks don't exceed maximum
    const validMarks = Math.min(Math.max(0, numValue), maxMarks);

    setMarks(prev => ({
      ...prev,
      [studentId]: validMarks
    }));
  };

  const handleSaveMarks = () => {
    if (!selectedCourse || !selectedAssessment) {
      alert('Please select a course and assessment type.');
      return;
    }

    // Prepare marks data for the selected assessment
    const marksData = {};
    if (selectedAssessment === 'internal1') {
      marksData.internal1 = marks[1] || 0; // Assuming student IDs start from 1
      marksData.internal2 = 0;
      marksData.assignment = 0;
    } else if (selectedAssessment === 'internal2') {
      marksData.internal1 = 0;
      marksData.internal2 = marks[1] || 0;
      marksData.assignment = 0;
    } else if (selectedAssessment === 'assignment') {
      marksData.internal1 = 0;
      marksData.internal2 = 0;
      marksData.assignment = marks[1] || 0;
    }

    // Find the course code
    const selectedCourseData = courses.find(c => c.id.toString() === selectedCourse);
    if (selectedCourseData) {
      updateInternalMarks(selectedCourseData.code, marksData);
      alert('Marks saved successfully! Student exam results have been updated.');
    }
  };

  const handleBulkUpdate = (value) => {
    const numValue = parseInt(value) || 0;
    const maxMarks = assessments.find(a => a.id === selectedAssessment)?.maxMarks || 20;
    const validMarks = Math.min(Math.max(0, numValue), maxMarks);

    const newMarks = {};
    students.forEach(student => {
      newMarks[student.id] = validMarks;
    });
    setMarks(newMarks);
  };

  const calculateStats = () => {
    const values = Object.values(marks).filter(val => val !== undefined && val !== '');
    if (values.length === 0) return { average: 0, highest: 0, lowest: 0, submitted: 0 };

    const sum = values.reduce((a, b) => a + b, 0);
    const average = (sum / values.length).toFixed(1);
    const highest = Math.max(...values);
    const lowest = Math.min(...values);
    const submitted = values.length;

    return { average, highest, lowest, submitted };
  };

  const stats = calculateStats();
  const currentAssessment = assessments.find(a => a.id === selectedAssessment);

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
              onClick={() => navigate('/teacher-dashboard')}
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
              Internal Marks Management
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
        {/* Course and Assessment Selection */}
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
            Select Course & Assessment
          </h2>

          <div className="desktop-grid desktop-grid-2" style={{
            gap: '2rem',
            marginBottom: '2rem'
          }}>
            <div>
              <label style={{
                display: 'block',
                fontSize: '0.875rem',
                fontWeight: '500',
                color: '#374151',
                marginBottom: '0.5rem'
              }}>
                Select Course
              </label>
              <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '0.375rem',
                  fontSize: '0.875rem',
                  backgroundColor: 'white'
                }}
              >
                <option value="">Choose a course...</option>
                {courses.map(course => (
                  <option key={course.id} value={course.id}>
                    {course.code} - {course.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={{
                display: 'block',
                fontSize: '0.875rem',
                fontWeight: '500',
                color: '#374151',
                marginBottom: '0.5rem'
              }}>
                Assessment Type
              </label>
              <select
                value={selectedAssessment}
                onChange={(e) => setSelectedAssessment(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '0.375rem',
                  fontSize: '0.875rem',
                  backgroundColor: 'white'
                }}
              >
                {assessments.map(assessment => (
                  <option key={assessment.id} value={assessment.id}>
                    {assessment.name} (Max: {assessment.maxMarks})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {selectedCourse && (
            <div style={{ textAlign: 'center' }}>
              <button
                onClick={() => setShowMarksTable(!showMarksTable)}
                style={{
                  backgroundColor: '#4f46e5',
                  color: 'white',
                  padding: '0.75rem 2rem',
                  borderRadius: '0.375rem',
                  fontSize: '0.875rem',
                  fontWeight: '500',
                  border: 'none',
                  cursor: 'pointer'
                }}
                onMouseOver={(e) => e.target.style.backgroundColor = '#4338ca'}
                onMouseOut={(e) => e.target.style.backgroundColor = '#4f46e5'}
              >
                {showMarksTable ? 'Hide Marks Entry' : 'Enter Marks'}
              </button>
            </div>
          )}
        </div>

        {/* Marks Entry Table */}
        {showMarksTable && selectedCourse && (
          <div style={{
            backgroundColor: 'white',
            borderRadius: '0.5rem',
            boxShadow: 'var(--desktop-shadow)',
            padding: '2rem',
            marginBottom: '2rem'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1.5rem'
            }}>
              <h3 style={{
                fontSize: '1.25rem',
                fontWeight: '700',
                color: '#111827'
              }}>
                {currentAssessment?.name} - {courses.find(c => c.id.toString() === selectedCourse)?.name}
              </h3>

              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <label style={{
                    fontSize: '0.875rem',
                    color: '#374151'
                  }}>
                    Bulk Update:
                  </label>
                  <input
                    type="number"
                    min="0"
                    max={currentAssessment?.maxMarks}
                    placeholder="Marks"
                    onChange={(e) => handleBulkUpdate(e.target.value)}
                    style={{
                      width: '80px',
                      padding: '0.25rem 0.5rem',
                      border: '1px solid #d1d5db',
                      borderRadius: '0.25rem',
                      fontSize: '0.875rem'
                    }}
                  />
                </div>
                <button
                  onClick={handleSaveMarks}
                  style={{
                    backgroundColor: '#16a34a',
                    color: 'white',
                    padding: '0.5rem 1rem',
                    borderRadius: '0.375rem',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    border: 'none',
                    cursor: 'pointer'
                  }}
                  onMouseOver={(e) => e.target.style.backgroundColor = '#15803d'}
                  onMouseOut={(e) => e.target.style.backgroundColor = '#16a34a'}
                >
                  Save All Marks
                </button>
              </div>
            </div>

            {/* Statistics */}
            <div className="desktop-grid desktop-grid-4" style={{
              gap: '1rem',
              marginBottom: '2rem',
              padding: '1rem',
              backgroundColor: '#f9fafb',
              borderRadius: '0.5rem'
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1e40af' }}>
                  {stats.average}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>Average</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#16a34a' }}>
                  {stats.highest}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>Highest</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#d97706' }}>
                  {stats.lowest}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>Lowest</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#dc2626' }}>
                  {stats.submitted}/{students.length}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>Submitted</div>
              </div>
            </div>

            {/* Marks Table */}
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
                      Roll Number
                    </th>
                    <th style={{
                      padding: '0.75rem 1.5rem',
                      textAlign: 'left',
                      fontSize: '0.875rem',
                      fontWeight: '600',
                      color: '#374151',
                      borderBottom: '1px solid #e5e7eb'
                    }}>
                      Student Name
                    </th>
                    <th style={{
                      padding: '0.75rem 1.5rem',
                      textAlign: 'center',
                      fontSize: '0.875rem',
                      fontWeight: '600',
                      color: '#374151',
                      borderBottom: '1px solid #e5e7eb'
                    }}>
                      Marks (/{currentAssessment?.maxMarks})
                    </th>
                    <th style={{
                      padding: '0.75rem 1.5rem',
                      textAlign: 'center',
                      fontSize: '0.875rem',
                      fontWeight: '600',
                      color: '#374151',
                      borderBottom: '1px solid #e5e7eb'
                    }}>
                      Percentage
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
                  {students.map((student, index) => {
                    const studentMarks = marks[student.id] || '';
                    const percentage = studentMarks ? ((studentMarks / currentAssessment.maxMarks) * 100).toFixed(1) : 0;
                    const status = studentMarks >= (currentAssessment.maxMarks * 0.4) ? 'Pass' : 'Fail';

                    return (
                      <tr key={student.id} style={{
                        borderBottom: index !== students.length - 1 ? '1px solid #e5e7eb' : 'none'
                      }}>
                        <td style={{
                          padding: '1rem 1.5rem',
                          fontSize: '0.875rem',
                          color: '#111827',
                          fontWeight: '600'
                        }}>
                          {student.rollNumber}
                        </td>
                        <td style={{
                          padding: '1rem 1.5rem',
                          fontSize: '0.875rem',
                          color: '#111827'
                        }}>
                          <div>
                            <div style={{ fontWeight: '500' }}>{student.name}</div>
                            <div style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.25rem' }}>
                              {student.email}
                            </div>
                          </div>
                        </td>
                        <td style={{
                          padding: '1rem 1.5rem',
                          textAlign: 'center'
                        }}>
                          <input
                            type="number"
                            min="0"
                            max={currentAssessment?.maxMarks}
                            value={studentMarks}
                            onChange={(e) => handleMarksChange(student.id, e.target.value)}
                            style={{
                              width: '80px',
                              padding: '0.5rem',
                              border: '1px solid #d1d5db',
                              borderRadius: '0.25rem',
                              fontSize: '0.875rem',
                              textAlign: 'center'
                            }}
                            placeholder="0"
                          />
                        </td>
                        <td style={{
                          padding: '1rem 1.5rem',
                          textAlign: 'center',
                          fontSize: '0.875rem',
                          color: '#111827'
                        }}>
                          {studentMarks ? `${percentage}%` : '-'}
                        </td>
                        <td style={{
                          padding: '1rem 1.5rem',
                          textAlign: 'center'
                        }}>
                          {studentMarks ? (
                            <span style={{
                              padding: '0.25rem 0.5rem',
                              borderRadius: '0.25rem',
                              fontSize: '0.75rem',
                              fontWeight: '700',
                              backgroundColor: status === 'Pass' ? '#dcfce7' : '#fee2e2',
                              color: status === 'Pass' ? '#166534' : '#991b1b'
                            }}>
                              {status}
                            </span>
                          ) : (
                            <span style={{
                              padding: '0.25rem 0.5rem',
                              borderRadius: '0.25rem',
                              fontSize: '0.75rem',
                              fontWeight: '700',
                              backgroundColor: '#e5e7eb',
                              color: '#6b7280'
                            }}>
                              Pending
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Instructions */}
        {!showMarksTable && (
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
              marginBottom: '1rem'
            }}>
              Instructions for Internal Marks Entry
            </h3>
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
                  width: '8px',
                  height: '8px',
                  backgroundColor: '#4f46e5',
                  borderRadius: '50%',
                  marginRight: '1rem',
                  flexShrink: 0
                }}></div>
                <span style={{ fontSize: '0.875rem', color: '#374151' }}>
                  Select a course and assessment type to begin entering marks
                </span>
              </li>
              <li style={{
                padding: '0.5rem 0',
                borderBottom: '1px solid #e5e7eb',
                display: 'flex',
                alignItems: 'center'
              }}>
                <div style={{
                  width: '8px',
                  height: '8px',
                  backgroundColor: '#4f46e5',
                  borderRadius: '50%',
                  marginRight: '1rem',
                  flexShrink: 0
                }}></div>
                <span style={{ fontSize: '0.875rem', color: '#374151' }}>
                  Use bulk update to quickly assign the same marks to all students
                </span>
              </li>
              <li style={{
                padding: '0.5rem 0',
                borderBottom: '1px solid #e5e7eb',
                display: 'flex',
                alignItems: 'center'
              }}>
                <div style={{
                  width: '8px',
                  height: '8px',
                  backgroundColor: '#4f46e5',
                  borderRadius: '50%',
                  marginRight: '1rem',
                  flexShrink: 0
                }}></div>
                <span style={{ fontSize: '0.875rem', color: '#374151' }}>
                  Marks are automatically validated to ensure they don't exceed maximum marks
                </span>
              </li>
              <li style={{
                padding: '0.5rem 0',
                display: 'flex',
                alignItems: 'center'
              }}>
                <div style={{
                  width: '8px',
                  height: '8px',
                  backgroundColor: '#4f46e5',
                  borderRadius: '50%',
                  marginRight: '1rem',
                  flexShrink: 0
                }}></div>
                <span style={{ fontSize: '0.875rem', color: '#374151' }}>
                  Save marks regularly to prevent data loss
                </span>
              </li>
            </ul>
          </div>
        )}
      </main>
    </div>
  );
};

export default InternalMarks;