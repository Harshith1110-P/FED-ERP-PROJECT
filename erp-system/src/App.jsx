import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { AcademicDataProvider } from './contexts/AcademicDataContext';
import Login from './pages/Login';
import Signup from './pages/Signup';
import StudentDashboard from './pages/StudentDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import AdminDashboard from './pages/AdminDashboard';
import AdministratorDashboard from './pages/AdministratorDashboard';
import InstitutionalOperations from './pages/InstitutionalOperations';
import ResourceManagement from './pages/ResourceManagement';
import AdvancedReports from './pages/AdvancedReports';
import UserManagement from './pages/UserManagement';
import SystemReports from './pages/SystemReports';
import Announcements from './pages/Announcements';
import RevaluationReview from './pages/RevaluationReview';
import CourseManagement from './pages/CourseManagement';
import HallTicket from './pages/HallTicket';
import ExamResults from './pages/ExamResults';
import InternalMarks from './pages/InternalMarks';
import AcademicRecords from './pages/AcademicRecords';
import Attendance from './pages/Attendance';
import MessageTeacher from './pages/MessageTeacher';
import StudentRecords from './pages/StudentRecords';
import Grading from './pages/Grading';
import ClassSchedule from './pages/ClassSchedule';
import AccountRequest from './pages/AccountRequest';
import PrivateRoute from './components/PrivateRoute';

function App() {
  return (
    <AuthProvider>
      <AcademicDataProvider>
        <Router>
          <div className="App">
            <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/account-request" element={<AccountRequest />} />
            <Route path="/signup" element={<Signup />} />
            <Route
              path="/student-dashboard"
              element={
                <PrivateRoute allowedRoles={['student']}>
                  <StudentDashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/teacher-dashboard"
              element={
                <PrivateRoute allowedRoles={['teacher']}>
                  <TeacherDashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin-dashboard"
              element={
                <PrivateRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/administrator-dashboard"
              element={
                <PrivateRoute allowedRoles={['administrator']}>
                  <AdministratorDashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/institutional-operations"
              element={
                <PrivateRoute allowedRoles={['administrator']}>
                  <InstitutionalOperations />
                </PrivateRoute>
              }
            />
            <Route
              path="/resource-management"
              element={
                <PrivateRoute allowedRoles={['administrator']}>
                  <ResourceManagement />
                </PrivateRoute>
              }
            />
            <Route
              path="/advanced-reports"
              element={
                <PrivateRoute allowedRoles={['administrator']}>
                  <AdvancedReports />
                </PrivateRoute>
              }
            />
            <Route
              path="/user-management"
              element={
                <PrivateRoute allowedRoles={['admin']}>
                  <UserManagement />
                </PrivateRoute>
              }
            />
            <Route
              path="/system-reports"
              element={
                <PrivateRoute allowedRoles={['admin']}>
                  <SystemReports />
                </PrivateRoute>
              }
            />
            <Route
              path="/announcements"
              element={
                <PrivateRoute allowedRoles={['admin']}>
                  <Announcements />
                </PrivateRoute>
              }
            />
            <Route
              path="/course-management"
              element={
                <PrivateRoute allowedRoles={['admin']}>
                  <CourseManagement />
                </PrivateRoute>
              }
            />
            <Route
              path="/hall-ticket"
              element={
                <PrivateRoute allowedRoles={['student']}>
                  <HallTicket />
                </PrivateRoute>
              }
            />
            <Route
              path="/exam-results"
              element={
                <PrivateRoute allowedRoles={['student']}>
                  <ExamResults />
                </PrivateRoute>
              }
            />
            <Route
              path="/internal-marks"
              element={
                <PrivateRoute allowedRoles={['teacher']}>
                  <InternalMarks />
                </PrivateRoute>
              }
            />
            <Route
              path="/revaluation-review"
              element={
                <PrivateRoute allowedRoles={['teacher']}>
                  <RevaluationReview />
                </PrivateRoute>
              }
            />
            <Route
              path="/academic-records"
              element={
                <PrivateRoute allowedRoles={['student']}>
                  <AcademicRecords />
                </PrivateRoute>
              }
            />
            <Route
              path="/attendance"
              element={
                <PrivateRoute allowedRoles={['student']}>
                  <Attendance />
                </PrivateRoute>
              }
            />
            <Route
              path="/message-teacher"
              element={
                <PrivateRoute allowedRoles={['student']}>
                  <MessageTeacher />
                </PrivateRoute>
              }
            />
            <Route
              path="/student-records"
              element={
                <PrivateRoute allowedRoles={['teacher']}>
                  <StudentRecords />
                </PrivateRoute>
              }
            />
            <Route
              path="/grading"
              element={
                <PrivateRoute allowedRoles={['teacher']}>
                  <Grading />
                </PrivateRoute>
              }
            />
            <Route
              path="/class-schedule"
              element={
                <PrivateRoute allowedRoles={['teacher']}>
                  <ClassSchedule />
                </PrivateRoute>
              }
            />
          </Routes>
          </div>
        </Router>
      </AcademicDataProvider>
    </AuthProvider>
  );
}

export default App;
