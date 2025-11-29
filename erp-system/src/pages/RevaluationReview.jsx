import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useAcademicData } from '../contexts/AcademicDataContext';
import { useNavigate } from 'react-router-dom';

const RevaluationReview = () => {
  const { user } = useAuth();
  const { academicData, updateExternalMarks, updateRevaluationRequest } = useAcademicData();
  const navigate = useNavigate();

  const revaluationRequests = academicData.revaluationRequests;

  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewData, setReviewData] = useState({
    newExternalMarks: '',
    remarks: '',
    action: 'no_change' // 'no_change', 'increase', 'decrease'
  });

  const handleReviewRequest = (request) => {
    setSelectedRequest(request);
    setReviewData({
      newExternalMarks: request.currentMarks.external.toString(),
      remarks: request.teacherRemarks || '',
      action: 'no_change'
    });
    setShowReviewModal(true);
  };

  const handleSubmitReview = () => {
    if (!selectedRequest) return;

    const newExternalMarks = parseInt(reviewData.newExternalMarks);

    // Update the external marks in the exam results
    updateExternalMarks(selectedRequest.subjectCode, newExternalMarks, reviewData.remarks);

    // Update the revaluation request status
    updateRevaluationRequest(selectedRequest.id, {
      status: 'reviewed',
      teacherRemarks: reviewData.remarks,
      reviewedDate: new Date().toISOString().split('T')[0],
      reviewedBy: user?.name
    });

    setShowReviewModal(false);
    setSelectedRequest(null);

    alert('Revaluation review submitted successfully! Student marks have been updated.');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return '#f59e0b';
      case 'reviewed': return '#10b981';
      case 'approved': return '#10b981';
      case 'rejected': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getStatusBadgeColor = (status) => {
    switch (status) {
      case 'pending': return 'badge-warning';
      case 'reviewed': return 'badge-success';
      case 'approved': return 'badge-success';
      case 'rejected': return 'badge-danger';
      default: return 'badge-secondary';
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, var(--gray-50) 0%, var(--gray-100) 100%)' }}>
      <nav style={{
        backgroundColor: 'white',
        boxShadow: 'var(--shadow)',
        borderBottom: '1px solid var(--gray-200)',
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
              background: 'linear-gradient(135deg, var(--primary-color), var(--primary-dark))',
              borderRadius: 'var(--border-radius)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.75rem',
              fontWeight: 'bold',
              color: 'white',
              boxShadow: 'var(--shadow-sm)'
            }}>
              KL
            </div>
            <button
              onClick={() => navigate('/teacher-dashboard')}
              style={{
                color: 'var(--primary-color)',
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
              color: 'var(--gray-900)'
            }}>
              Revaluation Review
            </h1>
          </div>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span style={{ color: 'var(--gray-600)' }}>Welcome, {user?.name}</span>
          </div>
        </div>
      </nav>

      <main className="desktop-container" style={{
        padding: 'var(--desktop-content-padding) 0'
      }}>
        {/* Summary Cards */}
        <div className="desktop-grid desktop-grid-4" style={{
          gap: '2rem',
          marginBottom: '2rem'
        }}>
          <div className="card" style={{ textAlign: 'center' }}>
            <div className="card-body">
              <div style={{
                fontSize: '2rem',
                fontWeight: '800',
                color: 'var(--primary-color)'
              }}>
                {revaluationRequests.length}
              </div>
              <div style={{
                fontSize: '0.875rem',
                color: 'var(--gray-600)',
                marginTop: '0.25rem'
              }}>
                Total Requests
              </div>
            </div>
          </div>

          <div className="card" style={{ textAlign: 'center' }}>
            <div className="card-body">
              <div style={{
                fontSize: '2rem',
                fontWeight: '800',
                color: 'var(--warning-color)'
              }}>
                {revaluationRequests.filter(r => r.status === 'pending').length}
              </div>
              <div style={{
                fontSize: '0.875rem',
                color: 'var(--gray-600)',
                marginTop: '0.25rem'
              }}>
                Pending Review
              </div>
            </div>
          </div>

          <div className="card" style={{ textAlign: 'center' }}>
            <div className="card-body">
              <div style={{
                fontSize: '2rem',
                fontWeight: '800',
                color: 'var(--success-color)'
              }}>
                {revaluationRequests.filter(r => r.status === 'reviewed').length}
              </div>
              <div style={{
                fontSize: '0.875rem',
                color: 'var(--gray-600)',
                marginTop: '0.25rem'
              }}>
                Reviewed
              </div>
            </div>
          </div>

          <div className="card" style={{ textAlign: 'center' }}>
            <div className="card-body">
              <div style={{
                fontSize: '2rem',
                fontWeight: '800',
                color: 'var(--info-color)'
              }}>
                {Math.round(revaluationRequests.filter(r => r.status === 'reviewed').length / Math.max(revaluationRequests.length, 1) * 100)}%
              </div>
              <div style={{
                fontSize: '0.875rem',
                color: 'var(--gray-600)',
                marginTop: '0.25rem'
              }}>
                Completion Rate
              </div>
            </div>
          </div>
        </div>

        {/* Requests Table */}
        <div className="card">
          <div className="card-header">
            <h2 style={{
              fontSize: '1.25rem',
              fontWeight: '600',
              color: 'var(--gray-900)',
              margin: 0
            }}>
              Revaluation Requests
            </h2>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Subject</th>
                  <th>Current Marks</th>
                  <th>Requested Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {revaluationRequests.map((request) => (
                  <tr key={request.id}>
                    <td>
                      <div>
                        <div style={{ fontWeight: '600', color: 'var(--gray-900)' }}>
                          {request.studentName}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--gray-500)' }}>
                          ID: {request.studentId}
                        </div>
                      </div>
                    </td>
                    <td>
                      <div>
                        <div style={{ fontWeight: '600', color: 'var(--gray-900)' }}>
                          {request.subjectCode}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--gray-600)' }}>
                          {request.subjectName}
                        </div>
                      </div>
                    </td>
                    <td>
                      <div>
                        <div style={{ fontWeight: '600' }}>
                          External: {request.currentMarks.external}/80
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--gray-600)' }}>
                          Total: {request.currentMarks.total}/130 | Grade: {request.currentMarks.grade}
                        </div>
                      </div>
                    </td>
                    <td style={{ color: 'var(--gray-600)' }}>
                      {new Date(request.requestedDate).toLocaleDateString()}
                    </td>
                    <td>
                      <span className={`badge ${getStatusBadgeColor(request.status)}`}>
                        {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                      </span>
                    </td>
                    <td>
                      {request.status === 'pending' ? (
                        <button
                          className="btn btn-primary"
                          style={{ fontSize: '0.75rem', padding: '0.25rem 0.75rem' }}
                          onClick={() => handleReviewRequest(request)}
                        >
                          Review
                        </button>
                      ) : (
                        <div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--gray-600)' }}>
                            Reviewed: {request.reviewedDate}
                          </div>
                          {request.newMarks && (
                            <div style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--success-color)' }}>
                              New: {request.newMarks.external}/80 ({request.newMarks.grade})
                            </div>
                          )}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Review Modal */}
      {showReviewModal && selectedRequest && (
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
            maxWidth: '600px',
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
                Review Revaluation Request
              </h3>
              <button
                onClick={() => setShowReviewModal(false)}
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
              {/* Student & Subject Info */}
              <div style={{ marginBottom: '1.5rem' }}>
                <h4 style={{
                  fontSize: '1rem',
                  fontWeight: '600',
                  color: 'var(--gray-900)',
                  marginBottom: '0.5rem'
                }}>
                  Request Details
                </h4>
                <div style={{
                  backgroundColor: 'var(--gray-50)',
                  padding: '1rem',
                  borderRadius: 'var(--border-radius)',
                  marginBottom: '1rem'
                }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                      <strong>Student:</strong> {selectedRequest.studentName} ({selectedRequest.studentId})
                    </div>
                    <div>
                      <strong>Subject:</strong> {selectedRequest.subjectName} ({selectedRequest.subjectCode})
                    </div>
                    <div>
                      <strong>Requested Date:</strong> {new Date(selectedRequest.requestedDate).toLocaleDateString()}
                    </div>
                    <div>
                      <strong>Current Marks:</strong> {selectedRequest.currentMarks.external}/80 (Grade: {selectedRequest.currentMarks.grade})
                    </div>
                  </div>
                </div>

                <div>
                  <strong>Student's Reason:</strong>
                  <p style={{
                    marginTop: '0.5rem',
                    padding: '0.75rem',
                    backgroundColor: 'var(--gray-50)',
                    borderRadius: 'var(--border-radius)',
                    color: 'var(--gray-700)'
                  }}>
                    {selectedRequest.reason}
                  </p>
                </div>
              </div>

              {/* Mark Modification */}
              <div style={{ marginBottom: '1.5rem' }}>
                <h4 style={{
                  fontSize: '1rem',
                  fontWeight: '600',
                  color: 'var(--gray-900)',
                  marginBottom: '1rem'
                }}>
                  Mark Review & Modification
                </h4>

                <div className="form-group">
                  <label className="form-label">
                    External Examination Marks (0-80)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="80"
                    className="form-input"
                    value={reviewData.newExternalMarks}
                    onChange={(e) => setReviewData({ ...reviewData, newExternalMarks: e.target.value })}
                  />
                  <small style={{ color: 'var(--gray-500)', marginTop: '0.25rem', display: 'block' }}>
                    Current: {selectedRequest.currentMarks.external}/80 |
                    Internal marks (fixed): 45/50 |
                    Total possible: 125/130
                  </small>
                </div>
              </div>

              {/* Remarks */}
              <div className="form-group">
                <label className="form-label">
                  Teacher Remarks *
                </label>
                <textarea
                  className="form-textarea"
                  value={reviewData.remarks}
                  onChange={(e) => setReviewData({ ...reviewData, remarks: e.target.value })}
                  placeholder="Provide detailed remarks about your review decision..."
                  rows="3"
                />
              </div>
            </div>

            <div className="card-footer" style={{
              display: 'flex',
              gap: '1rem',
              justifyContent: 'flex-end'
            }}>
              <button
                className="btn btn-secondary"
                onClick={() => setShowReviewModal(false)}
              >
                Cancel
              </button>
              <button
                className="btn btn-primary"
                onClick={handleSubmitReview}
                disabled={!reviewData.remarks.trim()}
              >
                Submit Review
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RevaluationReview;