import React, { createContext, useContext, useState, useEffect } from 'react';

const AcademicDataContext = createContext();

export const useAcademicData = () => {
  const context = useContext(AcademicDataContext);
  if (!context) {
    throw new Error('useAcademicData must be used within an AcademicDataProvider');
  }
  return context;
};

export const AcademicDataProvider = ({ children }) => {
  // Initialize with comprehensive academic data
  const [academicData, setAcademicData] = useState({
    // Current semester exam results
    examResults: {
      semester: 'Fall 2024',
      internals: [
        {
          subject: 'Introduction to Computer Science',
          code: 'CS101',
          internal1: { marks: 18, maxMarks: 20, percentage: 90 },
          internal2: { marks: 19, maxMarks: 20, percentage: 95 },
          assignment: { marks: 8, maxMarks: 10, percentage: 80 },
          total: { marks: 45, maxMarks: 50, percentage: 90 }
        },
        {
          subject: 'Calculus II',
          code: 'MATH201',
          internal1: { marks: 16, maxMarks: 20, percentage: 80 },
          internal2: { marks: 17, maxMarks: 20, percentage: 85 },
          assignment: { marks: 9, maxMarks: 10, percentage: 90 },
          total: { marks: 42, maxMarks: 50, percentage: 84 }
        },
        {
          subject: 'Physics I',
          code: 'PHYS101',
          internal1: { marks: 19, maxMarks: 20, percentage: 95 },
          internal2: { marks: 18, maxMarks: 20, percentage: 90 },
          assignment: { marks: 7, maxMarks: 10, percentage: 70 },
          total: { marks: 44, maxMarks: 50, percentage: 88 }
        },
        {
          subject: 'English Composition',
          code: 'ENG101',
          internal1: { marks: 17, maxMarks: 20, percentage: 85 },
          internal2: { marks: 16, maxMarks: 20, percentage: 80 },
          assignment: { marks: 8, maxMarks: 10, percentage: 80 },
          total: { marks: 41, maxMarks: 50, percentage: 82 }
        }
      ],
      externals: [
        {
          subject: 'Introduction to Computer Science',
          code: 'CS101',
          externalMarks: { marks: 68, maxMarks: 80, percentage: 85 },
          totalMarks: { marks: 113, maxMarks: 130, percentage: 87 },
          grade: 'A',
          status: 'Pass'
        },
        {
          subject: 'Calculus II',
          code: 'MATH201',
          externalMarks: { marks: 62, maxMarks: 80, percentage: 78 },
          totalMarks: { marks: 104, maxMarks: 130, percentage: 80 },
          grade: 'B+',
          status: 'Pass'
        },
        {
          subject: 'Physics I',
          code: 'PHYS101',
          externalMarks: { marks: 71, maxMarks: 80, percentage: 89 },
          totalMarks: { marks: 115, maxMarks: 130, percentage: 88 },
          grade: 'A',
          status: 'Pass'
        },
        {
          subject: 'English Composition',
          code: 'ENG101',
          externalMarks: { marks: 65, maxMarks: 80, percentage: 81 },
          totalMarks: { marks: 106, maxMarks: 130, percentage: 82 },
          grade: 'B+',
          status: 'Pass'
        }
      ]
    },

    // Academic records/transcript data
    academicRecords: [
      { subject: 'Mathematics', grade: 'A', semester: 'Fall 2024', credits: 4 },
      { subject: 'Physics', grade: 'B+', semester: 'Fall 2024', credits: 3 },
      { subject: 'Chemistry', grade: 'A-', semester: 'Fall 2024', credits: 3 },
      { subject: 'Computer Science', grade: 'A', semester: 'Spring 2024', credits: 4 },
      { subject: 'English', grade: 'B', semester: 'Spring 2024', credits: 2 },
    ],

    // Revaluation requests
    revaluationRequests: []
  });

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('academicData');
    if (savedData) {
      setAcademicData(JSON.parse(savedData));
    }
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('academicData', JSON.stringify(academicData));
  }, [academicData]);

  // Function to update external marks (used by teachers)
  const updateExternalMarks = (subjectCode, newExternalMarks, teacherRemarks = '') => {
    setAcademicData(prevData => {
      const updatedExternals = prevData.examResults.externals.map(subject => {
        if (subject.code === subjectCode) {
          const internalMarks = 45; // Fixed internal marks
          const newTotalMarks = internalMarks + newExternalMarks;

          // Calculate new grade based on total marks
          let newGrade = 'F';
          if (newTotalMarks >= 113) newGrade = 'A';
          else if (newTotalMarks >= 104) newGrade = 'A-';
          else if (newTotalMarks >= 95) newGrade = 'B+';
          else if (newTotalMarks >= 86) newGrade = 'B';
          else if (newTotalMarks >= 77) newGrade = 'B-';
          else if (newTotalMarks >= 68) newGrade = 'C+';
          else if (newTotalMarks >= 59) newGrade = 'C';

          return {
            ...subject,
            externalMarks: {
              marks: newExternalMarks,
              maxMarks: 80,
              percentage: Math.round((newExternalMarks / 80) * 100)
            },
            totalMarks: {
              marks: newTotalMarks,
              maxMarks: 130,
              percentage: Math.round((newTotalMarks / 130) * 100)
            },
            grade: newGrade,
            status: newGrade !== 'F' ? 'Pass' : 'Fail',
            lastModified: new Date().toISOString(),
            modifiedBy: teacherRemarks
          };
        }
        return subject;
      });

      // Also update academic records if this subject exists there
      const updatedRecords = prevData.academicRecords.map(record => {
        const updatedSubject = updatedExternals.find(s => s.subject === record.subject);
        if (updatedSubject) {
          return {
            ...record,
            grade: updatedSubject.grade,
            semester: 'Fall 2024' // Current semester
          };
        }
        return record;
      });

      return {
        ...prevData,
        examResults: {
          ...prevData.examResults,
          externals: updatedExternals
        },
        academicRecords: updatedRecords
      };
    });
  };

  // Function to add revaluation request
  const addRevaluationRequest = (requestData) => {
    setAcademicData(prevData => ({
      ...prevData,
      revaluationRequests: [...prevData.revaluationRequests, requestData]
    }));
  };

  // Function to update revaluation request status
  const updateRevaluationRequest = (requestId, updates) => {
    setAcademicData(prevData => ({
      ...prevData,
      revaluationRequests: prevData.revaluationRequests.map(request =>
        request.id === requestId ? { ...request, ...updates } : request
      )
    }));
  };

  // Function to update internal marks (used by teachers)
  const updateInternalMarks = (subjectCode, internalData) => {
    setAcademicData(prevData => {
      const updatedInternals = prevData.examResults.internals.map(subject => {
        if (subject.code === subjectCode) {
          const { internal1, internal2, assignment } = internalData;
          const totalMarks = internal1 + internal2 + assignment;
          const maxTotal = 50;

          return {
            ...subject,
            internal1: { marks: internal1, maxMarks: 20, percentage: Math.round((internal1 / 20) * 100) },
            internal2: { marks: internal2, maxMarks: 20, percentage: Math.round((internal2 / 20) * 100) },
            assignment: { marks: assignment, maxMarks: 10, percentage: Math.round((assignment / 10) * 100) },
            total: { marks: totalMarks, maxMarks: maxTotal, percentage: Math.round((totalMarks / maxTotal) * 100) }
          };
        }
        return subject;
      });

      return {
        ...prevData,
        examResults: {
          ...prevData.examResults,
          internals: updatedInternals
        }
      };
    });
  };

  // Function to calculate GPA
  const calculateGPA = () => {
    const gradePoints = { 'A': 4.0, 'A-': 3.7, 'B+': 3.3, 'B': 3.0, 'B-': 2.7, 'C+': 2.3, 'C': 2.0 };
    let totalPoints = 0;
    let totalCredits = 0;

    academicData.academicRecords.forEach(course => {
      const points = gradePoints[course.grade] || 0;
      totalPoints += points * course.credits;
      totalCredits += course.credits;
    });

    return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : '0.00';
  };

  const value = {
    academicData,
    updateExternalMarks,
    updateInternalMarks,
    addRevaluationRequest,
    updateRevaluationRequest,
    calculateGPA,
    setAcademicData
  };

  return (
    <AcademicDataContext.Provider value={value}>
      {children}
    </AcademicDataContext.Provider>
  );
};